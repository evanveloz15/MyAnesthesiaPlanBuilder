/* Sheet engine: turns a day + template into pages of simple drawing steps (points, top-left origin).
   The same pages are drawn as PDF (jsPDF), on-screen preview (SVG) and picture (canvas), so they always match. */
{
const DARK = '#202020', GREY = '#E4E4E4', LINE = '#888888', INK = '#1a1a1f', MID = '#737379', HINT = '#8c8c94', BAND = '#e0e0e6';
const F = window.FONTS;
const GL = '\ue000'; for (const f of ['C', 'CB']) F[f].w[GL] = F[f].w[' '];
const clean = s => [...String(s ?? '').replaceAll(GL, ' ').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, ' ')].map(ch => F.C.w[ch] != null ? ch : ch === '\u2009' || ch === '\u202f' ? ' ' : '?').join('');
const tw = (s, f, z) => { let n = 0; for (const ch of s) n += F[f].w[ch] ?? 600; return n * z / 1000; };
/* A number never separates from its unit at the end of a line */
const glue = s => clean(s).replace(/± /g, '±' + GL).replace(/(\d) (?=(?:mg|mcg|g|kg|units?|U|mL|L|cm|mmHg|min)\b)/g, '$1' + GL).replace(/(mg\/kg) = (?=\d)/g, `$1${GL}=${GL}`);
const wrap = (s, w, f, z) => {
  const out = []; let cur = '';
  for (let word of glue(s).split(/ +/)) {
    while (tw(word, f, z) > w && word.length > 1) { let i = word.length; while (i > 1 && tw(word.slice(0, i), f, z) > w) i--; if (cur) { out.push(cur); cur = ''; } out.push(word.slice(0, i)); word = word.slice(i); }
    const t = cur ? cur + ' ' + word : word;
    if (tw(t, f, z) <= w) cur = t; else { out.push(cur); cur = word; }
  }
  if (cur || !out.length) out.push(cur);
  return out;
};
const T = (x, y, s, z, f = 'C', c = '#000000', a = 'l') => ({ k: 't', x, y, s: clean(s), z, f, c, a });
const R = (x, y, w, h, fill, stroke, lw = .7) => ({ k: 'r', x, y, w, h, fill, stroke, lw });
const L = (x1, y1, x2, y2, c = LINE, lw = .4, dash) => ({ k: 'l', x1, y1, x2, y2, c, lw, dash });

/* ---------- Day Sheet: landscape, always three panels, so it folds the same way every day ----------
   Top half = who the patient is. Bottom half = what I am doing and what to ask. The half fold sits between them. */
