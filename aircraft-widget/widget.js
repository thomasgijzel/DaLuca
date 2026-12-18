// Het dichtstbijzijnde vliegtuig in de lucht, bij jouw locatie. Live ADS-B-posities van OpenSky.
const API = "https://opensky-network.org/api/states/all";
const MAP = "https://globe.adsbexchange.com/?icao=";

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const S = system({ ground: { light: "#C0D4FE", dark: "#152448" }, well: { light: "#A8C4FE", dark: "#21335E" }, ink: { light: "#111E3B", dark: "#ECF2FE" }, gray: { light: "#111E3BBF", dark: "#ECF2FEB8" }, accent: { light: "#1B3D9C", dark: "#ADC7FF" }, muted: { light: "#111E3BB8", dark: "#ECF2FE9E" } });
const { t, second, round } = S;
// The edge of each strip: climbing, descending or level, with a word and an arrow too.
const TREND = {
  up: { word: "stijgt", icon: "trend-up", label: "Stijgt", color: { light: "#14602A", dark: "#7BE39A" } },
  down: { word: "daalt", icon: "trend-down", label: "Daalt", color: { light: "#8E2F0E", dark: "#FFA27A" } },
  level: { word: "kruist", icon: "arrow-right", label: "Kruist", color: S.accent },
};
const COMPASS = ["N", "NO", "O", "ZO", "Z", "ZW", "W", "NW"];
const TOWARD = ["Richting noord", "Richting noordoost", "Richting oost", "Richting zuidoost", "Richting zuid", "Richting zuidwest", "Richting west", "Richting noordwest"];
const octant = q => Math.round(q.brg / 45) % 8;
const rad = d => d * Math.PI / 180;
const distKm = (a, b, c, d) => { const x = Math.sin(rad(c - a) / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(rad(d - b) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const bearing = (a, b, c, d) => { const y = Math.sin(rad(d - b)) * Math.cos(rad(c)), x = Math.cos(rad(a)) * Math.sin(rad(c)) - Math.sin(rad(a)) * Math.cos(rad(c)) * Math.cos(rad(d - b)); return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360; };

widget = {
  layout: 2,
  initialState: { planes: null, at: 0, area: 0 },
  refreshMinutes: 15,
  async load(ctx) {
    let here;
    try { here = await location.current({ maxAge: 300 }); } catch (e) { if (!ctx.state.planes) throw e; ctx.state.planes = null; ctx.state.at = 0; return; }
    const la = Math.round(here.latitude * 10) / 10, lo = Math.round(here.longitude * 10) / 10;
    const r = await fetch(API + "?lamin=" + (la - 1.4).toFixed(1) + "&lomin=" + (lo - 2.2).toFixed(1) + "&lamax=" + (la + 1.4).toFixed(1) + "&lomax=" + (lo + 2.2).toFixed(1));
    if (!r.ok) throw new Error("HTTP " + r.status + " for states: " + (await r.text()).slice(0, 200));
    const d = await r.json();
    const all = (d.states || []).filter(s => s && s[5] != null && s[6] != null && !s[8]);
    ctx.state.planes = all.map(s => {
      const vs = s[11] ?? 0, alt = s[7] ?? s[13];
      return { id: s[0], cs: String(s[1] || "").trim() || String(s[0]).toUpperCase(), alt: alt == null ? null : Math.round(alt * 3.28084 / 100) * 100,
        kt: s[9] == null ? null : Math.round(s[9] * 1.94384), trend: vs > 1.5 ? "up" : vs < -1.5 ? "down" : "level",
        km: distKm(here.latitude, here.longitude, s[6], s[5]), brg: Math.round(bearing(here.latitude, here.longitude, s[6], s[5])) };
    }).sort((a, b) => a.km - b.km).slice(0, 12);
    ctx.state.area = all.length;
    ctx.state.at = (d.time ?? Math.floor(ctx.now / 1000)) * 1000;
  },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  leftOut: { small: ["refresh"] },

  render(ctx) {
    const f = ctx.family, list = ctx.state.planes, p = list?.[0], mi = ctx.units.system !== "metric", sm = f === "small";
    const num = n => new Intl.NumberFormat(ctx.locale).format(n);
    const dist = q => (mi ? Math.round(q.km / 1.609) + " mi" : (q.km < 10 ? q.km.toFixed(1).replace(".", ",") : Math.round(q.km)) + " km");
    const where = q => dist(q) + " " + COMPASS[octant(q)];
    const alt = q => (q.alt == null ? "—" : num(q.alt) + " ft"), spd = q => (q.kt == null ? "—" : q.kt + " kt");
    const time = new Intl.DateTimeFormat(ctx.locale, { hour: "2-digit", minute: "2-digit", hour12: ctx.units.hours === 12 }).format(new Date(ctx.state.at || ctx.now));
    const edge = (q, h) => Capsule({ fill: TREND[q.trend].color, width: 6, height: h });
    const pointer = q => Icon("arrow-up", { font: 17, weight: "bold", color: S.accent, rotation: q.brg, label: TOWARD[octant(q)] });
    const mark = q => Icon(TREND[q.trend].icon, { font: 17, color: TREND[q.trend].color, label: TREND[q.trend].label });
    const trend = (q, font) => HStack({ spacing: 4 }, t(TREND[q.trend].word, font, "semibold", { color: TREND[q.trend].color, fixedSize: true }), mark(q));
    const again = round("arrow-clockwise", "Vernieuwen", "refresh", {}, { frameAlign: "trailing", height: 32 });
    const cell = (label, value, o = {}) => VStack({ align: "leading", spacing: 2, ...LEFT, ...o }, second(label, 13), value);
    const root = { ...S.root, align: "leading", spacing: 0 }, listRoot = { ...root, padding: { horizontal: 4, bottom: 4 } };

    if (!p) {
      const msg = VStack({ align: "leading", spacing: 4, ...LEFT }, second(sm ? "Dichtstbij" : "Dichtstbij vliegtuig", sm ? 13 : 15),
        t(list ? "Geen vliegtuig" : ctx.loadError ? "Geen positie" : "Zoeken…", sm ? 17 : 28, "bold"),
        second(list ? (sm ? "binnen 150 km" : "in de lucht binnen 150 km") : sm ? "Via OpenSky" : "Live posities van OpenSky", 13));
      return VStack(root, HStack({ align: "top", ...LEFT }, Icon("airplane-tilt", { font: 28, style: "duotone", color: S.ink, fill: S.well, label: "Vliegtuig" }), Spacer({ minLength: 0 }), sm ? null : again),
        Spacer({ minLength: 0 }), msg);
    }

    // Small: all aircraft, 1 strip a page, nearest first. All in 15.
    if (sm) {
      const h = ctx.height - 68, row = q => HStack({ spacing: 10, align: "top", height: h, maxWidth: "infinity" }, edge(q, h - 4),
        VStack({ align: "leading", spacing: 4, ...FULL, frameAlign: "topLeading" }, t(q.cs, 15, "bold", { accentable: true }), HStack({ spacing: 4 }, second(where(q), 15, { fixedSize: true }), pointer(q)),
          Spacer({ minLength: 0 }), t(alt(q), 15, "semibold", { monospacedDigit: true }), HStack({ spacing: 4 }, second(spd(q), 15, { fixedSize: true }), mark(q))));
      return VStack(listRoot, List({ id: "planes", spacing: 0 }, Header({ height: 32 }, t("Dichtbij", 15, "semibold", { ...LEFT, minScale: 0.8 })), list.map(row)));
    }
    // Medium: all aircraft, 2 rows a page, nearest first: callsign and distance over altitude, speed and trend.
    if (f === "medium") {
      const h = Math.floor((ctx.height - 68) / 2), row = q => Link(MAP + q.id, HStack({ spacing: 12, height: h, maxWidth: "infinity" }, edge(q, h - 10),
        VStack({ align: "leading", spacing: 4, ...LEFT }, t(q.cs, 13, "semibold"), HStack({ spacing: 4 }, second(alt(q) + " · " + spd(q), 13, { monospacedDigit: true, fixedSize: true }), mark(q))),
        HStack({ spacing: 4 }, t(dist(q), 13, "semibold", { monospacedDigit: true, fixedSize: true }), pointer(q))));
      const head = Header({ height: 32, padding: { trailing: 40 } }, t("Dichtstbij · " + time, 15, "semibold", { ...LEFT, minScale: 0.8 }));
      return ZStack({ ...listRoot, align: "topTrailing" }, VStack({ spacing: 0, ...FULL }, List({ id: "planes", spacing: 0 }, head, list.map(row))), again);
    }

    // Larger: the nearest as a big flight strip: colored edge, distance and direction, callsign, its values.
    const strip = q => HStack({ spacing: 12, align: "top", height: 122, maxWidth: "infinity" },
      edge(q, 114),
      VStack({ align: "leading", spacing: 0, ...FULL },
        HStack({ spacing: 6 }, second(where(q) + " · " + time, 15, { fixedSize: true }), pointer(q)),
        t(q.cs, 34, "bold", { accentable: true, minScale: 0.7 }),
        Spacer({ minLength: 0 }),
        HStack({ spacing: 8, align: "top", ...LEFT },
          cell("Hoogte", t(alt(q), 15, "semibold", { monospacedDigit: true })), cell("Snelheid", t(spd(q), 15, "semibold", { monospacedDigit: true }), { width: 70 }),
          cell("Verticaal", trend(q, 15), { width: 84 }))));

    // Larger: the nearest as a big strip, the others below, 1 line each.
    const rest = list.slice(1), xw = f === "extraWide", xl = f === "extraLarge";
    const row = (q, h) => Link(MAP + q.id, HStack({ spacing: 12, height: h, maxWidth: "infinity" }, edge(q, 24),
      t(q.cs, 13, "semibold", { width: 64, frameAlign: "leading" }),
      HStack({ spacing: 4, ...LEFT }, second(alt(q) + " · " + spd(q), 13, { monospacedDigit: true, fixedSize: true }), mark(q)),
      HStack({ spacing: 4 }, t(dist(q), 13, "semibold", { monospacedDigit: true, fixedSize: true }), pointer(q))));
    const counts = ["up", "level", "down"].map(k => [k, list.filter(q => q.trend === k).length]);
    const block = HStack({ spacing: 16, ...LEFT }, counts.map(([k, n]) => HStack({ spacing: 4, ...LEFT }, t(n + " " + TREND[k].word, 15, "semibold", { monospacedDigit: true, fixedSize: true }), Icon(TREND[k].icon, { font: 17, color: TREND[k].color }))));
    const pitch = room => { const n = Math.max(1, Math.floor(room / 36)); return Math.min(44, Math.floor(room / (n + (f === "large" ? 0 : 0.5)))); };
    const title = t(ctx.state.area + " vliegtuigen", 15, "semibold", { ...LEFT, minScale: 0.8 });
    const rows = (room, trail) => rest.length ? List({ id: "rest", spacing: 0 }, Header({ height: 32, padding: { trailing: trail } }, title), rest.map(q => row(q, pitch(room))))
      : VStack({ spacing: 0, ...FULL }, Header({ height: 32 }, title), VStack(FULL, second("Geen andere vliegtuigen", 15)));
    const top = strip(p);
    if (xw) return HStack({ ...listRoot, spacing: 32, align: "top" },
      VStack({ spacing: 0, ...FULL }, Spacer({ height: 20 }), top, Spacer({ height: 16 }), block, Spacer({ minLength: 0 })),
      ZStack({ align: "topTrailing", ...FULL }, VStack({ spacing: 0, ...FULL }, rows(ctx.height - 36 - 32, 40)), again));
    const extra = xl ? 16 + 20 : 0;
    return VStack(root, HStack({ align: "top", spacing: 8, ...LEFT }, top, round("arrow-clockwise", "Vernieuwen", "refresh", {}, { frameAlign: "topTrailing" })),
      Spacer({ height: 16 }), xl ? [block, Spacer({ height: 16 })] : null, rows(ctx.height - 40 - 122 - 16 - extra - 32, 0));
  },

  lockScreen: {
    circular: ctx => { const p = ctx.state.planes?.[0]; return VStack({ spacing: 0 }, Icon("airplane", { font: 14, label: "Vliegtuig" }), Text(p ? (ctx.units.system !== "metric" ? Math.round(p.km / 1.609) + " mi" : Math.round(p.km) + " km") : "—", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => {
      const p = ctx.state.planes?.[0], mi = ctx.units.system !== "metric";
      if (!p) return VStack({ align: "leading", spacing: 0, ...LEFT }, Text("Dichtstbij vliegtuig", { font: 15, weight: "semibold", lineLimit: 1 }), Text("Geen in de buurt", { font: 15, lineLimit: 1 }));
      return VStack({ align: "leading", spacing: 0, ...LEFT },
        Text(p.cs, { font: 15, weight: "semibold", lineLimit: 1 }),
        Text((mi ? Math.round(p.km / 1.609) + " mi " : Math.round(p.km) + " km ") + COMPASS[octant(p)], { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text((p.alt == null ? "—" : new Intl.NumberFormat(ctx.locale).format(p.alt) + " ft") + " · " + TREND[p.trend].word, { font: 15, lineLimit: 1, minScale: 0.6 }));
    },
    inline: ctx => { const p = ctx.state.planes?.[0], mi = ctx.units.system !== "metric"; return Text(p ? p.cs + " " + Math.round(mi ? p.km / 1.609 : p.km) + (mi ? " mi " : " km ") + COMPASS[octant(p)] : "Geen vliegtuig"); },
  },
  extraWide: ctx => widget.render(ctx),
};
