// METAR & TAF for one station: flight category, wind, visibility, ceiling, QNH, raw reports.
const STATION = "EHAM";
const API = "https://aviationweather.gov/api/data/";

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const GROUND = "#0B0E13", INK = "#E8ECF2", GRAY = "#E8ECF2B3", MUTED = "#E8ECF28C", STALE = "#F5A524";
const CAT = { VFR: "#2EC27E", MVFR: "#3B82F6", IFR: "#EF4444", LIFR: "#D946EF" };

const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 13, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const mono = (s, lines, o = {}) => Text(String(s), { font: 13, color: INK, lineLimit: lines, monospacedDigit: true, ...LEFT, ...o });
const round = (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: GRAY, width: 32, height: 32, ...o }));
const quiet = (label, action, args) => Button({ action, args }, t(label, 13, "semibold", { height: 32, padding: { horizontal: 10 }, border: { color: { color: INK, opacity: 0.25 }, width: 1 }, cornerRadius: 8 }));
const badge = (cat, o = {}) => t(cat || "—", 13, "bold", { color: GROUND, background: CAT[cat] ?? GRAY, cornerRadius: 6, height: 22, padding: { horizontal: 7 }, accentable: true, ...o });

// --- parsing ---
const pad = (n, k = 2) => String(n).padStart(k, "0");
const zulu = ms => { const d = new Date(ms); return pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + "Z"; };
const ageOf = (ms, now) => { const m = Math.max(0, Math.floor((now - ms) / 60000)); return m < 60 ? m + "m" : Math.floor(m / 60) + "h" + pad(m % 60); };

