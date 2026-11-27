// Motor de slides reutilizável: disciplina Inteligência Artificial, FAM 2027
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const fs = require("fs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/ab211425-aae4-4090-9617-b0af9e84c573_2f9c8581-8e15-4526-8f47-5e3eb719f2a1/pptx/scripts/apply_theme.js");

const THEME = {
  name: "IA FAM 2027", headFontFace: "Calibri", bodyFontFace: "Calibri",
  colors: { dk1: "1B1B2F", lt1: "FFFFFF", dk2: "14213D", lt2: "EEF3F8", accent1: "0E7C86", accent2: "F29F05", accent3: "7B2CBF", accent4: "E63946", accent5: "2A9D8F", accent6: "8D99AE", hlink: "0E7C86", folHlink: "7B2CBF" },
};
const H = { navy: "14213D", teal: "0E7C86", amber: "F29F05", violet: "7B2CBF", red: "E63946", green: "2A9D8F", gray: "8D99AE", light: "EEF3F8", text: "1B1B2F", sub: "4A5568" };
const COLORS = { n: H.navy, t: H.teal, a: H.amber, v: H.violet, r: H.red, g: H.green, c: H.gray };
const col = (c) => COLORS[c] || c || H.teal;
const IMG = path.join(__dirname, "img");
const WARN = [];

const iconCache = {};
async function icon(name, color, deg = 0) {
  const k = name + color + deg;
  if (iconCache[k]) return iconCache[k];
  if (!fa[name]) throw new Error("icone inexistente " + name);
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(fa[name], { color: "#" + color, size: "256" }));
  let im = sharp(Buffer.from(svg));
  if (deg) im = im.rotate(deg, { background: { r: 0, g: 0, b: 0, alpha: 0 } });
  const buf = await im.png().toBuffer();
  return (iconCache[k] = "image/png;base64," + buf.toString("base64"));
}

// estimativa de caber: avisa quando o texto provavelmente transborda
function plain(t) { return Array.isArray(t) ? t.map((r) => (typeof r === "string" ? r : r.text) + ((r.options && (r.options.breakLine || r.options.bullet)) ? "\n" : "")).join("") : String(t); }
function check(where, t, w, h, fs_, m = 0.1) {
  const paras = plain(t).split("\n");
  const cw = fs_ * 0.53 / 72, lh = fs_ * 1.22 / 72;
  let lines = 0;
  for (const p of paras) lines += Math.max(1, Math.ceil((p.length * cw) / Math.max(0.3, w - 2 * m)));
  const need = lines * lh + 2 * m * 0.5;
  if (need > h * 1.02) WARN.push(`${where}: precisa ${need.toFixed(2)} in, tem ${h.toFixed(2)} (fs ${fs_}) :: ${plain(t).slice(0, 60)}`);
}