const W = 792, H = 612, M = 16, G = 14, TOP = 12, HG = 11;
const PW = (W - 2 * M - 2 * G) / 3, PX = j => M + j * (PW + G);
const Y0 = M + TOP, MIDY = H / 2;                       // the half fold sits exactly on the page center
const halves = [[Y0, MIDY - HG / 2], [MIDY + HG / 2, H - M]], HALF = halves[0][1] - halves[0][0];
/* Wrap text that mixes bold and regular. Returns lines of [text, bold, x] */
const rwrap = (runs, w, z) => {
  const out = [[]]; let x = 0;
  for (const [t, b] of runs) for (const word of glue(t).split(/ +/).filter(Boolean)) {
    const f = b ? 'CB' : 'C', sp = x ? tw(' ', f, z) : 0; let q = word, n = tw(q, f, z);
    if (x && x + sp + n > w) { out.push([]); x = 0; } else x += sp;
    while (n > w && q.length > 1) { let i = q.length; while (i > 1 && tw(q.slice(0, i), f, z) > w) i--; out[out.length - 1].push([q.slice(0, i), b, x]); out.push([]); x = 0; q = q.slice(i); n = tw(q, f, z); }
    const L0 = out[out.length - 1], p = L0[L0.length - 1]; if (p && p[1] === b && sp) p[0] += ' ' + q; else L0.push([q, b, x]); x += n;
  }
  return out;
};
const rdraw = (ls, x, y, z) => ls.map(([t, b, dx]) => T(x + dx, y, t, z, b ? 'CB' : 'C'));
/* Drug amounts print bold so they are quick to find while drawing up */
const boldDose = t => { const o = []; let i = 0; for (const m of clean(t).matchAll(/(?<![\d.–(])\d[\d.,–]* (?:mg|mcg|g|units|mL)\b(?!\/)/g)) { const open = (t.slice(0, m.index).match(/\(/g) || []).length - (t.slice(0, m.index).match(/\)/g) || []).length; if (open > 0) continue; o.push([t.slice(i, m.index), 0], [m[0], 1]); i = m.index + m[0].length; } o.push([t.slice(i), 0]); return o.filter(r => r[0]); };

/* One case as drawing units. mode is the list of sections that sit under the patient on the top half (r recheck, g goals, c considerations), or 'C' = everything flows. one = one condition per line */
function panel(c, s, mine, room, mode, one) {
  const lh = s * 1.18, top = [], bot = []; let u = top;
  const add = (h, d, x = {}) => u.push({ h, d, ...x }), gap = h => add(h, () => [], { gap: 1 });
  { // header
    const nw = s * 2.7, ts = s * 1.28, w = PW - nw - 8, pl = rwrap([[c.start, 1], [c.proc, 1]], w, ts), il = c.info ? wrap(c.info, w, 'C', s) : [], l1 = ts * 1.18, h = pl.length * l1 + il.length * s * 1.22 + 6;
    add(h, (x, y) => [R(x, y, PW, h, GREY), R(x, y, nw, h, DARK), T(x + nw / 2, y + h / 2 + s * .72, String(c.n), s * 2, 'CB', '#ffffff', 'c'),
      ...pl.flatMap((t, i) => rdraw(t, x + nw + 5, y + 2 + l1 * i + ts * .95, ts)), ...il.map((t, i) => T(x + nw + 5, y + 2 + l1 * pl.length + s * 1.22 * i + s * .98, t, s))]);
  }
  if (c.allergy) { // its own strip, same place on every case. Heavy frame when there is one
    const al = c.allergy, lab = al.head.toUpperCase(), lw = tw(clean(lab), 'CB', s * .9) + 8, ls = al.l.length ? rwrap([[al.l.join(' · '), !al.none]], PW - lw - 8, s) : [[]], h = ls.length * lh + 3.4, hot = al.l.length && !al.none; gap(2.2);
    add(h, (x, y) => [R(x, y, lw, h, hot ? DARK : GREY), R(x, y, PW, h, null, DARK, hot ? 1.5 : .6), T(x + 4, y + s * 1.12 + .6, lab, s * .9, 'CB', hot ? '#ffffff' : '#000000'), ...ls.flatMap((q, i) => rdraw(q, x + lw + 4, y + s * 1.12 + .6 + lh * i, s))]);
  }
  if (c.writein.length) { gap(s * .35); add(s * 1.35 + 3, (x, y) => { const cw = PW / c.writein.length; return c.writein.flatMap((t, i) => { const a = x + 1 + cw * i, l = t.l || t, e = tw(clean(l), 'C', s * .95); return [T(a, y + s + 1, l, s * .95), ...(t.v ? (() => { let z = s * .95; const room = cw - e - 7; while (z > 4.4 && tw(clean(t.v), 'CB', z) > room) z -= .1; return [T(a + e + 3, y + s + 1, t.v, z, 'CB')]; })() : [L(a + e + 2, y + s + 2.4, x + cw * (i + 1) - 4, y + s + 2.4, '#444444', .5)])]; }); }); }
  const bar = (t, big, tag) => { gap(s * (big ? .34 : .28)); const z = s * .95, ls = wrap(t, PW - 6, 'CB', z), h = s * 1.14 * ls.length + (big ? 3 : 2.2); add(h, (x, y) => [R(x, y, PW, h, big ? DARK : GREY), ...ls.map((q, i) => T(x + 3, y + s * (.98 + 1.14 * i) + (big ? .2 : -.2), q, z, 'CB', big ? '#ffffff' : '#000000')), ...(tag && tw(clean(t + tag), 'CB', z) < PW - 24 ? [T(x + PW - 4, y + s * .98 + .2, tag, z, 'CB', '#ffffff', 'r')] : [])], { bar: 1 }); gap(s * .14); };
  const rows = sec => {
    const plan = sec.g === 'plan', kw = plan ? s * 4.1 : s * 4.6, use = sec.rows.filter(r => r.l.length || room); let first = 1;
    for (const r of use) {
      const kl = wrap(r.label, kw - 3, 'CB', s * .92), w = PW - kw - 3; let ls = [];
      if (r.p) { // history: the condition in bold with its med beside it
        const full = r.p.filter(p => p.b && p.t || p.own), rest = r.p.filter(p => !full.includes(p)), run = ps => ps.flatMap((p, i) => [...(p.b ? [[p.b, 1]] : []), ...(p.t ? [[p.t + (i < ps.length - 1 ? ' ·' : ''), 0]] : i < ps.length - 1 ? [['·', 0]] : [])]);
        const groups = one ? [...full.map(p => [p]), ...(rest.length ? [rest] : [])] : [r.p]; ls = groups.filter(g => g.length).flatMap(g => rwrap(run(g), w - s * .7, s).map((q, i) => ({ q, m: i || groups.length < 2 ? '' : '•' })));
      } else ls = r.l.flatMap(t => rwrap(boldDose(t), w - s * .7, s).map((q, i) => ({ q, m: i || r.l.length < 2 ? '' : '•' })));
      while (ls.length < Math.max(kl.length, room && !r.l.length ? 2 : 1)) ls.push({ q: [], m: '' });
      const top1 = first; first = 0;
      ls.forEach((o, i) => { const last = i === ls.length - 1, h = lh + (i ? 0 : .9) + (last ? .7 : 0), pt = i ? 0 : .9;
        add(h, (x, y, e) => [...(!i && !top1 ? [L(x, y, x + PW, y, LINE, .35)] : []), ...(kl[i] ? [T(x + 1, y + pt + s * .98, kl[i], s * .92, 'CB')] : []), ...(o.m ? [T(x + kw, y + pt + s * .98, o.m, s)] : []), ...rdraw(o.q, x + kw + (ls.some(z => z.m) ? s * .7 : 0), y + pt + s * .98, s)], { pad: last ? 1 : 0 }); });
    }
  };
  const list = (sec, write) => {
    const ind = sec.mark === '•' ? s * .75 : s * 1.15, ls = sec.rows[0].l.flatMap(t => { const q = wrap(t, PW - ind - 2, 'C', s); return q.map((v, i) => ({ q: v, m: i ? '' : sec.mark, end: i === q.length - 1 })); }); if (room && !ls.length) ls.push({ q: '', m: sec.mark, end: 1 }, { q: '', m: sec.mark, end: 1 });
    ls.forEach(o => add(lh, (x, y) => { const x1 = x + 1 + ind + tw(o.q, 'C', s) + 4, free = x + PW - x1; return [...(o.m ? [T(x + 1, y + s, o.m, s)] : []), T(x + 1 + ind, y + s, o.q, s), ...(write && o.end && free > 40 ? [L(x1, y + s + 1.6, x + PW, y + s + 1.6, '#9a9a9a', .4)] : [])]; }, { pad: write && o.end ? 1 : 0 }));
  };
  const secs = c.secs.filter(q => !(q.mine && !mine) && (q.rows.some(r => r.l.length) || room || q.id === 'ask')), get = f => secs.filter(f), big = get(q => q.kind === 'text'), pat = get(q => q.g === 'patient'), plan = get(q => q.g === 'plan'), re = get(q => q.id === 'recheck'), ask = get(q => q.id === 'ask'), other = secs.filter(q => ![...big, ...pat, ...plan, ...re, ...ask].includes(q)), up = q => mode !== 'C' && (q.mine && mode.includes('g') || q.id === 'consid' && mode.includes('c'));
  for (const q of big) { bar(q.head); const ls = q.rows[0].l.flatMap(t => wrap(t, PW - 2, 'C', s)); if (room && !ls.length) ls.push('', ''); ls.forEach(t => add(lh, (x, y) => [T(x + 1, y + s, t, s)])); }
  for (const q of pat) { bar(q.head, 1); rows(q); }
  const recheck = () => re.forEach(q => { bar(q.head); list(q, 1); });
  if (mode.includes('r')) recheck(); for (const q of other.filter(up)) { bar(q.head); list(q); } if (mode !== 'C') u = bot;
  for (const q of plan) { bar(q.head, 1, c.tech); rows(q); }
  for (const q of other.filter(q => !up(q))) { bar(q.head); list(q); }
  if (!mode.includes('r')) recheck();
  for (const q of ask) { bar(q.head, 1); list(q, 1); }
  return { top, bot };
}
const tall = us => us.reduce((a, q, i) => a + (q.gap && !i ? 0 : q.h), 0);
/* Draw one half: share spare room between the rows so there is space to write, then rule what is left */
function half(us, x, [a, b], ops, rule) {
  let y = a, spare = b - a - tall(us); const np = us.filter(q => q.pad).length, e = np ? Math.min(3.4, Math.max(0, spare - (rule ? 26 : 2)) / np) : 0;
  us.forEach((q, i) => { if (q.gap && !i) return; ops.push(...q.d(x, y)); y += q.h + (q.pad ? e : 0); });
  if (rule) for (let k = y + 15; k <= b - .5; k += 15) ops.push(L(x, k, x + PW, k, '#bbbbbb', .4));
  return y;
}
function flow(units, x, ops) {
  let i = 0;
  for (const [a, b] of halves) {
    let y = a, top = true;
    while (i < units.length) {
      const q = units[i];
      if (q.gap && top) { i++; continue; }
      let need = q.h; if (q.bar) need = Math.max(24, q.h + (units[i + 1]?.h || 0) + (units[i + 2]?.h || 0));
      if (y + need > b + .01) break;
      if (ops) ops.push(...q.d(x, y)); y += q.h; top = false; i++;
    }
  }
  return i >= units.length;
}
/* Website address and QR code (https://evanveloz15.github.io/MyAnesthesiaPlanBuilder) at the foot of a sheet. Switched off under What prints */
let WEB = true; const SITE = 'evanveloz15.github.io/MyAnesthesiaPlanBuilder', QRW = 26, QB = 31;
const QR = '1fca537f,105d7141,1748045d,1757fa5d,174a9f5d,105c3541,1fd5557f,d3700,1f77e8aa,131e1371,e406000,90853ea,e78ca0c,53256f1,1951bd3c,1a1f6512,f75ed0c,148cbef5,13e93944,14b264b2,13ffd9f7,1e1f1f,1fdc375c,104d7110,175949f4,17527d2d,175139fe,1050137a,1fdbce74'.split(',').map(h => parseInt(h, 16).toString(2).padStart(29, '0'));
function qrOps(x, y) { const m = QRW / 29, out = []; QR.forEach((r, j) => { for (const k of r.matchAll(/1+/g)) out.push(R(x + k.index * m, y + j * m, k[0].length * m, m + .02, '#000000')); }); return out; }
/* The logo in black ink only, for printing: left half solid, right half outlined, same outline and breath as the color logo. y = top, h = height */
const LOGO = (() => {
  const q = (p, c, e) => Array.from({ length: 9 }, (_, i) => { const t = i / 8, u = 1 - t; return [u * u * p[0] + 2 * t * u * c[0] + t * t * e[0], u * u * p[1] + 2 * t * u * c[1] + t * t * e[1]]; });
  const left = [...q([78, 128], [79, 103], [108, 105]), [256, 142], [256, 420], [96, 380], ...q([96, 380], [79, 374], [78, 357])], edge = [[250, 150.6], ...q([404, 112.3], [426, 109], [427, 129]), ...q([427, 357], [426, 369], [413, 373.6]), [250, 414.2]];
  const a = [[122, 326], ...q([150, 326], [165, 326], [169, 311]), ...q([184, 247], [189, 227], [210, 223]), [256, 219.4]], b = [[256, 219.4], ...q([300, 216], [324, 214], [329, 238]), ...q([337, 288], [343, 326], [372, 326]), [390, 326]];
  return [{ p: left, f: 1 }, { p: a, c: '#ffffff', w: 34, r: 1 }, { p: edge, w: 14 }, { p: b, w: 34 }, { p: [[380, 326], [390, 326]], w: 34, r: 1 }];
})();
const LOGOW = h => h * 356 / 316, logoOps = (x, y, h) => { const m = h / 316, at = p => p.map(([a, b]) => [x + (a - 78) * m, y + (b - 104) * m]); return LOGO.map(o => ({ k: 'p', p: at(o.p), fill: o.f && '#000000', c: o.f ? 0 : o.c || '#000000', lw: (o.w || 0) * m, r: o.r })); };
function webStrip(x1, y1) { const y = y1 - QRW, x = x1 - QRW - 6; return [...qrOps(x1 - QRW, y), ...logoOps(x - tw(SITE, 'C', 6.4) - 8 - LOGOW(QRW), y, QRW), T(x, y + 8.5, 'My Anesthesia Plan', 6.4, 'CB', INK, 'r'), T(x, y + 16.5, SITE, 6.4, 'C', INK, 'r'), T(x, y + 24, 'Drug sources and terms of use on the website', 5.4, 'C', '#555555', 'r')]; }
const siteLine = (x, y, z) => [...logoOps(x - tw(SITE, 'C', z) / 2 - 5 - LOGOW(8), y - 6.6, 8), T(x, y, SITE, z, 'C', '#555555', 'c')];
const foot = (t, qr) => T(W / 2, 600.6, t + (WEB && !qr ? '  ·  ' + SITE : ''), 4.7, 'C', '#555555', 'c');
/* One text size for the whole day, and the plan always starts at the fold. Each case picks which short sections sit under the patient */
const UPS = ['r', 'rg', 'rgc', 'g', 'gc', ''];
function pickUp0(c, s, mine, room, one, free) { for (const m of UPS) { const p = panel(c, s, mine, room, m, one); if (tall(p.top) <= HALF && tall(p.bot) <= HALF - free) return p; } return null; }
function dayFit(cs, mine, room, qr) {
  const pickUp = (c, s, mine, room, one, free) => pickUp0(c, s, mine, room, one, free + (qr && cs.indexOf(c) % 3 === 2 ? QB : 0));
  // free = room left to write under Team STEPPS
  for (const [one, min, free] of [[1, 7.6, 32], [1, 7.5, 18], [0, 7, 18], [0, 6.7, 0]]) for (let s = 8.4; s >= min - .001; s -= .1) if (cs.every(c => pickUp(c, s, mine, room, one, free))) return { s, one, free, mode: 'split' };
  let s = 7.4; while (s > 3 && !cs.every(c => flow(panel(c, s, mine, room, 'C', 0).top, 0))) s -= .05; return { s, mode: 'C', one: 0 };
}
function folds(ops) { for (const k of [1, 2]) { const x = PX(k) - G / 2; ops.push(L(x, Y0 - 2, x, H - M, LINE, .4, [2, 3])); } ops.push(L(M, MIDY, W - M, MIDY, LINE, .4, [2, 3])); }
function topline(a, b, ops, logo) { const lx = logo ? LOGOW(10.5) + 4 : 0; if (logo) ops.push(...logoOps(M, M - 1.6, 10.5)); ops.push(T(M + lx, M + 7, a, 8, 'CB')); let z = 6.5; while (z > 4.5 && tw(clean(b), 'C', z) > W - 2 * M - lx - tw(clean(a), 'CB', 8) - 14) z -= .1; ops.push(T(W - M, M + 7, b, z, 'C', '#000000', 'r')); }
/* The day at a glance, for setting up the room. Only drawn when a panel is free */
function dayMap(d, z) {
  const bs = [], lh = z * 1.22, row = (c, i) => { const g = id => (c.secs.find(q => q.g === 'plan')?.rows.find(r => r.id === id)?.l || []).join(' · '), p = id => clean(g(id)).replace(/ => /g, ' '), it = [['Technique', c.tech], ['Access', p('v')], ['Airway', p('a')], ['Monitors', p('m')]].filter(r => r[1]), hd = rwrap([[(c.start || 'Case ' + c.n) + '  ' + c.proc, 1]], PW - 4, z * 1.05), ls = it.flatMap(([l, t]) => rwrap([[l + ':', 1], [t, 0]], PW - 8, z)), h = hd.length * lh * 1.05 + ls.length * lh + 6; return { h, d: (x, y) => [...(i ? [L(x, y, x + PW, y, LINE, .4)] : []), ...hd.flatMap((q, k) => rdraw(q, x + 2, y + 2 + z * 1.05 + lh * 1.05 * k, z * 1.05)), ...ls.flatMap((q, k) => rdraw(q, x + 6, y + 2 + lh * 1.05 * hd.length + z + lh * k, z))] }; };
  bs.push({ h: z * 1.14 + 5, d: (x, y) => [R(x, y, PW, z * 1.14 + 3, DARK), T(x + 3, y + z, 'DAY OVERVIEW', z * .95, 'CB', '#ffffff')] }, ...d.cases.map(row)); return bs;
}
function daySheet(d, { mine, room }) {
  const n = d.cases.length, per = 3, pages = [], sizes = []; let front = false; const f0 = dayFit(d.cases, mine, room), f1 = WEB && dayFit(d.cases, mine, room, 1), Q = f1 && f1.mode === 'split' && (f1.s >= 7.95 || f1.s >= f0.s - .15) && f1.one >= f0.one, fit = Q ? f1 : f0, { s, mode, one } = fit;
  for (let i = 0; i < n; i += per) {
    const cs = d.cases.slice(i, i + per), ops = []; let qr = WEB && mode !== 'C' && (Q || cs.length < 3); sizes.push(s);
    cs.forEach((c, j) => { const cutq = qr && j === 2 ? QB : 0, p = mode === 'C' ? panel(c, s, mine, room, 'C', 0) : pickUp0(c, s, mine, room, one, fit.free + cutq); if (mode === 'C') flow(p.top, PX(j), ops); else { half(p.top, PX(j), halves[0], ops); half(p.bot, PX(j), [halves[1][0], halves[1][1] - cutq], ops, 1); } });
    // free panels: the day map, then a trimmed drug reference if it fits (saves the second page), then ruled notes
    let slots = []; for (let j = cs.length; j < 3; j++) for (const [a, b] of halves) slots.push([PX(j), a, b]);
    if (slots.length) {
      const last = i + per >= n, fr = mine && d.trim && last ? refWith(d, d.peds) : [], mz = Math.min(8.4, Math.max(7.6, s)), map = d.today && last && !room && d.cases.some(c => c.proc !== 'Procedure') ? dayMap(d, mz) : [];
      let mh = map.reduce((a, q) => a + q.h, 0), ends, fz = 0;
      const tryRef = sl => { if (!fr.length) return 0; let q = 9; while (q >= 7.5 && !place(refBlocks(fr, q, PW), sl, q * .7).ok) q -= .1; return q >= 7.5 ? q : 0; };
      const cut = sl => { if (!map.length || mh > HALF * 2) return sl; let left = mh + 6; return sl.map(([x, a, b], k) => { if (k > 1 || left <= 0) return [x, a, b]; const u = Math.min(left, b - a); left -= u; return [x, a + u, b]; }); };
      { const sh = slots.map((q, k) => k === slots.length - 1 ? [q[0], q[1], q[2] - QB] : q); if (qr && (!tryRef(slots) || tryRef(sh))) slots = sh; else qr = false; }
      const useMap = map.length && mh <= HALF && !(fr.length && !tryRef(cut(slots)) && tryRef(slots));
      if (useMap) { let y = Y0; const x = slots[0][0]; for (const q of map) { ops.push(...q.d(x, y)); y += q.h; } slots = cut(slots); }
      ends = slots.map(q => q[1]); fz = tryRef(slots); if (fz) { ends = place(refBlocks(fr, fz, PW), slots, fz * .7, ops).ends; front = true; }
      slots.forEach(([x, a, b], k) => { const used = ends[k] > a, start = a === Y0; let y = ends[k]; if (b - y < 34) return; if (!used && (start || (useMap && k === 0) || (useMap && k === 1 && slots[0][2] - slots[0][1] < 34))) { ops.push(R(x, y + (start ? 0 : 4), PW, 12, GREY), T(x + 3, y + (start ? 0 : 4) + 9, 'NOTES', 8, 'CB')); y += start ? 12 : 16; } for (y += 18; y <= b - .5; y += 18) ops.push(L(x, y, x + PW, y, '#bbbbbb', .4)); });
    }
    topline(`${d.date ? d.date + ' · ' : ''}${d.crew}${d.crew ? ' · ' : ''}${n > 1 ? cs.length > 1 ? `cases ${cs[0].n}–${cs[cs.length - 1].n} of ${n}` : `case ${cs[0].n} of ${n}` : 'case 1 of 1'}`, mine && d.goal ? 'Learning goal: ' + d.goal : '', ops, WEB && !qr);
    if (qr) ops.push(...webStrip(PX(2) + PW, H - M)); ops.push(foot('Preparation aid for clinician use. Verify every dose. Not an order or part of the medical record.', qr));
    folds(ops); pages.push({ w: W, h: H, ops });
  }
  if (mine && !front && (d.ref.length || d.peds.length)) { const r = refPage(d, d.peds); pages.push(r); sizes.ref = r.size; }
  return { pages, sizes, front, fit };
}
/* A reference line may hold "dose | mechanism @ onset · duration" (printed at the right) or, with two or more bars, a table row */
const MECH = '#4a4a4f';
function refParse(l) { const c = l.trim().split(/\s*\|\s*/), tab = c.length > 2, [m = '', k = ''] = tab ? [] : (c[1] || '').split(/\s*@\s*/); return { sub: /^ /.test(l), c, tab, a: c[0], m: m.trim(), k: k.trim() }; }
function refBody(ls, fs, w) {
  const out = [], P = ls.map(refParse), ms = fs * .88, wd = t => tw(clean(t), 'C', ms), ind = fs * 1.2, two = w >= 225 ? Math.max(0, ...P.map(p => p.k ? wd(p.k) : 0)) : 0, put = (row, t, x = w, z = ms) => row.t.push([x, t, z, 'C', 'r', MECH]);
  const left = row => { const x = row.t[0]; return x && x[4] === 'l' ? x[0] + tw(clean(x[1]), 'C', fs) : 0; };
  P.forEach((p, i) => {
    if (p.tab) { const c = p.c, w0 = w * .29, cw = (w - w0) / (c.length - 1), hd = !/\d/.test(c.slice(1).join('')), f = hd ? 'CB' : 'C'; let q = hd ? fs * .84 : fs; while (q > 3 && (c.slice(1).some(t => tw(clean(t), f, q) > cw - 2) || tw(clean(c[0]), f, q) > w0 - 1)) q -= .1; out.push({ rule: hd, t: [[0, hd && /^partition$/i.test(c[0]) ? '' : c[0], q, f, 'l'], ...c.slice(1).map((t, n) => [w0 + cw * (n + .5), t, q, f, 'c'])] }); return; }
    const one = wrap(p.a, w - (p.sub ? ind : 0), 'C', fs), rows = (one.length > 1 ? wrap(p.a, w - ind, 'C', fs) : one).map((q, n) => ({ t: [[p.sub || n ? ind : 0, q, fs, 'C', 'l']] }));
    out.push(...rows); if (!p.m && !p.k) return;
    const last = rows[rows.length - 1], room = w - left(last) - 5;
    // wide sheet: mechanism and times in two columns
    if (two) { const x = w - two - 9; if (p.k && wd(p.k) <= room) put(last, p.k); else if (p.k) { const r = { t: [] }; put(r, p.k); out.push(r); } if (p.m && left(last) + 5 + wd(p.m) <= x) put(last, p.m, x); else if (p.m) { const r = { t: [] }; put(r, p.m, x); out.push(r); } return; }
    // narrow sheet: together if they fit, otherwise the times go beside the indented line below, or on their own line
    const all = [p.m, p.k].filter(Boolean).join('  ·  '); if (wd(all) <= room) return put(last, all);
    let rest = [p.m, p.k].filter(Boolean); const z = [ms, fs * .82, fs * .77].find(q => tw(clean(rest[0]), 'C', q) <= room); if (z) { put(last, rest.shift(), w, z); }
    if (rest.length) last.over = rest;
  });
  // place what is left over
  const fin = []; out.forEach((row, i) => { fin.push(row); const over = row.over; if (!over) return; delete row.over; const n = out[i + 1], t = over.join('  ·  '); if (n && n.t.length === 1 && n.t[0][0] > 0 && n.t[0][4] === 'l' && !n.over && left(n) + 5 + wd(t) <= w) put(n, t); else { const r = { t: [] }; put(r, t); fin.push(r); } });
  return fin;
}
/* Small column labels in the title bar, so every number on a line says what it is */
function refLabels(t, ls, fs, w) {
  const P = ls.map(refParse).filter(p => !p.tab), m = P.some(p => p.m), k = P.some(p => p.k); if (!m && !k || /^(REF|EMERGENCIES|INHALED)/.test(t)) return null; const z = fs * .74, wd = q => tw(clean(q), 'C', z);
  const a = /^INFUS|INFUSIONS$/.test(t) ? 'rate' : /^LOCAL/.test(t) ? 'max dose' : 'dose', kt = !k ? '' : /^ANTIB/.test(t) ? '' : 'onset · duration', two = w >= 225 && k ? Math.max(0, ...P.map(p => p.k ? tw(clean(p.k), 'C', fs * .88) : 0)) : 0;
  return { z, a, wa: wd(a), ...(two ? { r: [...(kt ? [[w, kt, wd(kt)]] : []), ...(m ? [[Math.min(w - two - 9, w - wd(kt) - 7), 'mechanism', wd('mechanism')]] : [])] } : (q => ({ r: [[w, q, wd(q)]] }))([m && 'mechanism', kt].filter(Boolean).join(' · '))) };
}
function refBlocks(ref, fs, pw, band) {
  return ref.map(([t, ls]) => {
    const hl = wrap(t, pw - 6, 'CB', fs * .95), lb = refLabels(t, ls, fs, pw - 5), tx = tw(clean(hl[hl.length - 1]), 'CB', fs * .95) + 5, lo = lb ? Math.min(...lb.r.map(q => q[0] - q[2])) : 0, same = lb && tx + lb.wa + 6 <= lo, hh = hl.length * fs * 1.15 + 3 + (lb && !same ? fs * .95 : 0), body = refBody(ls, fs, pw - 5), LC = band ? INK : '#ffffff';
    return { h: hh + body.length * (fs * 1.22) + 2, d: (x, y) => [R(x, y, pw, hh, band ? BAND : DARK), ...hl.map((q, i) => T(x + 3, y + fs * (1 + 1.15 * i), q, fs * .95, 'CB', band ? INK : '#ffffff')), ...(lb ? (ly => [...(lb.a ? [T(x + 3 + (same ? tx : 0), ly, lb.a, lb.z, 'C', LC)] : []), ...lb.r.map(([rx, q]) => T(x + 3 + rx, ly, q, lb.z, 'C', LC, 'r'))])(y + fs * (1 + 1.15 * (hl.length - 1)) + (same ? 0 : fs * .93)) : []), ...body.flatMap((b, i) => { const by = y + hh + fs * (1.02 + 1.22 * i); return [...b.t.map(([dx, q, z, k, al, col]) => T(x + 3 + dx, by, q, z, k, col || '#000000', al)), ...(b.rule ? [L(x + 3, by + fs * .24, x + pw - 2, by + fs * .24, '#8a8a90', .4)] : [])]; })] };
  });
}
function place(bs, slots, gapH, ops) { let i = 0; const ends = slots.map(s => s[1]); slots.forEach(([x, a, b], k) => { let y = a; while (i < bs.length && y + bs[i].h <= b + .01) { if (ops) ops.push(...bs[i].d(x, y)); y += bs[i].h + gapH; i++; } ends[k] = y; }); return { ok: i >= bs.length, ends }; }
const refWith = (d, peds) => [...peds, ...d.ref];
function refPage(d, peds) {
  const pw = PW, slots = [0, 1, 2].flatMap(i => halves.map(([a, b]) => [M + i * (pw + G), a, b])), ref = refWith(d, peds); let fs = 9; while (fs > 3 && !place(refBlocks(ref, fs, pw), slots, fs * .7).ok) fs -= .1;
  const ops = []; topline(d.ref.length ? 'QUICK REFERENCE · ADULT' + (peds.length ? ' + PEDIATRIC' : '') : 'PEDIATRIC EMERGENCY DOSES', d.rn?.[0] || 'Typical adult values; verify doses and concentrations', ops);
  const sq = slots.map((q, k) => k === 5 ? [q[0], q[1], q[2] - QB] : q); let qr = false; if (WEB) for (let z = fs; z > fs - .45 && !qr; z -= .05) if (place(refBlocks(ref, z, pw), sq, z * .7).ok) { fs = z; qr = true; } place(refBlocks(ref, fs, pw), slots, fs * .7, ops); if (qr) ops.push(...webStrip(PX(2) + PW, H - M)); else if (WEB) ops.push(...siteLine(W / 2, 604, 5.4)); if (d.rn && (qr || !WEB)) ops.push(foot(d.rn[1], qr)); folds(ops); return { w: W, h: H, ops, size: fs };
}

/* ---------- Case Plan sheet: portrait, one page per case ---------- */
const LX0 = 22, LX1 = 295, RX0 = 305, RX1 = 590, HB = 12, GP = 4, PH = 792;
const HDR = [[64, [[23, 336, 'PROCEDURE', 'proc'], [341, 393, 'OR #', 'room'], [398, 506, null, 'surg'], [511, 586, null, 'start']]],
  [82, [[23, 63, null, 'age'], [68, 103, null, 'sex'], [108, 218, 'WT/HT', 'wtht'], [222, 257, 'BMI', 'bmi'], [261, 333, null, 'asa'], [337, 393, null, 'npo'], [397, 489, null, 'block'], [494, 586, null, 'pos']]],
  [100, [[23, 75, 'HR'], [80, 149, 'BP'], [154, 205, 'SPO2'], [210, 257, 'RR'], [262, 313, 'TEMP'], [318, 404, null, 'hgb'], [409, 484, null, 'cr'], [489, 586, 'ABL']]]];
function frame(x0, x1, y0, y1, title, hint) {
  let z = 5.8; const tz = Math.min(8, 8 * (x1 - x0 - 10) / tw(clean(title), 'CB', 8)); const roomFor = x1 - x0 - 14 - tw(clean(title), 'CB', tz); while (z > 4 && tw(clean(hint), 'C', z) > roomFor) z -= .1;
  return [R(x0, y0, x1 - x0, HB, BAND), R(x0, y0, x1 - x0, y1 - y0, null, MID), T(x0 + 4, y0 + 9, title, tz, 'CB', INK), ...(hint && tw(clean(hint), 'C', z) <= roomFor ? [T(x1 - 4, y0 + 8.6, hint, z, 'C', HINT, 'r')] : [])];
}
const ld = z => z * 1.143, itemLines = (it, w, z) => it.flatMap(t => wrap(t, w - 14, 'C', z).map((q, i) => (i ? '   ' : '• ') + q));
function casePage(c, d, z, showRoom) {
  const ops = []; let ok = true, air = 99; const itemL = (it, w, z) => c.tick ? it : itemLines(it, w, z), put = (q, x, y, z) => Array.isArray(q) ? tdraw(q, x, y, z) : [T(x, y, q, z)];
  const sides = { L: [], R: [], B: [] }; c.boxes.forEach(b => b.side && sides[b.side]?.push(b));
  const comL = itemLines(c.big, RX1 - LX0, z), comH = HB + Math.max(19, comL.length * ld(z) + 4), COM = [106, 106 + comH], TP = (c.noBig ? 102 : COM[1]) + 15;
  const bot = []; let yb = 786.5 - (d.strip || 0); if (d.strip === QB) ops.push(...webStrip(RX1, 786.5)); else if (d.strip) ops.push(...siteLine(306, 785.5, 5.8));
  for (const b of [...sides.B].reverse()) { const half = Math.ceil(b.l.length / 2), w = (RX1 - LX0) / 2, a = itemL(b.l.slice(0, half), w, z), e = itemL(b.l.slice(half), w, z), h = HB + Math.max(41, Math.max(a.length, e.length) * ld(z) + 5); bot.push([b, yb - h, yb, a, e]); yb -= h + GP; }
  const rz = 6.3, rl = 7, rcol = i => { const x0 = i ? (LX0 + RX1) / 2 + 4 : LX0 + 4, x1 = i ? RX1 - 4 : (LX0 + RX1) / 2 - 4, half = Math.ceil(d.room.length / 2); return [x0, x1, i ? d.room.slice(half) : d.room.slice(0, half)]; };
  if (showRoom && d.room.length) {
    const cols = [0, 1].map(i => { const [x0, x1, it] = rcol(i); let y = HB + rz + 1.5; const out = []; for (const [lab, det] of it) { const tx = x0 + 8.2, w = x1 - tx, lw = tw(clean(lab + '  '), 'CB', rz), words = clean(det).split(' '); let f1 = ''; while (words.length && tw(f1 + ' ' + words[0], 'C', rz) <= w - lw) f1 = (f1 + ' ' + words.shift()).trim(); const rest = words.length ? wrap(words.join(' '), w, 'C', rz) : []; out.push([x0, tx, y, lab, lw, f1, rest]); y += rl * (rest.length + 1) + .6; } return [out, y - rl + 2]; });
    const h = Math.max(cols[0][1], cols[1][1]), y0 = yb - h; ops.push(...frame(LX0, RX1, y0, yb, 'ROOM SETUP · MSMAIDS', 'complete before patient arrival'));
    for (const [out] of cols) for (const [x, tx, y, lab, lw, f1, rest] of out) ops.push(R(x, y0 + y - 4.6, 5.2, 5.2, null, INK, .6), T(tx, y0 + y, lab, rz, 'CB'), T(tx + lw, y0 + y, f1, rz), ...rest.map((q, i) => T(tx, y0 + y + rl * (i + 1), q, rz)));
    yb = y0 - GP;
  }
  // with one side switched off, the other takes the full width
  if (!sides.L.length !== !sides.R.length) sides.wide = 1;
  for (const [col, x0, x1] of [[sides.L, LX0, sides.wide ? RX1 : LX1], [sides.R, sides.wide ? LX0 : RX0, RX1]]) {
    if (!col.length) continue;
    const ls = col.map(b => itemL(b.l, x1 - x0, z)), need = ls.map(l => l.length * ld(z) + 3.2), spare = (yb - TP - col.length * HB - (col.length - 1) * GP - need.reduce((a, b) => a + b, 0)) / col.length; if (spare < 0) ok = false; air = Math.min(air, spare);
    let y = TP; col.forEach((b, i) => { const h = HB + need[i] + Math.max(spare, 0); ops.push(...frame(x0, x1, y, y + h, b.title, b.hint), ...ls[i].flatMap((q, j) => put(q, x0 + 4, y + HB + z + 1.2 + ld(z) * j, z))); y += h + GP; });
  }
  ops.push(T(22, 34, 'CASE PLAN', 15, 'CB', INK), T(122, 34, 'Case #', 12, 'CB', INK), T(204, 34, 'of', 12, 'CB', INK), R(168, 19, 30, 20, null, MID, .8), R(220, 19, 30, 20, null, MID, .8), T(183, 33.5, String(c.n), 11, 'C', '#000000', 'c'), T(235, 33.5, String(d.cases.length), 11, 'C', '#000000', 'c'),
    T(404, 30, 'DATE', 6.3, 'C', MID), L(424, 32, 470, 32, MID, .5), T(428, 29.5, d.date, z), T(476, 25.5, 'Preparation aid for clinician use. Verify doses.', 5, 'C', MID), T(476, 31.5, 'Not an order or medical record. De-identified.', 5, 'C', MID), L(22, 46, 590, 46, INK, 1.2));
  for (const [y, cells] of HDR) for (const [x0, x1, lab, k] of cells) {
    const t = lab || (c.hl[k] || k).toUpperCase(), lw = tw(clean(t), 'C', 6.3), room = x1 - x0 - lw - 4; let val = clean(c.h[k] || ''), q = z; while (q > 4.6 && tw(val, 'C', q) > room) q -= .1; while (val.length > 2 && tw(val, 'C', q) > room) val = val.replace(/.…?$/, '…');
    ops.push(T(x0, y, t, 6.3, 'C', MID), L(x0 + lw + 2, y + 2, x1, y + 2, MID, .5), ...(val ? [T(x0 + lw + 4, y - 1.6 + (z - q) * .2, val, q)] : []));
  }
  if (!c.noBig) ops.push(...frame(LX0, RX1, COM[0], COM[1], 'PATIENT SUMMARY', 'age, sex, procedure, pertinent history'), ...comL.map((q, i) => T(LX0 + 4, COM[0] + HB + z + 1.2 + ld(z) * i, q, z)));
  if (sides.L.length) ops.push(T(22, TP - 4, 'PRE-OP ASSESSMENT', 8.5, 'CB', INK)); if (sides.R.length) ops.push(T(sides.wide ? 22 : 305, TP - 4, 'ANESTHETIC PLAN' + (d.planTag ? ` (${d.planTag})` : ''), 8.5, 'CB', INK), ...(c.tech ? [T(590, TP - 4, c.tech, 8.5, 'CB', INK, 'r')] : []));
  for (const [b, y0, y1, a, e] of bot) { ops.push(...frame(LX0, RX1, y0, y1, b.title, b.hint)); [a, e].forEach((ls, i) => ls.forEach((q, j) => ops.push(...put(q, LX0 + 4 + i * (RX1 - LX0) / 2, y0 + HB + z + 1.2 + ld(z) * j, z)))); }
  return { page: { w: 612, h: PH, ops }, ok, air };
}
function caseRef(d, peds) {
  const m = 22, g = 8, w = (612 - 2 * m - 2 * g) / 3, ref = refWith(d, peds), slots = low => [0, 1, 2].map(i => [m + i * (w + g), m + 20, low]); let fs = 9, r; const low = 792 - m - 60;
  while (fs > 3 && !(r = place(refBlocks(ref, fs, w, 1), slots(low), 7)).ok) fs -= .1;
  const ops = [T(m, m + 10, d.ref.length ? 'QUICK REFERENCE · ADULT' : 'PEDIATRIC EMERGENCY DOSES', 13, 'CB', INK), T(612 - m, m + 8, d.rn?.[0] || 'Typical adult values; verify doses and concentrations', 7, 'C', MID, 'r')], y = Math.max(...r.ends) + 4;
  place(refBlocks(ref, fs, w, 1), slots(low), 7, ops); const nw = 612 - 2 * m - (WEB ? QRW + 7 : 0); if (WEB) ops.push(...qrOps(612 - m - QRW, 792 - m - QRW), T(612 - m, 792 - m + 9, 'My Anesthesia Plan  ·  ' + SITE, 6, 'C', INK, 'r'), ...logoOps(612 - m - tw('My Anesthesia Plan  ·  ' + SITE, 'C', 6) - 5 - LOGOW(9), 792 - m + 2.4, 9)); if (d.rn) ops.push(T(m, 792 - m + 9, d.rn[1], 4.7, 'C', '#555555')); ops.push(R(m, y, nw, 12, BAND), R(m, y, nw, 792 - m - y, null, MID, .6), T(m + 3, y + 9, 'NOTES · PREFERENCES', 7.5, 'CB', INK));
  return { w: 612, h: 792, ops, size: fs };
}
function caseSheets(d, { mine }) {
  const size = st => { let z = 8.8; while (z > 3 && !d.cases.every(c => casePage(c, { ...d, strip: st }, z, mine).ok)) z -= .05; return z; }; let z = size(0), st = 0;
  if (WEB) { const a = size(QB), b = size(8); if (a >= 8.2 || a >= b - .15) { z = a; st = QB; } else { z = b; st = 8; } } d = { ...d, strip: st };
  const pages = [], sizes = d.cases.map(() => z);
  d.cases.forEach(c => { pages.push(casePage(c, d, z, mine).page); const rf = c.ref || d.ref; if (mine && (rf.length || c.peds.length)) pages.push(caseRef({ ref: rf, rn: d.rn }, c.peds)); });
  return { pages, sizes };
}

/* ---------- Blank sheets to fill in by hand ----------
   q: { heads, writein, allergy, info[], pat[], plan[], lists[], day[], tag }, rows are { label, l: [text] }; boxes = tick-box style */
const RULE = '#a9a9ae';
/* Options in order, with short ones used to fill the end of a line */
function ticks(items, w, z, cap = 99) { const out = [], g = z * .95, sq = z * .78; for (const t of items) { const n = sq + 2.2 + tw(clean(t), 'C', z); if (n > w) continue; let l = out.find(l => l.x + n <= w); if (!l) { if (out.length >= cap) continue; l = []; l.x = 0; out.push(l); } l.push([l.x, t]); l.x += n + g; } return out; }
const tdraw = (l, x, y, z) => l.flatMap(([dx, t]) => [R(x + dx, y - z * .74, z * .78, z * .78, null, INK, .55), T(x + dx + z * .78 + 2.2, y, t, z)]);
function blankHalf(secs, x, a, b, o) {
  // each row: printed text first, then an open line to write on
  const { z, cap, boxes } = o, lh = z * 1.3, kz = Math.max(z, 7.2), kw = secs.some(s => s.rows?.some(r => r.sub)) ? 44 : 33, units = [];
  for (const s of secs) {
    if (s.draw) { units.push({ h: s.h, d: s.draw }); continue; }
    if (s.head) units.push({ h: 11.6, d: (X0, y) => [R(X0, y + .8, PW, 10.4, s.dark ? DARK : GREY), T(X0 + 3, y + 8.6, s.head, 7.6, 'CB', s.dark ? '#ffffff' : '#000000'), ...(s.tag && tw(clean(s.head + s.tag), 'CB', 7.6) < PW - 20 ? [T(X0 + PW - 4, y + 8.6, s.tag, 7.6, 'CB', '#ffffff', 'r')] : [])] });
    s.rows.forEach((r, i) => {
      const tx = r.label ? kw : r.mark ? 10 : 1, w = PW - tx - 2, kl = r.label ? wrap(r.label, kw - 3, 'CB', kz) : [], ls = boxes && !r.plain ? ticks(r.l, w, z, cap) : r.l.flatMap(t => wrap(t, w, 'C', z)).slice(0, cap + 1), open = r.lines ?? 1;
      units.push({ h: Math.max(ls.length * lh + (ls.length ? 2 : 0) + open * o.min, kl.length * kz * 1.1 + 2.5), g: open || .35, r: 1, d: (X0, y, h) => {
        const ops = [], top = y + ls.length * lh + (ls.length ? 1.5 : 0), n = Math.max(open, Math.floor((y + h - top) / 15.5));
        kl.forEach((t, k) => ops.push(T(X0 + 1, y + 2 + kz * (.98 + 1.1 * k), t, kz, 'CB'))); if (r.sub && kl.length === 1) ops.push(T(X0 + 3 + tw(clean(kl[0]), 'CB', kz), y + 2 + kz * .98, r.sub, 5.6, 'C', '#5a5a60')); if (r.hint && !ls.length) { let q = 5.6; while (q > 4.6 && tw(clean(r.hint), 'C', q) > w) q -= .1; if (tw(clean(r.hint), 'C', q) <= w) ops.push(T(X0 + PW - 1, y + 6.4, r.hint, q, 'C', '#77777d', 'r')); }
        ls.forEach((q, k) => ops.push(...(boxes && !r.plain ? tdraw(q, X0 + tx, y + 1.5 + z + lh * k, z) : [T(X0 + tx, y + 1.5 + z + lh * k, q, z)])));
        if (r.mark) ops.push(R(X0 + 1.5, y + h - 8.6, 5.8, 5.8, null, INK, .55));
        for (let k = 1; k < n; k++) ops.push(L(X0 + tx, top + (y + h - top) * k / n, X0 + PW, top + (y + h - top) * k / n, RULE, .35, [1, 2]));
        ops.push(L(X0, y + h, X0 + PW, y + h, LINE, .45)); return ops; } });
    });
  }
  const need = units.reduce((n, u) => n + u.h, 0), spare = b - a - need, G0 = units.reduce((n, u) => n + (u.r ? u.g : 0), 0) || 1;
  return { ok: spare >= -.01, draw: ops => { let y = a; for (const u of units) { const h = u.h + (u.r ? spare * u.g / G0 : 0); ops.push(...u.d(x, y, h)); y += h; } } };
}
function blankDay(q, { boxes, ref = [], cases = 3 }) {
  const lab = (x, y, t, x1, z = 6.6) => { const w = tw(clean(t), 'C', z); return [T(x, y, t, z, 'C', '#444444'), L(x + w + 2, y + 1.6, x1, y + 1.6, '#444444', .5)]; };
  const head = i => ({ h: 46, draw: (x, y) => [R(x, y, PW, 45, null, DARK, .8), R(x, y, 17, 45, DARK), T(x + 8.5, y + 27.5, String(i + 1), 14, 'CB', '#ffffff', 'c'), ...lab(x + 21, y + 11, 'Procedure', x + PW - 4), ...lab(x + 21, y + 25, 'Start', x + 72), T(x + 78, y + 25, 'Side:', 6.6, 'C', '#444444'), ...['L', 'R', 'Bilat'].flatMap((t, k) => [R(x + 97 + k * 22, y + 19.6, 5.6, 5.6, null, INK, .55), T(x + 105 + k * 22, y + 25, t, 6.8)]), ...lab(x + 174, y + 25, q.info[3] || 'Surgeon', x + PW - 4), ...lab(x + 21, y + 39.5, q.info[0], x + 82), ...lab(x + 86, y + 39.5, q.info[1], x + 168), ...lab(x + 172, y + 39.5, q.info[2], x + PW - 4)] });
  const strip = (cells, dark) => ({ h: 15, draw: (x, y) => { if (dark) { const l = cells[0].toUpperCase(), w = tw(clean(l), 'CB', 7.2) + 8; return [R(x, y + 1.6, w, 12, DARK), R(x, y + 1.6, PW, 12, null, DARK, 1), T(x + 4, y + 10.3, l, 7.2, 'CB', '#ffffff'), ...(q.nkda ? [R(x + w + 5, y + 4.8, 5.6, 5.6, null, INK, .55), T(x + w + 13, y + 10.3, 'NKDA', 7)] : [])]; } const cw = PW / cells.length; return cells.flatMap((t, i) => lab(x + 1 + cw * i, y + 10.5, t, x + cw * (i + 1) - 3, Math.min(6.8, cw / 6))); } });
  const top = i => [head(i), ...(q.allergy ? [strip([q.allergy], 1)] : []), ...(q.writein.length ? [strip(q.writein)] : []), ...(q.big ? [{ head: q.big, rows: [{ l: [], lines: 2 }] }] : []), ...(q.pat.length ? [{ head: q.heads.patient, dark: 1, rows: q.pat }] : [])], bot = [...(q.plan.length ? [{ head: q.heads.plan, dark: 1, tag: q.tag, rows: q.plan }] : [])];
  const list = (s, n) => ({ head: s.head, dark: s.id === 'ask', rows: [...(s.l.length ? [{ l: s.l, plain: !boxes, lines: 0 }] : []), ...Array.from({ length: n }, () => ({ l: [], mark: s.mark === '☐', lines: 1 }))] });
  // the two halves choose their own spacing; every section prints
  const T1 = q.lists.filter(s => s.id === 'recheck'), rest = q.lists.filter(s => s.id !== 'recheck'), A = up => nl => [...top(0), ...(up ? T1 : []).map(s => list(s, nl))], B = up => nl => [...bot, ...(up ? [] : T1).map(s => list(s, nl)), ...rest.map(s => list(s, nl))];
  const try1 = (mk, H0) => { for (const min of boxes ? [12, 11, 10, 9] : [15, 14, 13, 12, 11, 10]) for (const cap of boxes ? [3, 2, 1] : [6, 4, 3]) for (const z of boxes ? [7, 6.7, 6.4] : [7.6, 7.2, 6.8, 6.4]) for (const nl of min > 10 ? [2, 1] : [1]) { const o = { z, cap, boxes, min }; if (blankHalf(mk(nl), 0, ...H0, o).ok) return { o, nl }; } for (let z = 6.4; z > 3; z -= .3) { const o = { z, cap: 1, boxes, min: z * 1.2 }; if (blankHalf(mk(1), 0, ...H0, o).ok) return { o, nl: 1 }; } return { o: { z: 4, cap: 1, boxes, min: 4 }, nl: 1 }; };
  const a1 = try1(A(1), halves[0]), a0 = try1(A(0), halves[0]), b1 = try1(B(1), halves[1]), b0 = try1(B(0), halves[1]), score = (a, b) => Math.min(a.o.min, b.o.min) * 10 + (boxes ? a.o.cap + b.o.cap : a.nl + b.nl), up = score(a1, b1) >= score(a0, b0) ? 1 : 0, ta = up ? a1 : a0, tb = up ? b1 : b0;
  const ops = [], w4 = (W - 2 * M) / Math.max(1, q.day.length + 1);
  ['Date', ...q.day].forEach((t, i) => ops.push(...lab(M + w4 * i, M + 7, t, M + w4 * (i + 1) - 8, 7.4)));
  const cutq = WEB ? QB : 0, low = [halves[1][0], halves[1][1] - cutq], tc = cutq ? try1(B(up), low) : tb; if (cutq) ops.push(...webStrip(PX(2) + PW, H - M));
  ops.push(foot('Preparation aid for clinician use. Verify every dose. Not an order or part of the medical record. No patient names or identifiers.', 1));
  for (let j = 0; j < 3; j++) { if (j < cases) { const tj = [...top(j), ...(up ? T1 : []).map(s => list(s, ta.nl))]; blankHalf(tj, PX(j), ...halves[0], ta.o).draw(ops); { const t = j === 2 ? tc : tb; blankHalf(B(up)(t.nl), PX(j), ...(j === 2 ? low : halves[1]), t.o).draw(ops); } } else for (const [a, b0] of halves) { const b = j === 2 && b0 === halves[1][1] ? b0 - cutq : b0; ops.push(R(PX(j), a, PW, 12, GREY), T(PX(j) + 3, a + 9, 'NOTES', 8, 'CB')); for (let y = a + 30; y <= b - .5; y += 18) ops.push(L(PX(j), y, PX(j) + PW, y, '#bbbbbb', .4)); } }
  folds(ops); const pages = [{ w: W, h: H, ops }], sizes = [Math.min(ta.o.z, tb.o.z)]; sizes.min = Math.min(ta.o.min, tb.o.min); sizes.up = up; if (ref.length) pages.push(refPage({ ref }, [])); return { pages, sizes };
}
/* Blank Case Plan, laid out for a normal pen: name and prompts on top, open lines below, a labeled notes area */
function blankCase(q, { boxes, ref = [] }) {
  const m = 28, W0 = 612 - 2 * m, G0 = 16, cw = (W0 - G0) / 2, X = [m, m + cw + G0], ops = [], S1 = '#55555b', lines2 = (x, y, w, n, p) => { for (let k = 1; k <= n; k++) ops.push(L(x, y + p * k, x + w, y + p * k, k === n ? '#8a8a90' : '#c4c4c9', k === n ? .55 : .5)); };
  const lab = (x, y, t, x1) => ops.push(T(x, y, t, 8, 'C', S1), L(x + tw(clean(t), 'C', 8) + 3, y + 2, x1, y + 2, '#77777d', .55));
  const row = (y, l) => { const n = l.reduce((a, c) => a + c[1], 0); let x = m; for (const [t, f] of l) { const w = W0 * f / n; lab(x, y, t, x + w - 8); x += w; } };
  const bar = (x, y, w, t, hint, dark) => { ops.push(R(x, y, w, 15, dark ? DARK : BAND), T(x + 5, y + 10.8, t, 9, 'CB', dark ? '#ffffff' : INK)); const x1 = x + 5 + tw(clean(t), 'CB', 9) + 7; let z = 7; while (z > 5.6 && tw(clean(hint), 'C', z) > x + w - 5 - x1) z -= .1; if (hint && tw(clean(hint), 'C', z) <= x + w - 5 - x1) ops.push(T(x + w - 5, y + 10.6, hint, z, 'C', dark ? '#e6e6ea' : S1, 'r')); };
  ops.push(T(m, 42, 'CASE PLAN', 18, 'CB', INK)); lab(m + 150, 42, 'Case', m + 205); lab(m + 211, 42, 'of', m + 246); lab(612 - m - 130, 42, 'Date', 612 - m); ops.push(L(m, 50, 612 - m, 50, INK, 1.2));
  row(70, [['Procedure', 7], ['Side', 1.6], ['Start', 2.2]]); row(91, [['Age', 1.2], ['Sex', 1.2], ['Wt', 1.4], ['Ht', 1.4], ['BMI', 1.3], ['ASA', 1.2], ['METs', 1.4], ['NPO since', 2.2]]); row(112, [[q.info.surg, 3], [q.info.room, 1.6], [q.info.pos, 3], ['Block', 2.6]]);
  let y = 121; if (q.allergy) { const t = q.allergy.toUpperCase(), w = tw(clean(t), 'CB', 9) + 12; ops.push(R(m, y, w, 20, DARK), R(m, y, W0, 20, null, DARK, 1), T(m + 6, y + 13.4, t, 9, 'CB', '#ffffff'), ...(q.nkda ? [R(m + w + 7, y + 6.2, 7.6, 7.6, null, INK, .7), T(m + w + 18, y + 13.4, 'NKDA', 8.6)] : []), ...(q.hints ? [T(612 - m - 5, y + 13, q.alHint || '', 7, 'C', S1, 'r')] : [])); y += 20; }
  if (q.big) { ops.push(T(m, y + 13, q.big, 9, 'CB', INK)); lines2(m, y, W0, 2, 18.5); y += 37; } y += 8;
  const n = Math.max(q.pat.length, q.plan.length, 1), bottom = 792 - 24 - (WEB ? QRW + 6 : 8), rm = q.room.length ? 18 : 0, ends = q.ends.slice(0, 6), foot0 = Math.max(104, Math.min(132, 26 + 20 * ends.length)), y1 = bottom - foot0 - rm - 8, rh = (y1 - y - 15) / n, P0 = Math.max(1, Math.floor((rh - 9) / 15.6));
  [[q.heads.patient, q.hints ? 'small print: what not to miss' : '', q.pat, 1], [q.heads.plan, q.hints ? q.planHint : '', q.plan, 1]].forEach(([t, hint, l, dark], c) => { if (!l.length) return; const x = X[c]; bar(x, y, cw, t, hint, dark); const hh = (y1 - y - 15) / l.length;
    l.forEach((b, i) => { const a = y + 15 + hh * i, nx = x + 2, big = b.name && b.label.length < 3; ops.push(T(nx, a + 10, b.label, 9.4, 'CB', INK)); let x1 = nx + tw(clean(b.label), 'CB', 9.4) + 4; if (b.name) { ops.push(T(x1, a + 10, b.name, 8.2, 'CB', INK)); x1 += tw(clean(b.name), 'CB', 8.2) + 6; }
      if (q.hints && b.hint) { let z = 7; while (z > 5.7 && tw(clean(b.hint), 'C', z) > x + cw - x1 - 1) z -= .1; if (tw(clean(b.hint), 'C', z) <= x + cw - x1 - 1) ops.push(T(x1 + 1, a + 9.8, b.hint, z, 'C', '#66666c')); }
      const z = 8.2, ls = boxes ? ticks(b.l, cw - 4, z, 1) : b.l.flatMap(t => wrap(t, cw - 4, 'C', z)).slice(0, Math.max(1, Math.floor((hh - 14) / 10))), used = ls.length * 10.6; ls.forEach((t, k) => ops.push(...(boxes ? tdraw(t, nx, a + 20.6 + 10.6 * k, z) : [T(nx, a + 20.6 + 10.6 * k, t, z)])));
      const top = a + 11 + used, k = Math.max(1, Math.floor((a + hh - top) / 15)); for (let r = 1; r < k; r++) ops.push(L(x, top + (a + hh - top) * r / k, x + cw, top + (a + hh - top) * r / k, '#c4c4c9', .5)); ops.push(L(x, a + hh, x + cw, a + hh, '#8a8a90', .6)); }); });
  y = y1 + 8; if (rm) { ops.push(T(m, y + 9, 'Room', 8.6, 'CB', INK)); let x = m + 34; const z = Math.min(8.4, 8.4 * (W0 - 34) / q.room.reduce((a, t) => a + tw(clean(t), 'C', 8.4) + 24, 0)); for (const t of q.room) { ops.push(R(x, y + 9 - z * .78, z * .8, z * .8, null, INK, .6), T(x + z * .8 + 3, y + 9, t, z)); x += tw(clean(t), 'C', z) + z * .8 + 14; } y += rm; }
  const fh = bottom - y, lw = cw, each = fh / Math.max(1, ends.length); ends.forEach((e, i) => { const a = y + each * i; bar(m, a, lw, e.head, q.hints ? e.hint : ''); const l = e.l.flatMap(t => wrap(t, lw - 16, 'C', 8.2)).slice(0, 2), r = Math.max(1, Math.floor((each - 15) / 17)); for (let k = 0; k < r; k++) { const b = a + 15 + (each - 17) * (k + 1) / r; if (e.mark === '☐') ops.push(R(m + 2, b - 9.4, 7, 7, null, INK, .6)); if (l[k]) ops.push(T(m + 13, b - 3, l[k], 8.2)); ops.push(L(m, b, m + lw, b, '#a9a9af', .5)); } });
  { const x = ends.length ? X[1] : m, w = ends.length ? cw : W0; bar(x, y, w, 'NOTES', q.hints ? q.noteHint : ''); const r = Math.max(1, Math.floor((fh - 17) / 17.5)); for (let k = 1; k <= r; k++) ops.push(L(x, y + 15 + (fh - 17) * k / r, x + w, y + 15 + (fh - 17) * k / r, '#a9a9af', .5)); }
  ops.push(T(m, 792 - 24, 'Preparation aid for clinician use. Verify every dose. Not an order or part of the medical record. De-identified only.', 6, 'C', S1)); if (WEB) ops.push(...qrOps(612 - m - QRW, 792 - 18 - QRW), T(612 - m - QRW - 6, 792 - 24, SITE, 6, 'C', S1, 'r'), ...logoOps(612 - m - QRW - 6 - tw(SITE, 'C', 6) - 5 - LOGOW(10), 792 - 24 - 7.6, 10));
  const pages = [{ w: 612, h: 792, ops }], sizes = [8.2]; sizes.row = rh; if (ref.length) pages.push(caseRef({ ref }, [])); return { pages, sizes };
}

/* ---------- Three ways to draw the same page ---------- */
const X = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const n2 = v => Math.round(v * 100) / 100;
const svg = p => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}" class="pg" role="img" aria-label="Sheet preview"><rect width="${p.w}" height="${p.h}" fill="#fff"/>` + p.ops.map(o => o.k === 'r' ? `<rect x="${n2(o.x)}" y="${n2(o.y)}" width="${n2(o.w)}" height="${n2(o.h)}" fill="${o.fill || 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.lw}"` : ''}/>`
  : o.k === 'l' ? `<path d="M${n2(o.x1)} ${n2(o.y1)}L${n2(o.x2)} ${n2(o.y2)}" stroke="${o.c}" stroke-width="${o.lw}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`
  : o.k === 'p' ? `<path d="M${o.p.map(q => n2(q[0]) + ' ' + n2(q[1])).join('L')}${o.fill ? 'Z' : ''}" fill="${o.fill || 'none'}"${o.c ? ` stroke="${o.c}" stroke-width="${o.lw}" stroke-linejoin="round" stroke-linecap="${o.r ? 'round' : 'butt'}"` : ''}/>`
  : o.s ? `<text x="${n2(o.x)}" y="${n2(o.y)}" font-size="${n2(o.z)}" class="${o.f}" fill="${o.c}"${o.a !== 'l' ? ` text-anchor="${o.a === 'c' ? 'middle' : 'end'}"` : ''} xml:space="preserve">${X(o.s)}</text>` : '').join('') + '</svg>';
