// Het dichtstbijzijnde vliegtuig in de lucht, bij jouw locatie. Live ADS-B van adsb.lol (geen sleutel nodig).
// Extra groot en iPad: een kaart met het vliegtuig en jou.
const SOURCE = "https://api.adsb.lol/v2/point/";
const MAP = "https://globe.adsbexchange.com/?icao=";
// Esri World Street Map tiles: free to show without a key (note: y before x).
const TILE = (z, x, y) => "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/" + z + "/" + y + "/" + x;

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, design: "rounded", ...FULL } }; };
const S = system({ ground: { light: "#E6EEFF", dark: "#22386A" }, well: { light: "#D2E0FF", dark: "#2E4780" }, ink: { light: "#111E3B", dark: "#ECF2FE" }, gray: { light: "#111E3BBF", dark: "#ECF2FEB8" }, accent: { light: "#1B3D9C", dark: "#ADC7FF" }, muted: { light: "#111E3BB8", dark: "#ECF2FE9E" } });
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
// Web Mercator: a place as pixels of the world at zoom z (256 px tiles).
const world = (lat, lon, z) => { const n = 256 * 2 ** z, s = Math.sin(rad(Math.max(-85, Math.min(85, lat)))); return { x: (lon + 180) / 360 * n, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n }; };

async function fetchAircraft(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("HTTP " + r.status + " for aircraft: " + (await r.text()).slice(0, 200));
  const d = await r.json();
  if (!d || !Array.isArray(d.ac)) throw new Error("No aircraft list in reply");
  return d;
}