async function buildDeck(spec, outDir) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = "Prof.º Esp. Hernane Bini";
  pres.title = `Inteligência Artificial: Encontro ${spec.enc}, ${spec.titulo}`;
  pres.theme = { headFontFace: "Calibri", bodyFontFace: "Calibri" };
  const C = pres.SchemeColor;
  pres.defineSlideMaster({ title: "CAPA_ESCURA", background: { color: C.text2 }, objects: [] });
  pres.defineSlideMaster({
    title: "CONTEUDO", background: { color: C.background1 },
    objects: [
      { text: { text: `Inteligência Artificial  |  Encontro ${spec.enc}  |  Prof.º Esp. Hernane Bini  |  FAM 2027`, options: { x: 0.6, y: 6.95, w: 10, h: 0.4, fontSize: 14, color: C.accent6, isTextBox: true } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.3, w: 12.1, h: 0.95, fontSize: 32, bold: true, color: C.text2, valign: "middle" }, text: "" } },
    ],
    slideNumber: { x: 12.2, y: 6.95, w: 0.6, h: 0.4, fontSize: 14, color: C.accent6, align: "right" },
  });
  pres.defineSlideMaster({ title: "DIVISOR", background: { color: C.accent1 }, objects: [], slideNumber: { x: 12.2, y: 6.95, w: 0.6, h: 0.4, fontSize: 14, color: C.background1, align: "right" } });

  const usedImgs = [];
  let curSec = null, idx = 0;
  const sec = (name) => { if (name && name !== curSec) { pres.addSection({ title: name }); curSec = name; } return curSec; };
  const tb = (s, t, o, fsize) => { const f = o.fontSize || fsize || 18; check(`E${spec.enc} s${idx}`, t, o.w, o.h, f, o.margin === 0 ? 0.02 : 0.1); s.addText(t, { isTextBox: true, ...o, fontSize: f }); };
  const note = (s, text, y = 6.4) => { if (text) tb(s, text, { x: 0.6, y, w: 12.1, h: 0.5, fontSize: 14, italic: true, color: H.gray }); };
  const card = (s, x, y, w, h, fill, extra = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: fill }, shadow: { type: "outer", color: "000000", opacity: 0.12, blur: 6, offset: 2, angle: 90 }, ...extra });
  const circ = async (s, x, y, d, bg, ic) => { s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg }, line: { color: bg } }); const p = d * 0.22; s.addImage({ data: await icon(ic, "FFFFFF"), x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p }); };
  const content = (title) => { const s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: curSec }); s.addText(title, { placeholder: "title" }); return s; };
  const ht = (head, desc, hs = 19, ds = 16, hc = H.navy) => { const r = [{ text: head, options: { bold: true, fontSize: hs, color: hc, breakLine: !!desc } }]; if (desc) r.push({ text: desc, options: { fontSize: ds, color: H.sub } }); return r; };
  const bullets = (items, fsz = 17, color = H.text) => items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, fontSize: fsz, color } }));
  const imgOk = (f) => f && fs.existsSync(path.join(IMG, f));
  const useImg = (im) => { if (!usedImgs.find((u) => u.file === im.file)) usedImgs.push(im); };
  const intro = (s, t, y = 1.3) => { if (t) tb(s, t, { x: 0.6, y, w: 12.1, h: 0.6, fontSize: 19, italic: true, color: H.teal }); };
  // painel lateral genérico
  const side = async (s, sd, x, y, w, h) => {
    const bg = sd.dark ? H.navy : H.light; const tc = sd.dark ? "FFFFFF" : H.navy; const bc = sd.dark ? "FFFFFF" : H.text;
    card(s, x, y, w, h, bg);
    let ty = y + 0.2;
    if (sd.icon) { s.addImage({ data: await icon(sd.icon, col(sd.color || "a")), x: x + 0.2, y: y + 0.2, w: 0.55, h: 0.55 }); }
    if (sd.head) { tb(s, sd.head, { x: x + (sd.icon ? 0.9 : 0.2), y: y + 0.15, w: w - (sd.icon ? 1.1 : 0.4), h: 0.65, fontSize: 20, bold: true, color: tc, valign: "middle", margin: 0 }); ty = y + 0.9; }
    const body = sd.items ? bullets(sd.items, sd.fs || 17, bc) : [{ text: sd.text || "", options: { fontSize: sd.fs || 17, color: bc } }];
    tb(s, body, { x: x + 0.15, y: ty, w: w - 0.3, h: y + h - ty - 0.1, valign: "top", paraSpaceAfter: 6 }, sd.fs || 17);
  };

  const R = {};
  R.cover = async (sp) => {
    const s = pres.addSlide({ masterName: "CAPA_ESCURA", sectionTitle: sec(sp.sec || "Abertura") });
    const nodes = [[9.2, 1.3], [9.2, 2.7], [9.2, 4.1], [9.2, 5.5], [10.8, 2.0], [10.8, 3.4], [10.8, 4.8], [12.2, 2.7], [12.2, 4.1]];
    const links = [[0, 4], [0, 5], [1, 4], [1, 5], [1, 6], [2, 4], [2, 5], [2, 6], [3, 5], [3, 6], [4, 7], [4, 8], [5, 7], [5, 8], [6, 7], [6, 8]];
    links.forEach(([a, b]) => { const [x1, y1] = nodes[a], [x2, y2] = nodes[b]; s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2) + 0.25, y: Math.min(y1, y2) + 0.25, w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) || 0.001, flipV: y2 < y1, line: { color: H.teal, width: 1.5, transparency: 30 } }); });
    nodes.forEach(([x, y], i) => s.addShape(pres.shapes.OVAL, { x, y, w: 0.5, h: 0.5, fill: { color: i > 6 ? H.amber : H.teal }, line: { color: "FFFFFF", width: 1.5 } }));
    tb(s, "FAM: Faculdade de Americana  |  1º semestre de 2027", { x: 0.7, y: 0.6, w: 8, h: 0.5, fontSize: 18, color: H.amber, bold: true });
    tb(s, `Encontro ${spec.enc}  |  ${spec.tipo}${spec.unidade ? "  |  Unidade " + spec.unidade : ""}`, { x: 0.7, y: 1.2, w: 8, h: 0.5, fontSize: 18, color: "CADCFC" });
    tb(s, sp.title || spec.titulo, { x: 0.7, y: 1.85, w: 8.2, h: 2.5, fontSize: sp.fs || 40, bold: true, color: "FFFFFF", valign: "middle" });
    tb(s, sp.sub || "", { x: 0.7, y: 4.4, w: 8, h: 0.9, fontSize: 20, color: "CADCFC" });
    tb(s, [{ text: "Prof.º Esp. Hernane Bini", options: { bold: true, breakLine: true } }, { text: "Inteligência Artificial: Ciência da Computação, Sistemas de Informação e Engenharias" }], { x: 0.7, y: 5.35, w: 8, h: 0.95, fontSize: 16, color: "FFFFFF" });
    tb(s, sp.tag || "Usar a IA com consciência, segurança e responsabilidade", { x: 0.7, y: 6.4, w: 8, h: 0.5, fontSize: 16, italic: true, color: H.amber });
    return s;
  };
  R.agenda = async (sp) => {
    const s = content(sp.title || "Roteiro do encontro de hoje");
    card(s, 0.6, 1.45, 4.3, 4.85, H.navy);
    s.addImage({ data: await icon("FaBullseye", H.amber), x: 0.85, y: 1.7, w: 0.6, h: 0.6 });
    tb(s, "Objetivo da aula", { x: 1.6, y: 1.65, w: 3.1, h: 0.7, fontSize: 21, bold: true, color: "FFFFFF", valign: "middle", margin: 0 });
    tb(s, sp.obj || spec.objetivo, { x: 0.8, y: 2.5, w: 3.9, h: 3.65, fontSize: 18, color: "FFFFFF", valign: "top" });
    const it = sp.items; const n = it.length; const step = Math.min(0.95, 4.85 / n);
    for (let i = 0; i < n; i++) {
      const y = 1.45 + i * step; const c = i < (sp.split || n) ? H.teal : H.amber;
      s.addShape(pres.shapes.OVAL, { x: 5.2, y: y + 0.05, w: 0.6, h: 0.6, fill: { color: c }, line: { color: c } });
      tb(s, String(i + 1), { x: 5.2, y: y + 0.05, w: 0.6, h: 0.6, fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
      tb(s, it[i], { x: 6.0, y, w: 6.7, h: step - 0.05, fontSize: 18, color: H.text, valign: "middle", margin: 0 });
    }
    note(s, sp.note || "Momento 1 (aulas 1 e 2): conteúdo e dúvidas.  Momento 2 (aulas 3 e 4): laboratório e registro no diário de bordo.");
    return s;
  };
  R.grid = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const n = sp.items.length, cols = sp.cols || (n <= 4 ? 2 : 3), rows = Math.ceil(n / cols);
    const top = sp.intro ? 2.0 : 1.45, bottom = sp.note ? 6.3 : 6.6, gap = 0.2;
    const w = (12.1 - (cols - 1) * gap) / cols, h = (bottom - top - (rows - 1) * gap) / rows;
    for (let i = 0; i < n; i++) {
      const [ic, c, head, desc] = sp.items[i]; const x = 0.6 + (i % cols) * (w + gap), y = top + Math.floor(i / cols) * (h + gap);
      card(s, x, y, w, h, H.light);
      const d = Math.min(0.85, h - 0.3);
      await circ(s, x + 0.2, y + 0.2, d, col(c), ic);
      if (h >= 1.9 || cols >= 3) {
        tb(s, head, { x: x + d + 0.35, y: y + 0.12, w: w - d - 0.5, h: d + 0.16, fontSize: sp.hs || 19, bold: true, color: H.navy, valign: "middle", margin: 0 });
        tb(s, desc || "", { x: x + 0.2, y: y + d + 0.35, w: w - 0.4, h: h - d - 0.45, fontSize: sp.ds || 17, color: H.sub, valign: "top", margin: 0 });
      } else {
        tb(s, ht(head, desc, sp.hs || 19, sp.ds || 16), { x: x + d + 0.35, y: y + 0.08, w: w - d - 0.5, h: h - 0.16, valign: "middle", margin: 0 });
      }
    }
    note(s, sp.note); return s;
  };
  R.rows = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 2.0 : 1.45, bottom = sp.note ? 6.3 : 6.6; const n = sp.items.length; const st = (bottom - top) / n;
    const W = sp.side ? 7.3 : 12.1;
    for (let i = 0; i < n; i++) {
      const [ic, c, head, desc] = sp.items[i]; const y = top + i * st; const d = Math.min(0.8, st - 0.2);
      await circ(s, 0.6, y + (st - d) / 2 - 0.05, d, col(c), ic);
      tb(s, ht(head, desc, sp.hs || 19, sp.ds || 16), { x: 0.6 + d + 0.25, y: y, w: W - d - 0.25, h: st - 0.08, valign: "middle", margin: 0 });
    }
    if (sp.side) await side(s, sp.side, 8.2, top, 4.5, bottom - top - 0.05);
    note(s, sp.note); return s;
  };
  R.timeline = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const n = sp.items.length, w = 12.1 / n; const ly = 2.85;
    s.addShape(pres.shapes.LINE, { x: 0.8, y: ly + 0.25, w: 11.7, h: 0, line: { color: H.gray, width: 3 } });
    sp.items.forEach((it, i) => {
      const [yr, head, desc, c] = it; const x = 0.6 + i * w; const cc = col(c || ["n", "t", "v", "a", "g", "r", "c"][i % 7]);
      s.addShape(pres.shapes.OVAL, { x: x + w / 2 - 0.25, y: ly, w: 0.5, h: 0.5, fill: { color: cc }, line: { color: "FFFFFF", width: 2 } });
      tb(s, yr, { x, y: ly - 0.7, w, h: 0.6, fontSize: sp.ys || 19, bold: true, color: cc, align: "center", margin: 0 });
      card(s, x + 0.06, ly + 0.75, w - 0.12, (sp.note ? 6.25 : 6.55) - ly - 0.75, H.light);
      tb(s, ht(head, desc, sp.hs || 18, sp.ds || 16), { x: x + 0.14, y: ly + 0.85, w: w - 0.28, h: (sp.note ? 6.2 : 6.5) - ly - 0.95, valign: "top", margin: 0.03 });
    });
    note(s, sp.note); return s;
  };
  R.flow = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const n = sp.steps.length, gap = 0.35, w = (12.1 - (n - 1) * gap) / n; const top = sp.intro ? 2.05 : 1.55; const h = sp.bottom ? 3.25 : (sp.note ? 4.25 : 4.6);
    for (let i = 0; i < n; i++) {
      const [ic, c, head, desc] = sp.steps[i]; const x = 0.6 + i * (w + gap);
      card(s, x, top, w, h, H.light);
      await circ(s, x + w / 2 - 0.45, top + 0.2, 0.9, col(c), ic);
      tb(s, head, { x: x + 0.1, y: top + 1.2, w: w - 0.2, h: 0.75, fontSize: sp.hs || 18, bold: true, color: H.navy, align: "center", valign: "middle", margin: 0 });
      tb(s, desc || "", { x: x + 0.12, y: top + 2.0, w: w - 0.24, h: h - 2.1, fontSize: sp.ds || 15, color: H.sub, align: "center", valign: "top", margin: 0 });
      if (i < n - 1) s.addImage({ data: await icon("FaChevronRight", H.gray), x: x + w + 0.07, y: top + h / 2 - 0.2, w: 0.22, h: 0.4 });
    }
    if (sp.bottom) { const y = top + h + 0.2; card(s, 0.6, y, 12.1, (sp.note ? 6.3 : 6.6) - y, H.navy); tb(s, sp.bottom, { x: 0.85, y, w: 11.6, h: (sp.note ? 6.3 : 6.6) - y, fontSize: 18, color: "FFFFFF", valign: "middle" }); }
    note(s, sp.note); return s;
  };
  const chartOpts = (c) => {
    const pct = c.pct !== false && c.type !== "line";
    const o = { catAxisLabelColor: H.sub, valAxisLabelColor: H.sub, catAxisLabelFontSize: c.cfs || 15, valAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontSize: 15, dataLabelFontFace: "+mn-lt", dataLabelColor: H.text, titleFontFace: "+mj-lt", titleColor: H.navy, titleFontSize: 18, valGridLine: { color: "DDE3EA", size: 0.75 }, catGridLine: { style: "none" }, showLegend: c.series.length > 1, legendPos: "b", legendFontSize: 15, legendFontFace: "+mn-lt", showValue: true, showTitle: !!c.title, title: c.title || "" };
    if (pct) { o.valAxisLabelFormatCode = '0"%"'; o.dataLabelFormatCode = c.fmt || '0"%"'; }
    else if (c.fmt) { o.dataLabelFormatCode = c.fmt; o.valAxisLabelFormatCode = c.fmt; }
    if (c.max) o.valAxisMaxVal = c.max;
    if (c.type === "bar" || c.type === "col") { o.barDir = c.type; o.dataLabelPosition = "outEnd"; o.barGrouping = "clustered"; }
    if (c.type === "line") { o.lineDataSymbol = "circle"; o.lineDataSymbolSize = 8; o.showValue = !!c.values; o.lineSize = 3; o.valAxisMinVal = 0; }
    o.chartColors = c.colors ? c.colors.map(col) : (c.series.length > 1 ? [H.gray, H.teal, H.amber, H.violet] : [H.teal]);
    return o;
  };
  const addChart = (s, c, x, y, w, h) => {
    if (c.type === 'bar' && c.colors && c.colors.length > 1 && c.series.length === 1) { /* cores por categoria */ }
    const rev = c.type === "bar"; const L = rev ? [...c.labels].reverse() : c.labels;
    const data = c.series.map((se) => ({ name: se.name, labels: L, values: rev ? [...se.values].reverse() : se.values }));
    if (rev && c.colors && c.colors.length > 1 && c.series.length === 1) c = { ...c, colors: [...c.colors].reverse() };
    if (c.type === "doughnut" || c.type === "pie") {
      s.addChart(c.type === "pie" ? pres.charts.PIE : pres.charts.DOUGHNUT, data, { x, y, w, h, holeSize: 55, chartColors: (c.colors || ["t", "v", "a", "r", "g", "c"]).map(col), showPercent: true, showValue: false, dataLabelColor: "FFFFFF", dataLabelFontSize: 16, dataLabelFontFace: "+mn-lt", dataLabelFontBold: true, showLegend: true, legendPos: "b", legendFontSize: 15, legendFontFace: "+mn-lt", showTitle: !!c.title, title: c.title || "", titleFontSize: 18, titleColor: H.navy, titleFontFace: "+mj-lt" });
    } else s.addChart(c.type === "line" ? pres.charts.LINE : pres.charts.BAR, data, { x, y, w, h, ...chartOpts(c) });
  };
  R.chart = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 1.95 : 1.4; const bottom = 6.3;
    const cw = sp.points ? 7.4 : 12.1;
    if (sp.charts) { const w = (cw - 0.2 * (sp.charts.length - 1)) / sp.charts.length; sp.charts.forEach((c, i) => addChart(s, c, 0.6 + i * (w + 0.2), top, w, bottom - top)); }
    else addChart(s, sp.chart, 0.6, top, cw, bottom - top);
    if (sp.points) {
      const n = sp.points.length, st = (bottom - top) / n;
      for (let i = 0; i < n; i++) { const [ic, c, head, desc] = sp.points[i]; const y = top + i * st; await circ(s, 8.25, y + 0.1, 0.8, col(c), ic); tb(s, ht(head, desc, 18, 15), { x: 9.25, y: y, w: 3.5, h: st - 0.08, valign: "top", margin: 0 }); }
    }
    note(s, sp.note, 6.38); return s;
  };
  R.stats = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const n = sp.stats.length, gap = 0.25, w = (12.1 - gap * (n - 1)) / n; const top = sp.intro ? 2.05 : 1.55; const h = sp.text ? 2.55 : 4.5;
    sp.stats.forEach(([v, l, c], i) => {
      const x = 0.6 + i * (w + gap); card(s, x, top, w, h, col(c || "n"));
      tb(s, v, { x: x + 0.1, y: top + 0.2, w: w - 0.2, h: 1.1, fontSize: sp.vs || 44, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
      tb(s, l, { x: x + 0.15, y: top + 1.3, w: w - 0.3, h: h - 1.4, fontSize: 16, color: "FFFFFF", align: "center", valign: "top", margin: 0 });
    });
    if (sp.text) { const y = top + h + 0.25; card(s, 0.6, y, 12.1, 6.3 - y, H.light); tb(s, sp.text, { x: 0.85, y, w: 11.6, h: 6.3 - y, fontSize: 18, color: H.text, valign: "middle" }); }
    note(s, sp.note, 6.38); return s;
  };
  R.compare = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 2.0 : 1.45; const bottom = sp.bottom ? 5.35 : (sp.note ? 6.3 : 6.6);
    for (const [k, x] of [["left", 0.6], ["right", 6.75]]) {
      const b = sp[k]; const c = col(b.color);
      card(s, x, top, 5.95, bottom - top, H.light);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: top, w: 5.95, h: 0.85, rectRadius: 0.12, fill: { color: c }, line: { color: c } });
      if (b.icon) s.addImage({ data: await icon(b.icon, "FFFFFF"), x: x + 0.25, y: top + 0.17, w: 0.5, h: 0.5 });
      tb(s, b.head, { x: x + (b.icon ? 0.9 : 0.25), y: top, w: 4.9, h: 0.85, fontSize: 21, bold: true, color: "FFFFFF", valign: "middle", margin: 0 });
      tb(s, b.items ? bullets(b.items, b.fs || 18) : b.text, { x: x + 0.2, y: top + 1.0, w: 5.55, h: bottom - top - 1.1, fontSize: b.fs || 18, color: H.text, valign: "top", paraSpaceAfter: 10 });
    }
    if (sp.bottom) { card(s, 0.6, 5.55, 12.1, (sp.note ? 6.3 : 6.6) - 5.55, H.navy); tb(s, sp.bottom, { x: 0.85, y: 5.55, w: 11.6, h: (sp.note ? 6.3 : 6.6) - 5.55, fontSize: 17, color: "FFFFFF", valign: "middle" }); }
    note(s, sp.note); return s;
  };
  R.table = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 2.0 : 1.45; const f = sp.fs || 16;
    const head = sp.head.map((t) => ({ text: t, options: { bold: true, color: "FFFFFF", fill: { color: col(sp.color || "n") } } }));
    const rows = sp.rows.map((r, i) => r.map((t) => (typeof t === "string" ? { text: t, options: { fill: { color: i % 2 ? "FFFFFF" : H.light } } } : t)));
    const colW = sp.colW || sp.head.map(() => 12.1 / sp.head.length);
    rows.forEach((r, ri) => r.forEach((cell, ci) => check(`E${spec.enc} s${idx} tab`, cell.text, colW[ci], sp.rowH || 0.6, f)));
    s.addTable([head, ...rows], { x: 0.6, y: top, w: 12.1, colW, fontSize: f, color: H.text, border: { type: "solid", pt: 0.75, color: "C9D3DD" }, valign: "middle", rowH: sp.rowH ? [0.55, ...rows.map(() => sp.rowH)] : undefined, margin: 0.06 });
    if (sp.below) {
      const n = sp.below.length, gap = 0.2, w = (12.1 - gap * (n - 1)) / n; const bottom = sp.note ? 6.3 : 6.6; const y = sp.belowY || 4.1; const h = bottom - y;
      for (let i = 0; i < n; i++) { const [ic, c, head, desc] = sp.below[i]; const x = 0.6 + i * (w + gap); card(s, x, y, w, h, H.light); if (h < 2) { await circ(s, x + 0.2, y + (h - 0.75) / 2, 0.75, col(c), ic); tb(s, ht(head, desc, 18, 16), { x: x + 1.1, y: y + 0.05, w: w - 1.25, h: h - 0.1, valign: "middle", margin: 0 }); continue; } await circ(s, x + 0.2, y + 0.2, 0.75, col(c), ic); tb(s, head, { x: x + 1.1, y: y + 0.15, w: w - 1.25, h: 0.85, fontSize: 18, bold: true, color: H.navy, valign: "middle", margin: 0 }); tb(s, desc, { x: x + 0.2, y: y + 1.1, w: w - 0.4, h: h - 1.2, fontSize: 16, color: H.sub, valign: "top", margin: 0 }); }
    }
    note(s, sp.note); return s;
  };
  R.prompt = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 2.0 : 1.45; const bottom = sp.note ? 6.3 : 6.6;
    const boxes = sp.boxes || [sp.bad && { ...sp.bad, color: sp.bad.color || "r", icon: "FaTimesCircle" }, sp.good && { ...sp.good, color: sp.good.color || "g", icon: "FaCheckCircle" }].filter(Boolean);
    const n = boxes.length, gap = 0.25, w = (12.1 - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const b = boxes[i]; const x = 0.6 + i * (w + gap); const c = col(b.color);
      card(s, x, top, w, bottom - top, H.light);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: top, w, h: 0.7, rectRadius: 0.12, fill: { color: c }, line: { color: c } });
      s.addImage({ data: await icon(b.icon || "FaKeyboard", "FFFFFF"), x: x + 0.2, y: top + 0.13, w: 0.44, h: 0.44 });
      tb(s, b.label, { x: x + 0.8, y: top, w: w - 1.0, h: 0.7, fontSize: 19, bold: true, color: "FFFFFF", valign: "middle", margin: 0 });
      const wh = b.why ? 1.2 : 0; const ph = bottom - top - 1.0 - wh;
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.2, y: top + 0.85, w: w - 0.4, h: ph, fill: { color: "FFFFFF" }, line: { color: c, width: 1.5, dashType: "dash" } });
      tb(s, b.text, { x: x + 0.3, y: top + 0.9, w: w - 0.6, h: ph - 0.1, fontSize: b.fs || 16, fontFace: "Courier New", color: H.text, valign: "top" }, b.fs || 16);
      if (b.why) tb(s, b.why, { x: x + 0.2, y: bottom - wh - 0.05, w: w - 0.4, h: wh, fontSize: 15, italic: true, color: H.sub, valign: "middle", margin: 0 });
    }
    note(s, sp.note); return s;
  };
  R.def = async (sp) => {
    const s = content(sp.title);
    card(s, 0.6, 1.45, 12.1, sp.items ? 1.9 : 3.0, H.navy);
    s.addImage({ data: await icon("FaQuoteLeft", H.amber), x: 0.85, y: 1.65, w: 0.55, h: 0.55 });
    tb(s, [{ text: sp.term ? sp.term + ": " : "", options: { bold: true, color: H.amber } }, { text: sp.text, options: { color: "FFFFFF" } }], { x: 1.6, y: 1.5, w: 10.9, h: (sp.items ? 1.9 : 3.0) - 0.4, fontSize: sp.fs || 21, valign: "middle", margin: 0 });
    if (sp.source) tb(s, sp.source, { x: 1.6, y: 1.45 + (sp.items ? 1.9 : 3.0) - 0.45, w: 10.9, h: 0.4, fontSize: 14, italic: true, color: "CADCFC", margin: 0 });
    if (sp.items) {
      const n = sp.items.length, cols = Math.min(n, sp.cols || 3), rows = Math.ceil(n / cols), gap = 0.2, top = 3.6, bottom = sp.note ? 6.3 : 6.6;
      const w = (12.1 - gap * (cols - 1)) / cols, h = (bottom - top - gap * (rows - 1)) / rows;
      for (let i = 0; i < n; i++) { const [ic, c, head, desc] = sp.items[i]; const x = 0.6 + (i % cols) * (w + gap), y = top + Math.floor(i / cols) * (h + gap); card(s, x, y, w, h, H.light); const d = Math.min(0.75, h - 0.3); await circ(s, x + 0.18, y + (h - d) / 2, d, col(c), ic); tb(s, ht(head, desc, 18, 15), { x: x + d + 0.32, y: y + 0.05, w: w - d - 0.45, h: h - 0.1, valign: "middle", margin: 0 }); }
    }
    note(s, sp.note); return s;
  };
  R.graph = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const kx = sp.sx || 1, ky = sp.sy || 1; const N = {}; for (const [id, v] of Object.entries(sp.nodes)) N[id] = [v[0] * kx, v[1] * ky, ...v.slice(2)]; const d = sp.d || 0.75; const ox = 0.6, oy = sp.intro ? 2.0 : 1.5;
    for (const e of sp.edges) {
      const [a, b, label, hi] = e; const [x1, y1] = N[a], [x2, y2] = N[b];
      const bw = sp.bw || d; const X1 = ox + x1 + bw / 2, Y1 = oy + y1 + d / 2, X2 = ox + x2 + bw / 2, Y2 = oy + y2 + d / 2;
      s.addShape(pres.shapes.LINE, { x: Math.min(X1, X2), y: Math.min(Y1, Y2), w: Math.abs(X2 - X1) || 0.001, h: Math.abs(Y2 - Y1) || 0.001, flipV: (X2 - X1) * (Y2 - Y1) < 0, line: { color: hi ? col(hi === true ? "a" : hi) : "B8C2CC", width: hi ? 4.5 : 2 } });
      if (label) tb(s, label, { x: (X1 + X2) / 2 - 0.4, y: (Y1 + Y2) / 2 - 0.2, w: 0.8, h: 0.4, fontSize: 14, bold: true, color: H.navy, align: "center", valign: "middle", fill: { color: "FFFFFF" }, margin: 0 });
    }
    for (const [id, [x, y, label, c, sub]] of Object.entries(N)) {
      const cc = col(c || "t"); const bw = sp.bw || d;
      if (sp.bw) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ox + x, y: oy + y, w: bw, h: d, rectRadius: 0.12, fill: { color: cc }, line: { color: "FFFFFF", width: 2 } });
      else s.addShape(pres.shapes.OVAL, { x: ox + x, y: oy + y, w: d, h: d, fill: { color: cc }, line: { color: "FFFFFF", width: 2 } });
      tb(s, label || id, { x: ox + x - (sp.bw ? 0 : 0.2), y: oy + y, w: sp.bw ? bw : d + 0.4, h: d, fontSize: sp.nfs || 16, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
      if (sub) tb(s, sub, { x: ox + x - 0.5, y: oy + y + d, w: d + 1.0, h: 0.4, fontSize: 14, color: H.sub, align: "center", margin: 0 });
    }
    for (const t of sp.texts || []) tb(s, t[4], { x: ox + t[0], y: oy + t[1], w: t[2], h: t[3], fontSize: t[5] || 18, bold: true, color: col(t[6] || "n"), align: "center", valign: "middle", margin: 0 });
    for (const a of sp.arrows || []) s.addImage({ data: await icon("FaArrowRight", H.gray), x: ox + a[0], y: oy + a[1], w: a[2] || 0.6, h: a[2] || 0.6 });
    if (sp.side) await side(s, sp.side, 8.3, sp.intro ? 2.0 : 1.45, 4.4, (sp.note ? 6.3 : 6.6) - (sp.intro ? 2.0 : 1.45));
    note(s, sp.note); return s;
  };
  R.mindmap = async (sp) => {
    const s = content(sp.title || "Mapa mental da aula");
    const cx = 6.67, cy = 3.85; const b = sp.branches;
    const P8 = [[-4.2, -1.8], [0, -2.05], [4.2, -1.8], [4.6, 0.05], [4.2, 1.8], [0, 2.05], [-4.2, 1.8], [-4.6, 0.05]];
    const P6 = [[-4.2, -1.7], [0, -2.05], [4.2, -1.7], [4.2, 1.7], [0, 2.05], [-4.2, 1.7]];
    const P7 = [[-4.2, -1.8], [0, -2.05], [4.2, -1.8], [4.6, 0.05], [4.2, 1.8], [0, 2.05], [-4.2, 1.8]];
    const pos = b.length === 8 ? P8 : b.length === 7 ? P7 : P6;
    b.forEach((br, i) => { const [dx, dy] = pos[i]; s.addShape(pres.shapes.LINE, { x: Math.min(cx, cx + dx), y: Math.min(cy, cy + dy), w: Math.abs(dx) || 0.001, h: Math.abs(dy) || 0.001, flipV: dx * dy < 0, line: { color: col(br[1]), width: 3 } }); });
    s.addShape(pres.shapes.OVAL, { x: cx - 1.6, y: cy - 0.78, w: 3.2, h: 1.56, fill: { color: H.navy }, line: { color: H.amber, width: 3 } });
    tb(s, sp.center, { x: cx - 1.5, y: cy - 0.7, w: 3.0, h: 1.4, fontSize: sp.cfs || 19, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0.02 });
    b.forEach((br, i) => {
      const [dx, dy] = pos[i]; const w = 3.2, h = br[2] ? 1.15 : 0.85; const x = cx + dx - w / 2, y = cy + dy - h / 2;
      card(s, x, y, w, h, col(br[1]));
      tb(s, br[2] ? [{ text: br[0], options: { bold: true, fontSize: 17, breakLine: true } }, { text: br[2], options: { fontSize: 14 } }] : br[0], { x, y, w, h, fontSize: 17, bold: !br[2], color: "FFFFFF", align: "center", valign: "middle", margin: 0.04 });
    });
    note(s, sp.note || "Copie ou fotografe este mapa para o seu diário de bordo", 6.45);
    return s;
  };
  R.image = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 2.0 : 1.45; const iw = sp.iw || 5.6, ih = sp.ih || 4.2;
    if (imgOk(sp.img && sp.img.file)) {
      const m = await sharp(path.join(IMG, sp.img.file)).metadata(); const r = Math.min(iw / m.width, ih / m.height); const w2 = m.width * r, h2 = m.height * r;
      s.addImage({ path: path.join(IMG, sp.img.file), x: 0.6 + (iw - w2) / 2, y: top, w: w2, h: h2, objectName: "imagem-" + sp.img.file });
      tb(s, "Imagem: " + sp.img.credit, { x: 0.6, y: top + h2 + 0.05, w: iw, h: Math.min(0.9, 6.85 - top - h2 - 0.1), fontSize: 14, italic: true, color: H.gray, valign: "top", margin: 0 });
      useImg(sp.img);
    } else {
      card(s, 0.6, top, iw, ih, H.navy);
      if (sp.board) {
        const nr = sp.board.length, nc = sp.board[0].length, cs = Math.min((iw - 1.0) / nc, (ih - 1.2) / nr); const bx = 0.6 + (iw - cs * nc) / 2, by = top + 0.3;
        sp.board.forEach((row, r) => row.forEach((v, c2) => { if (v === "" || v === null) return; s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx + c2 * cs + 0.05, y: by + r * cs + 0.05, w: cs - 0.1, h: cs - 0.1, rectRadius: 0.08, fill: { color: H.amber }, line: { color: H.amber } }); tb(s, String(v), { x: bx + c2 * cs, y: by + r * cs, w: cs, h: cs, fontSize: 30, bold: true, color: H.navy, align: "center", valign: "middle", margin: 0 }); }));
        tb(s, sp.altText || "", { x: 0.8, y: by + nr * cs + 0.1, w: iw - 0.4, h: top + ih - (by + nr * cs + 0.1), fontSize: 16, color: "FFFFFF", align: "center", valign: "middle" });
      } else {
        s.addImage({ data: await icon(sp.alt || "FaImage", H.amber), x: 0.6 + iw / 2 - 1, y: top + 0.5, w: 2, h: 2 });
        tb(s, sp.altText || "", { x: 0.8, y: top + 2.7, w: iw - 0.4, h: ih - 2.8, fontSize: 18, color: "FFFFFF", align: "center", valign: "top" });
      }
    }
    const x = 0.6 + iw + 0.35, w = 12.7 - x;
    if (sp.items && typeof sp.items[0] !== "string") {
      const n = sp.items.length, st = (6.3 - top) / n;
      for (let i = 0; i < n; i++) { const [ic, c, head, desc] = sp.items[i]; const y = top + i * st; await circ(s, x, y + 0.05, 0.75, col(c), ic); tb(s, ht(head, desc, 18, 15), { x: x + 0.95, y, w: w - 0.95, h: st - 0.08, valign: "top", margin: 0 }); }
    } else await side(s, { head: sp.head, items: sp.items, text: sp.text, icon: sp.icon, color: sp.color }, x, top, w, 6.3 - top);
    return s;
  };
  R.code = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 2.0 : 1.45; const bottom = sp.note ? 6.3 : 6.6; const lw = sp.lw || 6.6;
    card(s, 0.6, top, lw, bottom - top, "1E2A44");
    tb(s, sp.codeHead || "", { x: 0.8, y: top + 0.08, w: lw - 0.4, h: 0.5, fontSize: 16, bold: true, color: H.amber, margin: 0 });
    tb(s, sp.code, { x: 0.8, y: top + 0.6, w: lw - 0.4, h: bottom - top - 0.7, fontSize: sp.cfs || 16, fontFace: "Courier New", color: "E6F4F5", valign: "top" }, sp.cfs || 16);
    await side(s, sp.side, 0.6 + lw + 0.3, top, 12.1 - lw - 0.3, bottom - top);
    note(s, sp.note); return s;
  };
  R.big = async (sp) => {
    const s = pres.addSlide({ masterName: "CAPA_ESCURA", sectionTitle: sec(sp.sec) });
    s.addImage({ data: await icon(sp.icon || "FaLightbulb", H.amber), x: 0.8, y: 1.0, w: 1.0, h: 1.0 });
    tb(s, sp.kicker || "Para refletir", { x: 2.0, y: 1.05, w: 10, h: 0.9, fontSize: 24, bold: true, color: H.amber, valign: "middle" });
    tb(s, sp.text, { x: 0.8, y: 2.3, w: 11.7, h: 2.6, fontSize: sp.fs || 32, bold: true, color: "FFFFFF", valign: "middle" });
    if (sp.sub) tb(s, sp.sub, { x: 0.8, y: 5.0, w: 11.7, h: 1.4, fontSize: 19, color: "CADCFC", valign: "top" });
    return s;
  };
  R.quiz = async (sp) => {
    const s = content(sp.title);
    card(s, 0.6, 1.4, 12.1, 1.25, H.navy);
    tb(s, sp.q, { x: 0.85, y: 1.4, w: 11.6, h: 1.25, fontSize: sp.qfs || 19, color: "FFFFFF", bold: true, valign: "middle" });
    const L = "ABCDE"; const n = sp.options.length; const st = 3.0 / n;
    sp.options.forEach((o, i) => {
      const y = 2.85 + i * st; s.addShape(pres.shapes.OVAL, { x: 0.6, y: y + 0.05, w: 0.5, h: 0.5, fill: { color: H.teal }, line: { color: H.teal } });
      tb(s, L[i], { x: 0.6, y: y + 0.05, w: 0.5, h: 0.5, fontSize: 17, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
      tb(s, o, { x: 1.3, y, w: 11.4, h: st - 0.04, fontSize: 17, color: H.text, valign: "middle", margin: 0 });
    });
    card(s, 0.6, 5.95, 12.1, 0.85, H.light);
    tb(s, [{ text: "Gabarito: " + L[sp.answer] + ".  ", options: { bold: true, color: H.green } }, { text: sp.explain, options: { color: H.text } }], { x: 0.8, y: 5.95, w: 11.7, h: 0.85, fontSize: 15, valign: "middle", margin: 0 });
    return s;
  };
  R.labdiv = async (sp) => {
    const s = pres.addSlide({ masterName: "DIVISOR", sectionTitle: sec(sp.sec || "Laboratório") });
    const im = sp.img || { file: "laboratorio.jpg", credit: "Michael Surran, \"Students working on class assignment in computer lab\", licença CC BY-SA 2.0, via Wikimedia Commons" };
    if (imgOk(im.file)) { s.addImage({ path: path.join(IMG, im.file), x: 7.0, y: 0.9, w: 5.6, h: 4.2 }); tb(s, "Foto: " + im.credit, { x: 7.0, y: 5.15, w: 5.6, h: 0.9, fontSize: 14, italic: true, color: "E6F4F5" }); useImg(im); }
    tb(s, sp.kicker || "Momento 2", { x: 0.7, y: 1.4, w: 6, h: 0.6, fontSize: 22, bold: true, color: H.amber });
    tb(s, sp.title, { x: 0.7, y: 2.0, w: 6.0, h: 2.1, fontSize: 36, bold: true, color: "FFFFFF", valign: "top" });
    tb(s, sp.sub || "2 aulas de 45 minutos  |  prática guiada e registro no diário de bordo", { x: 0.7, y: 4.25, w: 6, h: 0.9, fontSize: 19, color: "E6F4F5" });
    return s;
  };
  R.roteiro = async (sp) => {
    const s = content(sp.title || "Roteiro do laboratório"); const n = sp.steps.length; const st = Math.min(0.98, 4.9 / n);
    const cs = [H.navy, H.teal, H.violet, H.amber, H.green, H.red, H.gray];
    sp.steps.forEach((a, i) => {
      const y = 1.45 + i * st; const c = cs[i % cs.length];
      s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: st - 0.18, h: st - 0.18, fill: { color: c }, line: { color: c } });
      tb(s, String(i + 1), { x: 0.6, y, w: st - 0.18, h: st - 0.18, fontSize: 22, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
      card(s, 1.6, y, 9.0, st - 0.18, H.light);
      tb(s, a[0], { x: 1.8, y, w: 8.7, h: st - 0.18, fontSize: sp.fs || 19, bold: true, color: H.navy, valign: "middle", margin: 0 });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.8, y: y + 0.08, w: 1.9, h: st - 0.34, rectRadius: 0.25, fill: { color: c }, line: { color: c } });
      tb(s, a[1], { x: 10.8, y: y + 0.08, w: 1.9, h: st - 0.34, fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    });
    note(s, sp.note || "Total de 90 minutos, com tempo reservado para dúvidas e para o registro no diário de bordo", 6.45);
    return s;
  };
  R.steps = async (sp) => {
    const s = content(sp.title); intro(s, sp.intro);
    const top = sp.intro ? 2.0 : 1.45; const bottom = sp.note ? 6.3 : 6.6; const n = sp.steps.length; const st = (bottom - top) / n; const W = sp.side ? 7.3 : 12.1;
    sp.steps.forEach((t, i) => {
      const y = top + i * st; const d = Math.min(0.62, st - 0.12);
      s.addShape(pres.shapes.OVAL, { x: 0.6, y: y + (st - d) / 2 - 0.03, w: d, h: d, fill: { color: col(sp.color || "n") }, line: { color: col(sp.color || "n") } });
      tb(s, String(i + 1), { x: 0.6, y: y + (st - d) / 2 - 0.03, w: d, h: d, fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
      tb(s, t, { x: 0.6 + d + 0.2, y, w: W - d - 0.2, h: st - 0.06, fontSize: sp.fs || 17, color: H.text, valign: "middle", margin: 0 });
    });
    if (sp.side) await side(s, sp.side, 8.2, top, 4.5, bottom - top);
    note(s, sp.note); return s;
  };
  R.close = async (sp) => {
    const s = pres.addSlide({ masterName: "CAPA_ESCURA", sectionTitle: sec(sp.sec) });
    tb(s, sp.title || "Para a próxima aula", { x: 0.7, y: 0.7, w: 11.9, h: 0.9, fontSize: 36, bold: true, color: "FFFFFF" });
    const n = sp.items.length; const st = Math.min(1.35, 4.0 / n);
    for (let i = 0; i < n; i++) { const [ic, c, t] = sp.items[i]; const y = 1.9 + i * st; await circ(s, 0.7, y, Math.min(0.95, st - 0.2), col(c), ic); tb(s, t, { x: 1.95, y, w: 10.6, h: Math.min(0.95, st - 0.2) + 0.1, fontSize: 21, color: "FFFFFF", valign: "middle", margin: 0 }); }
    tb(s, sp.foot || "Dúvidas? Fale comigo pelo Google Classroom.", { x: 0.7, y: 6.1, w: 11.9, h: 0.6, fontSize: 20, italic: true, color: H.amber });
    return s;
  };
  R.credits = async () => {
    const s = content("Créditos das imagens e fontes consultadas");
    const imgs = usedImgs.map((u) => (u.file === "laboratorio.jpg" ? "Foto do laboratório: " : "") + u.credit + ".");
    imgs.push("Ícones: Font Awesome (biblioteca react-icons), licença CC BY 4.0. Esquemas, gráficos e mapa mental elaborados pelo professor a partir das fontes citadas.");
    const items = [{ text: "Imagens", options: { bold: true, fontSize: 19, color: H.navy, breakLine: true } }, ...imgs.map((t) => ({ text: t, options: { bullet: true, breakLine: true } })), { text: "Fontes e referências", options: { bold: true, fontSize: 19, color: H.navy, breakLine: true } }, ...spec.fontes.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < spec.fontes.length - 1 } }))];
    const fsz = spec.fontes.length + imgs.length > 9 ? 14 : 15;
    tb(s, items, { x: 0.6, y: 1.35, w: 12.1, h: 5.5, fontSize: fsz, color: H.text, valign: "top", paraSpaceAfter: 4 });
    return s;
  };

  for (const sp of spec.slides) {
    idx++;
    if (sp.sec) sec(sp.sec);
    if (!R[sp.t]) throw new Error("tipo desconhecido " + sp.t);
    const s = await R[sp.t](sp);
    if (sp.n) s.addNotes(sp.n);
  }
  idx++; await R.credits();
  const file = path.join(outDir, spec.arquivo + ".pptx");
  await pres.writeFile({ fileName: file });
  await applyTheme(file, THEME);
  return { file, slides: idx };
}

module.exports = { buildDeck, WARN, H };
if (require.main === module) {
  (async () => {
    const ids = process.argv.slice(2);
    for (const id of ids) {
      const spec = require(path.join(__dirname, "specs", id + ".js"));
      const r = await buildDeck(spec, path.join(__dirname, "out"));
      console.log("OK", r.file, r.slides, "slides");
    }
    if (WARN.length) console.log("AVISOS:\n" + WARN.join("\n"));
  })().catch((e) => { console.error(e); process.exit(1); });
}