function decode(m) {
  const raw = String(m.rawOb || "").replace(/\s+/g, " ").trim();
  const body = raw.replace(/^(METAR|SPECI) /, "").replace(/ RMK .*$/, "");
  const w = body.match(/ (\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?(KT|MPS) /);
  const k = w && w[4] === "MPS" ? 1.944 : 1;
  const dir = w ? w[1] : m.wdir != null ? String(m.wdir) : null, spd = w ? Math.round(+w[2] * k) : m.wspd, gst = w && w[3] ? Math.round(+w[3] * k) : m.wgst || null;
  let vis = "—", visSM = parseFloat(String(m.visib ?? ""));
  const v4 = body.match(/ (\d{4})(?:NDV)? /);
  if (/ CAVOK( |$)/.test(body)) { vis = "10 km"; visSM = 10; }
  else if (v4) { const v = +v4[1]; vis = v >= 9999 ? "10 km" : v >= 5000 ? Math.floor(v / 1000) + " km" : v + " m"; if (isNaN(visSM)) visSM = v / 1609; }
  else if (m.visib != null) vis = String(m.visib) + " SM";
  const layers = [...body.matchAll(/ (FEW|SCT|BKN|OVC|VV)(\d{3})/g)].map(x => ({ cover: x[1], base: +x[2] * 100 }));
  const ceils = layers.filter(l => l.cover === "BKN" || l.cover === "OVC" || l.cover === "VV").map(l => l.base);
  const ceil = ceils.length ? Math.min(...ceils) : null;
  const q = body.match(/ Q(\d{4})/), a = body.match(/ A(\d{4})/);
  const qnh = q ? +q[1] : a ? Math.round(+a[1] / 100 * 33.8639) : m.altim != null ? Math.round(+m.altim) : null;
  const tt = body.match(/ (M?\d{2})\/(M?\d{2})? /), c = s => (s ? +s.replace("M", "-") : null);
  const cat = CAT[m.fltCat] ? m.fltCat : isNaN(visSM) && ceil == null ? null
    : (ceil != null && ceil < 500) || visSM < 1 ? "LIFR" : (ceil != null && ceil < 1000) || visSM < 3 ? "IFR" : (ceil != null && ceil <= 3000) || visSM <= 5 ? "MVFR" : "VFR";
  const obs = m.obsTime ? m.obsTime * 1000 : Date.parse(m.reportTime);
  return { raw: body.replace(new RegExp("^" + STATION + " "), ""), obs, dir, spd, gst, vis, ceil, qnh, cat, layers,
    temp: tt ? c(tt[1]) : m.temp ?? null, dew: tt ? c(tt[2]) : m.dewp ?? null };
}

function splitTaf(text) {
  const words = String(text || "").replace(/\s+/g, " ").replace(/=/g, "").replace(/ RMK .*$/, "").trim().split(" ").filter(Boolean);
  let valid = "", i = 0;
  while (i < words.length && /^(TAF|AMD|COR|[A-Z]{4}|\d{6}Z|\d{4}\/\d{4})$/.test(words[i])) { if (/\//.test(words[i])) valid = words[i]; i++; }
  const groups = [{ kind: "Base", period: span(valid), words: [] }];
  for (; i < words.length; i++) {
    const w = words[i], g = groups[groups.length - 1];
    if (w === "TEMPO" && /^PROB/.test(g.kind) && !g.words.length && !g.period) g.kind = "P" + g.kind.slice(4) + " TEMPO";
    else if (/^(BECMG|TEMPO|INTER|PROB\d{2})$/.test(w)) groups.push({ kind: w, period: "", words: [] });
    else if (/^FM\d{6}$/.test(w)) groups.push({ kind: "From", period: w.slice(4, 6) + ":" + w.slice(6, 8) + "Z", words: [] });
    else if (!g.period && g.kind !== "Base" && /^\d{4}\/\d{4}$/.test(w)) g.period = span(w);
    else g.words.push(w);
  }
  return { valid: span(valid, true), groups: groups.filter(g => g.words.length) };
}
function span(p, long) { if (!/^\d{4}\/\d{4}$/.test(p)) return ""; const [a, b] = p.split("/"); return long ? a.slice(0, 2) + "/" + a.slice(2) + "–" + b.slice(0, 2) + "/" + b.slice(2) + "Z" : a.slice(2) + "–" + b.slice(2) + "Z"; }
// Each row holds `per` lines of `size` characters; a long group goes on in the next row.
function tafRows(groups, size, per) {
  const rows = [];
  for (const g of groups) {
    const lines = [];
    for (const w of g.words) { if (lines.length && (lines[lines.length - 1] + " " + w).length <= size) lines[lines.length - 1] += " " + w; else lines.push(w); }
    for (let k = 0; k < lines.length; k += per) rows.push({ kind: g.kind, period: g.period, text: lines.slice(k, k + per).join("\n"), first: k === 0 });
  }
  return rows.slice(0, 40);
}

widget = {
  layout: 2,
  initialState: { m: null, taf: "", fetched: 0, view: {} },
  refreshMinutes: 15,
  async load(ctx) {
    const [rm, rt] = await Promise.all([fetch(API + "metar?ids=" + STATION + "&format=json"), fetch(API + "taf?ids=" + STATION + "&format=raw")]);
    if (!rm.ok) throw new Error("HTTP " + rm.status + " for metar: " + (await rm.text()).slice(0, 200));
    if (!rt.ok) throw new Error("HTTP " + rt.status + " for taf: " + (await rt.text()).slice(0, 200));
    const list = await rm.json(), m = Array.isArray(list) ? list[0] : null;
    if (!m || !m.rawOb) throw new Error("No METAR for " + STATION);
    ctx.state.m = decode(m);
    ctx.state.taf = (await rt.text()).trim();
    ctx.state.fetched = ctx.now;
  },
  timeline(ctx) { return Array.from({ length: 6 }, (_, i) => ({ at: ctx.now + (i + 1) * 600000, state: {} })); },   // the observation age moves on
  actions: {
    async refresh(ctx) { await widget.load(ctx); },
    view(ctx, args) { ctx.state.view = { ...ctx.state.view, [ctx.family]: args.to }; },
  },
  leftOut: { small: ["refresh", "view"], large: ["view"], extraLarge: ["view"] },

  render(ctx) {
    const f = ctx.family, m = ctx.state.m, now = ctx.now;
    const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: CAT[m?.cat] ?? INK, color: INK, lineGap: 3, ...FULL };
    const old = m && now - m.obs > 75 * 60000;
    const age = m ? t(zulu(m.obs) + " " + ageOf(m.obs, now), 13, "regular", { color: old ? STALE : GRAY, fixedSize: true, monospacedDigit: true }) : null;
    const again = round("arrow-clockwise", "Refresh", "refresh", {});
    const wind = !m ? "—" : !m.spd && (m.dir === "000" || m.dir === "0") ? "Calm" : (m.dir === "VRB" ? "VRB" : pad(m.dir, 3) + "°") + " " + m.spd + (m.gst ? "G" + m.gst : "");
    const deg = c => c == null ? "—" : (ctx.units.temperature === "fahrenheit" ? Math.round(c * 9 / 5 + 32) + " °F" : c + " °C");

    if (!m) {
      const body = VStack({ spacing: 4, ...FULL }, Icon("airplane", { font: 28, style: "duotone", color: GRAY, fill: "#3B82F6", label: "Aviation weather" }), t(ctx.loadError ? "No METAR yet" : "Loading " + STATION, 15, "semibold"));
      if (f === "small") return VStack({ ...root, padding: 4, spacing: 0 }, t(STATION, 17, "semibold", LEFT), body);
      return VStack({ ...root, padding: { horizontal: 4, bottom: 4 }, spacing: 0 }, HStack({ height: 32 }, t(STATION, 17, "semibold", LEFT), again), body);
    }

    const cell = (label, value, w, o = {}) => VStack({ align: "leading", spacing: 2, width: w, frameAlign: "leading", ...o }, second(label, 13), t(value, 15, "semibold", { monospacedDigit: true }));
    const values = wide => HStack({ spacing: 4, align: "top", ...LEFT },
      cell("Wind kt", wind, wide ? 120 : 100), cell("Vis", m.vis, wide ? 76 : 60), cell("Ceiling", m.ceil == null ? "None" : m.ceil + " ft", wide ? 84 : 72), cell("QNH hPa", m.qnh ?? "—", 58));

    if (f === "small") {
      return VStack({ ...root, padding: 4, spacing: 4, align: "leading" },
        HStack({ spacing: 6 }, t(STATION, 17, "semibold", LEFT), t(ageOf(m.obs, now), 13, "regular", { color: old ? STALE : GRAY, fixedSize: true, monospacedDigit: true })),
        ZStack({ height: 42, maxWidth: "infinity", background: CAT[m.cat] ?? GRAY, cornerRadius: 12 }, t(m.cat || "—", 34, "bold", { color: GROUND, accentable: true })),
        VStack({ align: "leading", spacing: 6, ...LEFT }, t(wind + " kt", 15, "semibold", { monospacedDigit: true }), second("Q" + (m.qnh ?? "—") + " · " + m.vis, 13, { monospacedDigit: true })),
        Spacer({ minLength: 0 }));
    }

    const taf = splitTaf(ctx.state.taf), two = f === "medium", rows = tafRows(taf.groups, two ? 21 : 19, two ? 2 : 1);
    // medium: kind over period, 2 lines of report. Larger: 1 line a row, kind and period in their own columns.
    const tafRow = (r, rowH) => two
      ? HStack({ spacing: 8, height: rowH, maxWidth: "infinity", align: "center" },
        VStack({ align: "leading", spacing: 2, width: 84, frameAlign: "leading", hidden: !r.first }, t(r.kind, 13, "semibold"), second(r.period || " ", 13, { monospacedDigit: true })),
        mono(r.text, 2))
      : HStack({ spacing: 8, height: rowH, maxWidth: "infinity", align: "center" },
        t(r.kind, 13, "semibold", { width: 76, frameAlign: "leading", hidden: !r.first }), second(r.period || " ", 13, { width: 52, frameAlign: "leading", monospacedDigit: true, hidden: !r.first }), mono(r.text, 1));
    const noTaf = VStack({ ...FULL }, second("No TAF issued", 15));
    const tafList = (header, rowH) => rows.length ? List({ id: "taf", spacing: 0 }, header, rows.map(r => tafRow(r, rowH))) : VStack({ spacing: 0, ...FULL }, header, noTaf);
    const rowsFor = room => { const n = Math.max(1, Math.floor(room / 32)); return Math.min(40, Math.floor(room / (n + (f === "large" ? 0 : 0.5)))); };
    const toggle = (label, to) => Button({ action: "view", args: { to } }, t(label, 13, "semibold", { width: 60, height: 32, border: { color: { color: INK, opacity: 0.25 }, width: 1 }, cornerRadius: 8 }));
    const corner = (...kids) => HStack({ spacing: 8, height: 32 }, kids, again);

    if (f === "medium") {
      if ((ctx.state.view?.medium ?? "metar") === "taf") {
        const head = Header({ height: 32, padding: { trailing: 108 } }, t("TAF " + STATION, 15, "semibold", { ...LEFT, minScale: 0.8 }));
        return ZStack({ ...root, padding: { horizontal: 4, bottom: 4 }, align: "topTrailing" },
          VStack({ spacing: 0, ...FULL }, tafList(head, Math.floor((ctx.height - 68) / 2))), corner(toggle("METAR", "metar")));
      }
      return VStack({ ...root, padding: { horizontal: 4, bottom: 4 }, spacing: 0, align: "leading" },
        HStack({ height: 32, spacing: 8 }, t(STATION, 17, "semibold", { fixedSize: true }), badge(m.cat, { fixedSize: true }), age, Spacer({ minLength: 0 }), corner(toggle("TAF", "taf"))),
        Spacer({ height: 6 }), values(false), Spacer({ height: 8 }), mono(m.raw, 2), Spacer({ minLength: 0 }));
    }

    // large, extraLarge, extraWide
    const xl = f === "extraLarge", xw = f === "extraWide";
    const fetched = "Fetched " + zulu(ctx.state.fetched);
    const extra = HStack({ spacing: 4, align: "top", ...LEFT }, cell("Temp", deg(m.temp), 84), cell("Dew point", deg(m.dew), 84),
      VStack({ align: "leading", spacing: 2, ...LEFT }, second("Clouds", 13), t(m.layers.length ? m.layers.map(l => l.cover + " " + l.base).join(" · ") : "No layers", 15, "semibold", { monospacedDigit: true, minScale: 0.8 })));
    const metar = VStack({ align: "leading", spacing: 4, ...LEFT },
      HStack({ spacing: 8 }, t("METAR", 13, "semibold", LEFT), t(fetched, 13, "regular", { color: MUTED, fixedSize: true, monospacedDigit: true })),
      mono(m.raw, xw ? 4 : 2, { height: xw ? 72 : 36, frameAlign: "topLeading" }));
    const top = VStack({ spacing: 0, align: "leading", ...LEFT },
      HStack({ height: 32, spacing: 8 }, t(STATION, 17, "semibold"), badge(m.cat), age, Spacer({ minLength: 0 }), xw ? null : again),
      Spacer({ height: 6 }), values(xw), xl || xw ? [Spacer({ height: 8 }), extra] : null, Spacer({ height: 8 }), metar);
    const topH = 32 + 6 + 36 + 8 + 56 + (xl || xw ? 8 + 36 : 0);
    if (xw) {
      const head = Header({ height: 32, padding: { trailing: 40 } }, t("TAF", 15, "semibold"), second(taf.valid, 15, { ...LEFT, monospacedDigit: true, minScale: 0.8 }));
      return HStack({ ...root, padding: { horizontal: 4, bottom: 4 }, spacing: 32, align: "top" },
        VStack({ spacing: 0, ...FULL, frameAlign: "topLeading" }, top, Spacer({ minLength: 0 })),
        ZStack({ align: "topTrailing", ...FULL }, VStack({ spacing: 0, ...FULL }, tafList(head, rowsFor(ctx.height - 36 - 32))), again));
    }
    const head = Header({ height: 32, spacing: 8 }, t("TAF", 15, "semibold"), second(taf.valid, 15, { ...LEFT, monospacedDigit: true, minScale: 0.8 }));
    const room = ctx.height - 36 - topH - 8 - 32;
    return VStack({ ...root, padding: { horizontal: 4, bottom: 4 }, spacing: 0, align: "leading" }, top, Spacer({ height: 8 }), tafList(head, rowsFor(room)));
  },

  lockScreen: {
    circular: ctx => { const m = ctx.state.m; return VStack({ spacing: 0 }, Text(STATION, { font: 12, color: "secondary", lineLimit: 1 }), Text(m?.cat || "—", { font: 17, weight: "bold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => {
      const m = ctx.state.m;
      if (!m) return VStack({ align: "leading", spacing: 0, ...LEFT }, Text(STATION + " METAR", { font: 15, weight: "semibold", lineLimit: 1 }), Text("Loading", { font: 15, lineLimit: 1 }));
      const wind = !m.spd ? "Calm" : (m.dir === "VRB" ? "VRB" : pad(m.dir, 3) + "°") + " " + m.spd + (m.gst ? "G" + m.gst : "") + " kt";
      return VStack({ align: "leading", spacing: 0, ...LEFT },
        Text(STATION + " " + (m.cat || ""), { font: 15, weight: "semibold", lineLimit: 1 }),
        Text(wind + " · " + m.vis, { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text("Q" + (m.qnh ?? "—") + " · " + zulu(m.obs), { font: 15, lineLimit: 1, minScale: 0.6 }));
    },
    inline: ctx => { const m = ctx.state.m; return Text(m ? STATION + " " + (m.cat || "") + " " + (m.dir === "VRB" ? "VRB" : pad(m.dir, 3)) + "/" + m.spd + "kt" : STATION + " METAR"); },
  },
  extraWide: ctx => widget.render(ctx),
};