widget = {
  layout: 2,
  initialState: { planes: null, at: 0, area: 0, me: null },
  refreshMinutes: 15,
  async load(ctx) {
    let here;
    try { here = await location.current({ maxAge: 300 }); } catch (e) { if (!ctx.state.planes) throw e; ctx.state.planes = null; ctx.state.me = null; ctx.state.at = 0; return; }
    const la = here.latitude.toFixed(2), lo = here.longitude.toFixed(2);
    // One retry after a short pause: the service sometimes drops a request or is briefly busy.
    let d;
    try { d = await fetchAircraft(SOURCE + la + "/" + lo + "/40"); }
    catch (e) { if (/HTTP 4(0[0-9]|1[0-9])/.test(e.message)) throw e; await sleep(1500); d = await fetchAircraft(SOURCE + la + "/" + lo + "/40"); }
    const all = d.ac.filter(a => a && a.lat != null && a.lon != null && typeof a.alt_baro === "number");
    ctx.state.planes = all.map(a => {
      const rate = a.baro_rate ?? a.geom_rate ?? 0;
      return { id: a.hex, cs: String(a.flight || "").trim() || a.r || String(a.hex).toUpperCase(), type: a.t || "", alt: Math.round(a.alt_baro / 100) * 100,
        kt: a.gs == null ? null : Math.round(a.gs), trk: Math.round(a.track ?? a.true_heading ?? 0), trend: rate > 300 ? "up" : rate < -300 ? "down" : "level",
        lat: Math.round(a.lat * 1000) / 1000, lon: Math.round(a.lon * 1000) / 1000,
        km: distKm(here.latitude, here.longitude, a.lat, a.lon), brg: Math.round(bearing(here.latitude, here.longitude, a.lat, a.lon)) };
    }).sort((a, b) => a.km - b.km).slice(0, 12);
    ctx.state.area = all.length;
    ctx.state.me = { lat: +la, lon: +lo };
    ctx.state.at = typeof d.now === "number" ? (d.now > 1e12 ? d.now : d.now * 1000) : ctx.now;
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
    const again = (o = {}) => round("arrow-clockwise", "Vernieuwen", "refresh", {}, { frameAlign: "trailing", height: 32, ...o });
    const cell = (label, value, o = {}) => VStack({ align: "leading", spacing: 2, ...LEFT, ...o }, second(label, 13), value);
    const root = { ...S.root, align: "leading", spacing: 0 }, listRoot = { ...root, padding: { horizontal: 4, bottom: 4 } };

    if (!p) {
      const msg = VStack({ align: "leading", spacing: 4, ...LEFT }, second(sm ? "Dichtstbij" : "Dichtstbij vliegtuig", sm ? 13 : 15),
        t(list ? "Geen vliegtuig" : ctx.loadError ? "Geen positie" : "Zoeken…", sm ? 17 : 28, "bold"),
        second(list ? (sm ? "binnen 75 km" : "in de lucht binnen 75 km") : sm ? "Live ADS-B" : "Live posities via ADS-B", 13));
      return VStack(root, HStack({ align: "top", ...LEFT }, Icon("airplane-tilt", { font: 28, style: "duotone", color: S.ink, fill: S.well, label: "Vliegtuig" }), Spacer({ minLength: 0 }), sm ? null : again({ frameAlign: "topTrailing" })),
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
      return ZStack({ ...listRoot, align: "topTrailing" }, VStack({ spacing: 0, ...FULL }, List({ id: "planes", spacing: 0 }, head, list.map(row))), again());
    }

    // Larger: the nearest as a big flight strip: colored edge, distance and direction, callsign and type, its values.
    const strip = q => HStack({ spacing: 12, align: "top", height: 122, maxWidth: "infinity" },
      edge(q, 114),
      VStack({ align: "leading", spacing: 0, ...FULL },
        HStack({ spacing: 6 }, second(where(q) + " · " + time, 15, { fixedSize: true }), pointer(q)),
        HStack({ spacing: 8, align: "baseline", ...LEFT }, t(q.cs, 34, "bold", { accentable: true, minScale: 0.7 }), q.type ? second(q.type, 15, { fixedSize: true }) : null),
        Spacer({ minLength: 0 }),
        HStack({ spacing: 8, align: "top", ...LEFT },
          cell("Hoogte", t(alt(q), 15, "semibold", { monospacedDigit: true })), cell("Snelheid", t(spd(q), 15, "semibold", { monospacedDigit: true }), { width: 70 }),
          cell("Verticaal", trend(q, 15), { width: 84 }))));
    const top = HStack({ align: "top", spacing: 8, ...LEFT }, strip(p), again({ frameAlign: "topTrailing" }));

    // The map: a square of 2 x 2 map tiles around you and the nearest aircraft, at the largest zoom that holds both.
    // The other aircraft are small dots on it.
    const chart = side => {
      const me = ctx.state.me ?? { lat: p.lat, lon: p.lon }, k = side / 512, pad = 22 / k, half = side / 2;
      // From the closest zoom down: the first at which both points fit, with a margin, in some block of 2 x 2 tiles.
      const place = (lo, hi) => { const t = Math.floor((lo - pad) / 256); return hi + pad <= (t + 2) * 256 ? t : null; };
      let z = 16, a, b, tx0, ty0;
      for (; z >= 3; z--) {
        a = world(me.lat, me.lon, z); b = world(p.lat, p.lon, z);
        tx0 = place(Math.min(a.x, b.x), Math.max(a.x, b.x)); ty0 = place(Math.min(a.y, b.y), Math.max(a.y, b.y));
        if (tx0 != null && ty0 != null) break;
      }
      if (tx0 == null || ty0 == null) { z = 3; a = world(me.lat, me.lon, z); b = world(p.lat, p.lon, z); tx0 = Math.floor((a.x + b.x) / 512 - 0.5); ty0 = Math.floor((a.y + b.y) / 512 - 0.5); }
      const n = 2 ** z; ty0 = Math.max(0, Math.min(n - 2, ty0));
      const at = q => ({ x: (q.x - tx0 * 256) * k, y: (q.y - ty0 * 256) * k }), inside = P => P.x > 6 && P.y > 6 && P.x < side - 6 && P.y < side - 6;
      const tiles = [0, 1].flatMap(i => [0, 1].map(j => Image(TILE(z, ((tx0 + i) % n + n) % n, ty0 + j), { mode: "fill", media: true, label: "Kaart", width: half, height: half, offset: { x: i * half, y: j * half } })));
      const A = at(a), B = at(b), others = list.slice(1).map(q => at(world(q.lat, q.lon, z))).filter(inside);
      return ZStack({ align: "topLeading", width: side, height: side, cornerRadius: "concentric", frameAlign: "topLeading", background: "#E8EEF5" },
        tiles,
        Path({ d: [["M", A.x / side, A.y / side], ["L", B.x / side, B.y / side]], width: side, height: side, stroke: "#1B3D9C", lineWidth: 2.5, dash: [5, 5], lineCap: "round" }),
        others.map(P => Circle({ fill: "#1B3D9C", width: 8, height: 8, offset: { x: P.x - 4, y: P.y - 4 } })),
        ZStack({ width: 18, height: 18, offset: { x: A.x - 9, y: A.y - 9 }, label: "Jij" }, Circle({ fill: "#FFFFFF" }), Circle({ fill: "#1B3D9C", width: 12, height: 12 })),
        ZStack({ width: 32, height: 32, offset: { x: B.x - 16, y: B.y - 16 }, label: "Vliegtuig" }, Circle({ fill: "#FFFFFF" }), Icon("airplane", { font: 17, style: "fill", color: "#1B3D9C", rotation: p.trk })),
        Text("Kaart © Esri", { font: 13, color: "#111E3B", lineLimit: 1, fixedSize: true, background: "#FFFFFFE6", cornerRadius: 6, padding: { horizontal: 6, vertical: 2 }, offset: { x: 8, y: side - 30 } }));
    };

    // Large, extraWide: the others below the strip, 1 line each.
    const rest = list.slice(1), xw = f === "extraWide";
    const row = (q, h) => Link(MAP + q.id, HStack({ spacing: 10, height: h, maxWidth: "infinity" }, edge(q, 24),
      t(q.cs, 13, "semibold", { width: 76, frameAlign: "leading" }),
      HStack({ spacing: 4, ...LEFT }, second(alt(q), 13, { monospacedDigit: true, fixedSize: true }), mark(q)),
      HStack({ spacing: 4 }, t(dist(q), 13, "semibold", { monospacedDigit: true, fixedSize: true }), pointer(q))));
    const pitch = room => { const n = Math.max(1, Math.floor(room / 36)); return Math.min(44, Math.floor(room / n)); };
    const title = t(ctx.state.area + " vliegtuigen", 15, "semibold", { ...LEFT, minScale: 0.8 });
    const rows = room => rest.length ? List({ id: "rest", spacing: 0 }, Header({ height: 32 }, title), rest.map(q => row(q, pitch(room))))
      : VStack({ spacing: 0, ...FULL }, Header({ height: 32 }, title), VStack(FULL, second("Geen andere vliegtuigen", 15)));
    const room = ctx.height - 40 - 122 - 16;
    // Extra large: the map on top, with the nearest aircraft on it; below it a short list, nearest first, with refresh.
    if (f === "extraLarge") {
      const side = Math.min(ctx.width - 40, 302), left = ctx.height - 40 - side - 12 - 32, h = Math.floor(left / 5);
      const head = Header({ height: 32, padding: { trailing: 40 } }, t("Dichtstbij · " + time, 15, "semibold", { ...LEFT, minScale: 0.8 }));
      return VStack(root, HStack({ ...LEFT }, chart(side)), Spacer({ height: 12 }),
        ZStack({ align: "topTrailing", ...FULL }, VStack({ spacing: 0, ...FULL }, List({ id: "planes", spacing: 0 }, head, list.map(q => row(q, h)))), again()));
    }
    // iPad: the map at the left, the strip and the others at the right.
    if (xw) { const side = ctx.height - 40;
      return HStack({ ...root, spacing: 32, align: "top" }, chart(side), VStack({ spacing: 0, ...FULL }, top, Spacer({ height: 16 }), rows(room - 32))); }
    return VStack(root, top, Spacer({ height: 16 }), rows(room - 32));
  },

  lockScreen: {
    circular: ctx => { const p = ctx.state.planes?.[0]; return VStack({ spacing: 0 }, Icon("airplane", { font: 14, label: "Vliegtuig" }), Text(p ? (ctx.units.system !== "metric" ? Math.round(p.km / 1.609) + " mi" : Math.round(p.km) + " km") : "—", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => {
      const p = ctx.state.planes?.[0], mi = ctx.units.system !== "metric";
      if (!p) return VStack({ align: "leading", spacing: 0, ...LEFT }, Text("Dichtstbij vliegtuig", { font: 15, weight: "semibold", lineLimit: 1 }), Text("Geen in de buurt", { font: 15, lineLimit: 1 }));
      return VStack({ align: "leading", spacing: 0, ...LEFT },
        Text(p.cs + (p.type ? " · " + p.type : ""), { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }),
        Text((mi ? Math.round(p.km / 1.609) + " mi " : Math.round(p.km) + " km ") + COMPASS[octant(p)], { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text(new Intl.NumberFormat(ctx.locale).format(p.alt) + " ft · " + TREND[p.trend].word, { font: 15, lineLimit: 1, minScale: 0.6 }));
    },
    inline: ctx => { const p = ctx.state.planes?.[0], mi = ctx.units.system !== "metric"; return Text(p ? p.cs + " " + Math.round(mi ? p.km / 1.609 : p.km) + (mi ? " mi " : " km ") + COMPASS[octant(p)] : "Geen vliegtuig"); },
  },
  extraWide: ctx => widget.render(ctx),
};