function pdf(pages, title) {
  const J = window.jspdf.jsPDF; let d;
  pages.forEach((p, i) => {
    const o = { unit: 'pt', format: [p.w, p.h], orientation: p.w > p.h ? 'l' : 'p', compress: true };
    if (!i) { d = new J(o); for (const f of ['C', 'CB']) { d.addFileToVFS(f + '.ttf', F[f].b64); d.addFont(f + '.ttf', f, 'normal'); } d.setProperties({ title }); } else d.addPage(o.format, o.orientation);
    for (const q of p.ops) {
      if (q.k === 'r') { if (q.fill) d.setFillColor(q.fill); if (q.stroke) { d.setDrawColor(q.stroke); d.setLineWidth(q.lw); } d.rect(q.x, q.y, q.w, q.h, q.fill && q.stroke ? 'FD' : q.fill ? 'F' : 'S'); }
      else if (q.k === 'l') { d.setDrawColor(q.c); d.setLineWidth(q.lw); d.setLineDashPattern(q.dash || [], 0); d.line(q.x1, q.y1, q.x2, q.y2); if (q.dash) d.setLineDashPattern([], 0); }
      else if (q.k === 'p') { if (q.fill) d.setFillColor(q.fill); if (q.c) { d.setDrawColor(q.c); d.setLineWidth(q.lw); d.setLineJoin('round'); d.setLineCap(q.r ? 'round' : 'butt'); } d.lines(q.p.slice(1).map((a, n) => [a[0] - q.p[n][0], a[1] - q.p[n][1]]), q.p[0][0], q.p[0][1], [1, 1], q.fill ? 'F' : 'S', !!q.fill); if (q.c) { d.setLineJoin('miter'); d.setLineCap('butt'); } }
      else if (q.s) { d.setFont(q.f, 'normal'); d.setFontSize(q.z); d.setTextColor(q.c); const w = q.a === 'l' ? 0 : tw(q.s, q.f, q.z); d.text(q.s, q.x - (q.a === 'c' ? w / 2 : w), q.y); }
    }
  });
  return d.output('blob');
}
function canvas(p, k = 3) {
  const cv = document.createElement('canvas'); cv.width = p.w * k; cv.height = p.h * k; const g = cv.getContext('2d'); g.scale(k, k); g.fillStyle = '#fff'; g.fillRect(0, 0, p.w, p.h);
  for (const q of p.ops) { if (q.k === 'r') { if (q.fill) { g.fillStyle = q.fill; g.fillRect(q.x, q.y, q.w, q.h); } if (q.stroke) { g.strokeStyle = q.stroke; g.lineWidth = q.lw; g.strokeRect(q.x, q.y, q.w, q.h); } } else if (q.k === 'l') { g.strokeStyle = q.c; g.lineWidth = q.lw; g.setLineDash(q.dash || []); g.beginPath(); g.moveTo(q.x1, q.y1); g.lineTo(q.x2, q.y2); g.stroke(); g.setLineDash([]); } else if (q.k === 'p') { g.beginPath(); q.p.forEach((a, n) => n ? g.lineTo(...a) : g.moveTo(...a)); if (q.fill) { g.closePath(); g.fillStyle = q.fill; g.fill(); } if (q.c) { g.strokeStyle = q.c; g.lineWidth = q.lw; g.lineJoin = 'round'; g.lineCap = q.r ? 'round' : 'butt'; g.stroke(); g.lineJoin = 'miter'; g.lineCap = 'butt'; } } else { g.fillStyle = q.c; g.font = q.z + 'px ' + (q.f === 'C' ? 'SheetC' : 'SheetCB'); g.textAlign = { l: 'left', c: 'center', r: 'right' }[q.a]; g.fillText(q.s, q.x, q.y); } }
  return cv;
}
window.SHEETS = { setWeb: v => { WEB = v !== false; }, SITE, blankDay, blankCase, daySheet, caseSheets, svg, pdf, canvas };
}
