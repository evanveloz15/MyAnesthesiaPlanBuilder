/* Sheet engine: turns a day + template into pages of simple drawing steps (points, top-left origin).
   The same pages are drawn as PDF (jsPDF), on-screen preview (SVG) and picture (canvas), so they always match. */
{
const DARK = '#202020', GREY = '#E4E4E4', LINE = '#888888', INK = '#1a1a1f', MID = '#737379', HINT = '#8c8c94', BAND = '#e0e0e6';
const F = window.FONTS;
const clean = s => [...String(s ?? '').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, ' ')].map(ch => F.C.w[ch] != null ? ch : ch === '\u2009' || ch === '\u202f' ? ' ' : '?').join('');
const tw = (s, f, z) => { let n = 0; for (const ch of s) n += F[f].w[ch] ?? 600; return n * z / 1000; };
const wrap = (s, w, f, z) => {
  const out = []; let cur = '';
  for (let word of clean(s).split(/ +/)) {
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

/* ---------- Day Sheet: landscape, one panel per case ---------- */
const W = 792, H = 612, M = 16, G = 14, TOP = 12, HG = 11;
const grid = n => (W - 2 * M - (n - 1) * G) / n;
const Y0 = M + TOP, MIDY = H / 2;                       // the half fold sits exactly on the page center
const halves = [[Y0, MIDY - HG / 2], [MIDY + HG / 2, H - M]];

function panel(c, s, pw, mine, room) {
  const u = [], lh = s * 1.2;
  const add = (h, d, x = {}) => u.push({ h, d, ...x });
  const gap = h => add(h, () => [], { gap: 1 });
  { // header
    const nw = s * 2.6, pl = wrap((c.start ? c.start + '  ' : '') + c.proc, pw - nw - 8, 'CB', s * 1.25), il = c.info ? wrap(c.info, pw - nw - 8, 'C', s) : [], l1 = s * 1.5, h = pl.length * l1 + il.length * s * 1.3 + 7;
    add(h, (x, y) => [R(x, y, pw, h, GREY), L(x + nw, y, x + nw, y + h, DARK, .6), T(x + nw / 2, y + h / 2 + s * .68, String(c.n), s * 1.9, 'CB', '#000000', 'c'),
      ...pl.map((t, i) => T(x + nw + 4, y + 3 + l1 * i + s * 1.18, t, s * 1.25, 'CB')), ...il.map((t, i) => T(x + nw + 4, y + 3 + l1 * pl.length + s * 1.3 * i + s, t, s))]);
  }
  if (c.writein.length) { gap(s * .4); add(s * 1.35 + 3, (x, y) => { const cw = pw / c.writein.length; return c.writein.flatMap((t, i) => { const a = x + 1 + cw * i, e = tw(clean(t), 'C', s * .95); return [T(a, y + s + 1, t, s * .95), L(a + e + 2, y + s + 2.4, x + cw * (i + 1) - 4, y + s + 2.4, '#444444', .5)]; }); }); }
  const bar = t => { gap(s * .45); const ls = wrap(t, pw - 6, 'CB', s * .95), h = s * 1.14 * ls.length + 3; add(h, (x, y) => [R(x, y, pw, h, DARK), ...ls.map((q, i) => T(x + 3, y + s * (1 + 1.14 * i), q, s * .95, 'CB', '#ffffff'))], { bar: 1 }); gap(s * .2); };
  const bullets = (t, mark, w) => wrap(t, w - s * .9 - (mark === '•' ? 0 : s * .35), 'C', s).map((q, i) => ({ q, m: i ? '' : mark }));
  const ind = mk => mk === '•' ? s * .8 : s * 1.15;
  for (const sec of c.secs) {
    if (sec.mine && !mine) continue;
    if (!sec.rows.some(r => r.l.length) && !room) continue;
    bar(sec.head);
    if (sec.kind === 'text') { const ls = sec.rows[0].l.flatMap(t => wrap(t, pw - 2, 'C', s)); if (room && !ls.length) ls.push('', ''); ls.forEach(q => add(lh, (x, y) => [T(x + 1, y + s, q, s)])); }
    else if (sec.kind === 'rows') {
      const kw = sec.g === 'plan' ? s * 4.1 : s * 5, use = sec.rows.filter(r => r.l.length || room);
      use.forEach((r, ri) => {
        const kl = wrap(r.label, kw - 3, 'CB', s * .92), ls = r.l.flatMap(t => bullets(t, '•', pw - kw - 2)); while (ls.length < Math.max(kl.length, room && !r.l.length ? 2 : 1)) ls.push({ q: '', m: '' });
        ls.forEach((o, i) => { const pt = i ? 0 : .8, last = i === ls.length - 1, h = lh + pt + (last ? 1.2 : 0);
          add(h, (x, y) => [...(kl[i] ? [T(x + 1, y + pt + s * .98, kl[i], s * .92, 'CB')] : []), ...(o.m ? [T(x + kw + 1, y + pt + s, o.m, s)] : []), T(x + kw + 1 + s * .8, y + pt + s, o.q, s), ...(last && ri < use.length - 1 ? [L(x, y + h, x + pw, y + h, LINE, .3)] : [])]); });
      });
    } else {
      const ls = sec.rows[0].l.flatMap(t => bullets(t, sec.mark, pw)); if (room && !ls.length) ls.push({ q: '', m: sec.mark }, { q: '', m: sec.mark });
      ls.forEach(o => add(lh, (x, y) => [...(o.m ? [T(x + 1, y + s, o.m, s)] : []), T(x + 1 + ind(sec.mark), y + s, o.q, s)]));
    }
  }
  return u;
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
const cols = n => Math.max(3, n);
function daySize(cs, mine, room) { const pw = grid(cols(cs.length)); let s = 8.6; while (s > 3 && !cs.every(c => flow(panel(c, s, pw, mine, room), 0))) s -= .05; return s; }
function folds(n, ops) { const pw = grid(n); for (let k = 1; k < n; k++) { const x = M + k * pw + (k - .5) * G; ops.push(L(x, Y0 - 2, x, H - M, LINE, .4, [2, 3])); } ops.push(L(M, MIDY, W - M, MIDY, LINE, .4, [2, 3])); }
function topline(a, b, ops) { ops.push(T(M, M + 7, a, 8, 'CB')); let z = 6.5; while (z > 4.5 && tw(clean(b), 'C', z) > W - 2 * M - tw(clean(a), 'CB', 8) - 14) z -= .1; ops.push(T(W - M, M + 7, b, z, 'C', '#000000', 'r')); }
function daySheet(d, { mine, room }) {
  const n = d.cases.length, per = n === 5 || n === 6 ? 3 : 4, pages = [], sizes = []; let front = false;
  for (let i = 0; i < n; i += per) {
    const cs = d.cases.slice(i, i + per), nc = cols(cs.length), s = daySize(cs, mine, room), pw = grid(nc), ops = []; sizes.push(s);
    topline(`${d.date} · ${d.crew}${d.crew ? ' · ' : ''}${n > 1 ? `cases ${cs[0].n}–${cs[cs.length - 1].n} of ${n}` : 'case 1 of 1'}`, mine ? (d.goal ? 'Goal for the day: ' + d.goal : '') : 'De-identified: age, sex, procedure only', ops);
    cs.forEach((c, j) => flow(panel(c, s, pw, mine, room), M + j * (pw + G), ops));
    // spare panels: a trimmed drug reference goes here when it fits, which saves the second page; the rest is ruled for notes
    const slots = []; for (let j = cs.length; j < nc; j++) for (const [a, b] of halves) slots.push([M + j * (pw + G), a, b]);
    const fr = mine && d.trim && i + per >= n && slots.length ? refWith(d, d.peds) : []; let fz = 9, ends = slots.map(q => q[1]);
    if (fr.length) { while (fz >= 7.5 && !place(refBlocks(fr, fz, pw), slots, fz * .7).ok) fz -= .1; if (fz >= 7.5) { ends = place(refBlocks(fr, fz, pw), slots, fz * .7, ops).ends; front = true; } }
    slots.forEach(([x, a, b], k) => { const used = ends[k] > a, top = a === Y0; if (top && !used) ops.push(R(x, Y0, pw, 14, GREY), T(x + 4, Y0 + 10, 'NOTES', 8, 'CB')); for (let y = used ? ends[k] + 20 : a + (top ? 34 : 18); y < b; y += 20) ops.push(L(x, y, x + pw, y, '#bbbbbb', .4)); });
    folds(nc, ops); pages.push({ w: W, h: H, ops });
  }
  if (mine && !front && (d.ref.length || d.peds.length)) { const r = refPage(d, d.peds); pages.push(r); sizes.ref = r.size; }
  return { pages, sizes, front };
}
function refBlocks(ref, fs, pw, band) {
  return ref.map(([t, ls]) => {
    const hl = wrap(t, pw - 6, 'CB', fs * .95), hh = hl.length * fs * 1.15 + 3, body = ls.flatMap(l => { const sub = /^ /.test(l); const one = wrap(l.trim(), pw - 5 - (sub ? fs * 1.2 : 0), 'C', fs); return (one.length > 1 ? wrap(l.trim(), pw - 5 - fs * 1.2, 'C', fs) : one).map((q, i) => ({ q, x: sub || i ? fs * 1.2 : 0 })); });
    return { h: hh + body.length * (fs * 1.22) + 2, d: (x, y) => [R(x, y, pw, hh, band ? BAND : DARK), ...hl.map((q, i) => T(x + 3, y + fs * (1 + 1.15 * i), q, fs * .95, 'CB', band ? INK : '#ffffff')), ...body.map((b, i) => T(x + 3 + b.x, y + hh + fs * (1.02 + 1.22 * i), b.q, fs))] };
  });
}
function place(bs, slots, gapH, ops) { let i = 0; const ends = slots.map(s => s[1]); slots.forEach(([x, a, b], k) => { let y = a; while (i < bs.length && y + bs[i].h <= b + .01) { if (ops) ops.push(...bs[i].d(x, y)); y += bs[i].h + gapH; i++; } ends[k] = y; }); return { ok: i >= bs.length, ends }; }
const refWith = (d, peds) => [...peds, ...d.ref];
function refPage(d, peds) {
  const pw = grid(3), slots = [0, 1, 2].flatMap(i => halves.map(([a, b]) => [M + i * (pw + G), a, b])), ref = refWith(d, peds); let fs = 9; while (fs > 3 && !place(refBlocks(ref, fs, pw), slots, fs * .7).ok) fs -= .1;
  const ops = []; topline(d.ref.length ? 'QUICK REFERENCE · adult' + (peds.length ? ' + child box' : '') : 'CHILD EMERGENCY DOSES', 'Typical ranges · confirm concentrations in Pyxis / pump library and staff preference', ops);
  place(refBlocks(ref, fs, pw), slots, fs * .7, ops); folds(3, ops); return { w: W, h: H, ops, size: fs };
}

/* ---------- Case Plan sheet: portrait, one page per case ---------- */
const LX0 = 22, LX1 = 295, RX0 = 305, RX1 = 590, HB = 12, GP = 4, PH = 792;
const HDR = [[64, [[23, 336, 'PROCEDURE', 'proc'], [341, 393, 'OR #', 'room'], [398, 506, null, 'surg'], [511, 586, null, 'start']]],
  [82, [[23, 63, null, 'age'], [68, 103, null, 'sex'], [108, 186, 'WT/HT', 'wtht'], [191, 228, 'BMI', 'bmi'], [233, 313, null, 'asa'], [318, 387, null, 'npo'], [392, 489, null, 'block'], [494, 586, null, 'pos']]],
  [100, [[23, 75, 'HR'], [80, 149, 'BP'], [154, 205, 'SPO2'], [210, 257, 'RR'], [262, 313, 'TEMP'], [318, 404, null, 'hgb'], [409, 484, null, 'cr'], [489, 586, 'ABL']]]];
function frame(x0, x1, y0, y1, title, hint) {
  let z = 5.8; const tz = Math.min(8, 8 * (x1 - x0 - 10) / tw(clean(title), 'CB', 8)); const roomFor = x1 - x0 - 14 - tw(clean(title), 'CB', tz); while (z > 4 && tw(clean(hint), 'C', z) > roomFor) z -= .1;
  return [R(x0, y0, x1 - x0, HB, BAND), R(x0, y0, x1 - x0, y1 - y0, null, MID), T(x0 + 4, y0 + 9, title, tz, 'CB', INK), ...(hint && tw(clean(hint), 'C', z) <= roomFor ? [T(x1 - 4, y0 + 8.6, hint, z, 'C', HINT, 'r')] : [])];
}
const ld = z => z * 1.143, itemLines = (it, w, z) => it.flatMap(t => wrap(t, w - 14, 'C', z).map((q, i) => (i ? '   ' : '• ') + q));
function casePage(c, d, z, showRoom) {
  const ops = []; let ok = true;
  const sides = { L: [], R: [], B: [] }; c.boxes.forEach(b => b.side && sides[b.side]?.push(b));
  const comL = itemLines(c.big, RX1 - LX0, z), comH = HB + Math.max(19, comL.length * ld(z) + 4), COM = [106, 106 + comH], TP = (c.noBig ? 102 : COM[1]) + 15;
  const bot = []; let yb = 786.5;
  for (const b of [...sides.B].reverse()) { const half = Math.ceil(b.l.length / 2), w = (RX1 - LX0) / 2, a = itemLines(b.l.slice(0, half), w, z), e = itemLines(b.l.slice(half), w, z), h = HB + Math.max(41, Math.max(a.length, e.length) * ld(z) + 5); bot.push([b, yb - h, yb, a, e]); yb -= h + GP; }
  const rz = 6.3, rl = 7, rcol = i => { const x0 = i ? (LX0 + RX1) / 2 + 4 : LX0 + 4, x1 = i ? RX1 - 4 : (LX0 + RX1) / 2 - 4, half = Math.ceil(d.room.length / 2); return [x0, x1, i ? d.room.slice(half) : d.room.slice(0, half)]; };
  if (showRoom && d.room.length) {
    const cols = [0, 1].map(i => { const [x0, x1, it] = rcol(i); let y = HB + rz + 1.5; const out = []; for (const [lab, det] of it) { const tx = x0 + 8.2, w = x1 - tx, lw = tw(clean(lab + '  '), 'CB', rz), words = clean(det).split(' '); let f1 = ''; while (words.length && tw(f1 + ' ' + words[0], 'C', rz) <= w - lw) f1 = (f1 + ' ' + words.shift()).trim(); const rest = words.length ? wrap(words.join(' '), w, 'C', rz) : []; out.push([x0, tx, y, lab, lw, f1, rest]); y += rl * (rest.length + 1) + .6; } return [out, y - rl + 2]; });
    const h = Math.max(cols[0][1], cols[1][1]), y0 = yb - h; ops.push(...frame(LX0, RX1, y0, yb, 'ROOM SETUP · MSMAIDS', 'same every case · check before the patient rolls in'));
    for (const [out] of cols) for (const [x, tx, y, lab, lw, f1, rest] of out) ops.push(R(x, y0 + y - 4.6, 5.2, 5.2, null, INK, .6), T(tx, y0 + y, lab, rz, 'CB'), T(tx + lw, y0 + y, f1, rz), ...rest.map((q, i) => T(tx, y0 + y + rl * (i + 1), q, rz)));
    yb = y0 - GP;
  }
  // with one side switched off, the other takes the full width
  if (!sides.L.length !== !sides.R.length) sides.wide = 1;
  for (const [col, x0, x1] of [[sides.L, LX0, sides.wide ? RX1 : LX1], [sides.R, sides.wide ? LX0 : RX0, RX1]]) {
    if (!col.length) continue;
    const ls = col.map(b => itemLines(b.l, x1 - x0, z)), need = ls.map(l => l.length * ld(z) + 3.2), spare = (yb - TP - col.length * HB - (col.length - 1) * GP - need.reduce((a, b) => a + b, 0)) / col.length; if (spare < 0) ok = false;
    let y = TP; col.forEach((b, i) => { const h = HB + need[i] + Math.max(spare, 0); ops.push(...frame(x0, x1, y, y + h, b.title, b.hint), ...ls[i].map((q, j) => T(x0 + 4, y + HB + z + 1.2 + ld(z) * j, q, z))); y += h + GP; });
  }
  ops.push(T(22, 34, 'CASE PLAN', 15, 'CB', INK), T(122, 34, 'Case #', 12, 'CB', INK), T(204, 34, 'of', 12, 'CB', INK), R(168, 19, 30, 20, null, MID, .8), R(220, 19, 30, 20, null, MID, .8), T(183, 33.5, String(c.n), 11, 'C', '#000000', 'c'), T(235, 33.5, String(d.cases.length), 11, 'C', '#000000', 'c'),
    T(404, 30, 'DATE', 6.3, 'C', MID), L(424, 32, 470, 32, MID, .5), T(428, 29.5, d.date, z), T(476, 30, 'De-identified: age, sex, procedure only', 6.3, 'C', MID), L(22, 46, 590, 46, INK, 1.2));
  for (const [y, cells] of HDR) for (const [x0, x1, lab, k] of cells) {
    const t = lab || (c.hl[k] || k).toUpperCase(), lw = tw(clean(t), 'C', 6.3), val = clean(c.h[k] || ''); let q = z; while (q > 3.5 && tw(val, 'C', q) > x1 - x0 - lw - 4) q -= .1;
    ops.push(T(x0, y, t, 6.3, 'C', MID), L(x0 + lw + 2, y + 2, x1, y + 2, MID, .5), ...(val ? [T(x0 + lw + 4, y - 1.6 + (z - q) * .2, val, q)] : []));
  }
  if (!c.noBig) ops.push(...frame(LX0, RX1, COM[0], COM[1], 'PATIENT SUMMARY · BIG PICTURE', 'for presenting: age, sex, procedure, then every condition in one place'), ...comL.map((q, i) => T(LX0 + 4, COM[0] + HB + z + 1.2 + ld(z) * i, q, z)));
  if (sides.L.length) ops.push(T(22, TP - 4, 'PRE-OP ASSESSMENT', 8.5, 'CB', INK)); if (sides.R.length) ops.push(T(sides.wide ? 22 : 305, TP - 4, 'ANESTHETIC PLAN' + (d.planTag ? ` (${d.planTag})` : ''), 8.5, 'CB', INK));
  for (const [b, y0, y1, a, e] of bot) { ops.push(...frame(LX0, RX1, y0, y1, b.title, b.hint)); [a, e].forEach((ls, i) => ls.forEach((q, j) => ops.push(T(LX0 + 4 + i * (RX1 - LX0) / 2, y0 + HB + z + 1.2 + ld(z) * j, q, z)))); }
  return { page: { w: 612, h: PH, ops }, ok };
}
function caseRef(d, peds) {
  const m = 22, g = 8, w = (612 - 2 * m - 2 * g) / 3, ref = refWith(d, peds), slots = low => [0, 1, 2].map(i => [m + i * (w + g), m + 20, low]); let fs = 9, r; const low = 792 - m - 60;
  while (fs > 3 && !(r = place(refBlocks(ref, fs, w, 1), slots(low), 7)).ok) fs -= .1;
  const ops = [T(m, m + 10, d.ref.length ? 'QUICK REFERENCE · ADULT' : 'CHILD EMERGENCY DOSES', 13, 'CB', INK), T(612 - m, m + 8, 'Standard references · confirm concentrations in Pyxis and staff preference', 7, 'C', MID, 'r')], y = Math.max(...r.ends) + 4;
  place(refBlocks(ref, fs, w, 1), slots(low), 7, ops); ops.push(R(m, y, 612 - 2 * m, 12, BAND), R(m, y, 612 - 2 * m, 792 - m - y, null, MID, .6), T(m + 3, y + 9, 'MY NOTES · STAFF PREFERENCES', 7.5, 'CB', INK));
  return { w: 612, h: 792, ops, size: fs };
}
function caseSheets(d, { mine }) {
  let z = 8.8; while (z > 3 && !d.cases.every(c => casePage(c, d, z, mine).ok)) z -= .05;
  const pages = [], sizes = d.cases.map(() => z);
  d.cases.forEach(c => { pages.push(casePage(c, d, z, mine).page); const rf = c.ref || d.ref; if (mine && (rf.length || c.peds.length)) pages.push(caseRef({ ref: rf }, c.peds)); });
  return { pages, sizes };
}

/* ---------- Three ways to draw the same page ---------- */
const X = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const n2 = v => Math.round(v * 100) / 100;
const svg = p => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}" class="pg" role="img" aria-label="Sheet preview"><rect width="${p.w}" height="${p.h}" fill="#fff"/>` + p.ops.map(o => o.k === 'r' ? `<rect x="${n2(o.x)}" y="${n2(o.y)}" width="${n2(o.w)}" height="${n2(o.h)}" fill="${o.fill || 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.lw}"` : ''}/>`
  : o.k === 'l' ? `<path d="M${n2(o.x1)} ${n2(o.y1)}L${n2(o.x2)} ${n2(o.y2)}" stroke="${o.c}" stroke-width="${o.lw}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`
  : o.s ? `<text x="${n2(o.x)}" y="${n2(o.y)}" font-size="${n2(o.z)}" class="${o.f}" fill="${o.c}"${o.a !== 'l' ? ` text-anchor="${o.a === 'c' ? 'middle' : 'end'}"` : ''} xml:space="preserve">${X(o.s)}</text>` : '').join('') + '</svg>';
function pdf(pages, title) {
  const J = window.jspdf.jsPDF; let d;
  pages.forEach((p, i) => {
    const o = { unit: 'pt', format: [p.w, p.h], orientation: p.w > p.h ? 'l' : 'p', compress: true };
    if (!i) { d = new J(o); for (const f of ['C', 'CB']) { d.addFileToVFS(f + '.ttf', F[f].b64); d.addFont(f + '.ttf', f, 'normal'); } d.setProperties({ title }); } else d.addPage(o.format, o.orientation);
    for (const q of p.ops) {
      if (q.k === 'r') { if (q.fill) d.setFillColor(q.fill); if (q.stroke) { d.setDrawColor(q.stroke); d.setLineWidth(q.lw); } d.rect(q.x, q.y, q.w, q.h, q.fill && q.stroke ? 'FD' : q.fill ? 'F' : 'S'); }
      else if (q.k === 'l') { d.setDrawColor(q.c); d.setLineWidth(q.lw); d.setLineDashPattern(q.dash || [], 0); d.line(q.x1, q.y1, q.x2, q.y2); if (q.dash) d.setLineDashPattern([], 0); }
      else if (q.s) { d.setFont(q.f, 'normal'); d.setFontSize(q.z); d.setTextColor(q.c); const w = q.a === 'l' ? 0 : tw(q.s, q.f, q.z); d.text(q.s, q.x - (q.a === 'c' ? w / 2 : w), q.y); }
    }
  });
  return d.output('blob');
}
function canvas(p, k = 3) {
  const cv = document.createElement('canvas'); cv.width = p.w * k; cv.height = p.h * k; const g = cv.getContext('2d'); g.scale(k, k); g.fillStyle = '#fff'; g.fillRect(0, 0, p.w, p.h);
  for (const q of p.ops) { if (q.k === 'r') { if (q.fill) { g.fillStyle = q.fill; g.fillRect(q.x, q.y, q.w, q.h); } if (q.stroke) { g.strokeStyle = q.stroke; g.lineWidth = q.lw; g.strokeRect(q.x, q.y, q.w, q.h); } } else if (q.k === 'l') { g.strokeStyle = q.c; g.lineWidth = q.lw; g.setLineDash(q.dash || []); g.beginPath(); g.moveTo(q.x1, q.y1); g.lineTo(q.x2, q.y2); g.stroke(); g.setLineDash([]); } else { g.fillStyle = q.c; g.font = q.z + 'px ' + (q.f === 'C' ? 'SheetC' : 'SheetCB'); g.textAlign = { l: 'left', c: 'center', r: 'right' }[q.a]; g.fillText(q.s, q.x, q.y); } }
  return cv;
}
window.SHEETS = { daySheet, caseSheets, svg, pdf, canvas };
}
