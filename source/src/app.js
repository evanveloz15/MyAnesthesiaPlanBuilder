/* My Anesthesia Plan: the form, the template editor, the library and saving. Sheets are drawn by sheets.js. */
{
const SITE_SRC = window.SINGLE_FILE ? '<!DOCTYPE html>\n' + document.documentElement.outerHTML : null;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const { slug, chip: parseChip } = window.MAPDATA;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = o => JSON.parse(JSON.stringify(o));
const embedded = $('#shared-template');

/* ---------- Template ---------- */
const str = (v, n = 300) => typeof v === 'string' ? v.slice(0, n) : typeof v === 'number' ? String(v) : '';
const arr = (v, n) => Array.isArray(v) ? v.slice(0, n) : [];
const okId = v => typeof v === 'string' && /^[a-z0-9-]{1,48}$/.test(v) && !['constructor', 'prototype'].includes(v);
/* Templates can come from other people, so rebuild every one from known fields only */
function norm(t) {
  t = t && typeof t === 'object' ? t : {};
  if (arr(t.boxes, 60).length && !t.boxes.some(b => b?.id === 'allergy') && t.boxes.some(b => b?.id === 'meds') && (+t.v || 1) < 4 && !(+t.up >= 4)) t = { ...t, up: 4, heads: { ...t.heads, ...(t.heads?.big === 'BIG PICTURE' ? { big: 'ONE-LINER' } : {}) }, boxes: [window.SHARED_DEFAULT.boxes.find(b => b.id === 'allergy'), ...t.boxes.map(b => b.id === 'meds' ? { ...b, title: b.title === 'HOME MEDICATIONS · ALLERGIES' ? 'HOME MEDICATIONS' : b.title, chips: arr(b.chips, 90).filter(c => c?.id !== 'nkda' && c?.id !== 'allergy') } : b)] };
  const ids = new Set(), id = v => { v = okId(v) && !ids.has(v) ? v : 'f' + uid(); ids.add(v); return v; };
  const nc = c => { const o = { id: okId(c?.id) ? c.id : 'c' + uid(), l: str(c?.l, 90), o: arr(c?.o, 20).map(x => str(x, 80)).filter(Boolean) }; if (c?.d) o.d = str(c.d, 200); if (c?.more) o.more = 1; const z = c?.dose; if (z && Array.isArray(z.m) && /^(mg|mcg|g|mL|U)$/.test(z.u)) o.dose = { m: z.m.slice(0, 6).map(Number).filter(n => n > 0 && n < 1000), u: z.u, r: +z.r > 0 ? +z.r : 1, aw: !!z.aw, ...(z.iw ? { iw: 1 } : {}) }; return o; };
  const lab = f => ({ id: okId(f?.id) ? f.id : 'x' + uid(), l: str(f?.l, 40), ...(f?.off ? { off: 1 } : {}), ...(f?.x ? { x: 1 } : {}) });
  const D = window.SHARED_DEFAULT;
  return {
    id: okId(t.id) ? t.id : 't' + uid(), name: str(t.name, 60) || 'Untitled template', v: +t.v || 1, ...(t.up ? { up: +t.up } : {}), ...(t.base ? { base: +t.base || 0 } : {}), rm: arr(t.rm, 500).map(x => str(x, 100)),
    heads: Object.fromEntries(['big', 'patient', 'plan'].map(k => [k, str(t.heads?.[k], 60) || D.heads[k]])),
    day: arr(t.day, 10).map(lab), fields: arr(t.fields, 30).map(lab), writein: arr(t.writein, 8).map(x => str(x, 16)).filter(Boolean),
    boxes: arr(t.boxes, 60).map(b => ({ id: id(b?.id), g: ['patient', 'plan', 'end'].includes(b?.g) ? b.g : 'end', label: str(b?.label, 60) || 'Field', title: str(b?.title, 90) || str(b?.label, 60).toUpperCase(), hint: str(b?.hint, 160), chips: arr(b?.chips, 90).map(nc).filter((c, i, a) => a.findIndex(x => x.id === c.id) === i), ...(b?.sep ? { sep: str(b.sep, 6) } : {}), ...(['☐', '★', '•'].includes(b?.mark) ? { mark: b.mark } : {}), ...(b?.list ? { list: 1 } : {}), ...(b?.mine ? { mine: 1 } : {}), ...(b?.day === 0 ? { day: 0 } : {}), ...(b?.side !== undefined ? { side: ['L', 'R', 'B'].includes(b.side) ? b.side : null } : {}), ...(b?.head ? { head: str(b.head, 80) } : {}), ...(b?.off ? { off: 1 } : {}) })),
    room: arr(t.room === undefined ? D.room : t.room, 14).map(r => [str(r?.[0], 40), str(r?.[1], 240)]),
    ref: arr(t.ref === undefined ? D.ref : t.ref, 40).map(r => [str(r?.[0], 60), arr(r?.[1], 40).map(x => str(x, 200))]),
    starters: Object.fromEntries(Object.entries(t.starters && typeof t.starters === 'object' ? t.starters : {}).slice(0, 40).filter(([k]) => okId(k)).map(([k, s]) => [k, { name: str(s?.name, 60), v: normV(s?.v) }]))
  };
}
const ALG = [[/^penicillin/, 'penicillin', 'Penicillin'], [/^sulfa/, 'sulfa', 'Sulfa'], [/^adhesive/, 'adhesive-tegaderm', 'Adhesive / Tegaderm'], [/^latex/, 'latex', 'Latex']];
function moveAllergy(o) {
  const m = o.meds?.c; if (!m || !m.nkda && !m.allergy) return o; const b = o.allergy ||= { t: '', c: {} };
  if (m.nkda) { b.c.nkda ||= { ...m.nkda, l: 'NKDA' }; delete m.nkda; }
  if (m.allergy) { const x = m.allergy, unk = x.k.includes('reaction unknown'); let any = 0; for (const [re, id, l] of ALG) { const h = x.k.filter(k => typeof k === 'string' && re.test(k)); if (!h.length) continue; any = 1; const r = h.map(k => (k.match(/\((.+)\)/) || [])[1]).filter(Boolean); b.c[id] ||= { l, d: '', k: r.length ? r : unk && id !== 'latex' && id !== 'adhesive-tegaderm' ? ['reaction unknown'] : [] }; } if (x.d || !any) b.c['other-allergy'] ||= { l: 'Other allergy', d: x.d || '', k: [] }; delete m.allergy; }
  return o;
}
function normV(v) { const o = {}; for (const [k, b] of Object.entries(v && typeof v === 'object' ? v : {}).slice(0, 80)) if (okId(k)) { o[k] = { t: str(b?.t, 4000), c: {} }; for (const [i, c] of Object.entries(b?.c && typeof b.c === 'object' ? b.c : {}).slice(0, 80)) if (okId(i)) o[k].c[i] = { l: str(c?.l, 90), d: str(c?.d, 400), k: arr(c?.k, 20).map(x => typeof x === 'number' ? x : str(x, 80)) }; } return moveAllergy(o); }
let SHARED; try { SHARED = norm(embedded && embedded.textContent.trim() ? JSON.parse(embedded.textContent) : window.SHARED_DEFAULT); } catch { SHARED = norm(window.SHARED_DEFAULT); } SHARED.id = 'shared';

/* ---------- State ---------- */
const KEY = 'my-anesthesia-plan.v1';
const pad = n => String(n).padStart(2, '0');
const newCase = () => ({ id: uid(), f: { cat: '' }, wb: 'u', st: '', v: {} });
function newDay(prev) { const d = new Date(); if (d.getHours() >= 12) d.setDate(d.getDate() + 1); while (d.getDay() % 6 === 0) d.setDate(d.getDate() + 1); return { id: uid(), ts: Date.now(), f: { date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, room: '', staff: '', senior: '', intern: prev?.f.intern || '', goal: '' }, cases: [newCase()] }; }
let S, store = true;
const fresh = () => { const d = newDay(); return { days: { [d.id]: d }, cur: d.id, tpls: {}, active: 'shared', seen: SHARED.v, del: {}, ui: {} }; };
function normDay(d, id) { return { id, ts: +d?.ts || 1, ...(d?.ex ? { ex: 1 } : {}), f: Object.fromEntries(Object.entries(d?.f || {}).map(([k, v]) => [k, str(v, 400)])), cases: (arr(d?.cases, 24).length ? arr(d.cases, 24) : [newCase()]).map(c => ({ id: okId(c?.id) ? c.id : uid(), f: Object.fromEntries(Object.entries(c?.f || {}).map(([k, v]) => [k, str(v, 400)])), wb: ['a', 'i', 'j', 'u'].includes(c?.wb) ? c.wb : 'a', st: str(c?.st, 48), v: normV(c?.v) })) }; }
function boot(raw) {
  S = fresh(); if (!raw || typeof raw !== 'object') return;
  const days = Object.entries(raw.days || {}).filter(([k]) => okId(k)).map(([k, d]) => [k, normDay(d, k)]); if (days.length) S.days = Object.fromEntries(days);
  S.tpls = Object.fromEntries(Object.entries(raw.tpls || {}).filter(([k]) => okId(k)).map(([k, t]) => [k, { ...norm(t), id: k, ts: +t.ts || 1 }]));
  S.cur = S.days[raw.cur] ? raw.cur : Object.keys(S.days).sort((a, b) => S.days[b].ts - S.days[a].ts)[0]; S.active = S.tpls[raw.active] ? raw.active : 'shared'; S.del = raw.del || {}; S.ui = raw.ui || {}; S.seen = raw.seen;
}
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { store = false; }
const day = () => S.days[S.cur], tpl = () => S.tpls[S.active] || SHARED;
const cases = () => day().cases, cur = () => cases().find(c => c.id === S.ui.c) || cases()[0];
let edit = false, saveT;
const dirty = new Set();
function save(what = 'day') {
  if (what === 'day') { day().ts = Date.now(); dirty.add('day-' + S.cur); } else if (what === 'tpl' && S.tpls[S.active]) { S.tpls[S.active].ts = Date.now(); dirty.add('tpl-' + S.active); }
  clearTimeout(saveT); saveT = setTimeout(persist, 250); drawSoon();
}
/* Leave empty fields out of what is stored: room for years of cases */
/* The box with id 'v' (vascular access) is itself called v: it holds text (t), so it is not a list of boxes */
const slim = (k, v) => k === 'v' && v && typeof v === 'object' && !Array.isArray(v) && typeof v.t !== 'string' ? Object.fromEntries(Object.entries(v).filter(([, b]) => b.t || Object.keys(b.c || {}).length)) : (k === 'd' && v === '') || (k === 'k' && Array.isArray(v) && !v.length) || (k === 't' && v === '') ? undefined : v;
function persist() { clearTimeout(saveT); try { localStorage.setItem(KEY, JSON.stringify(S, slim)); store = true; } catch { store = false; } status(); cloudPush(); }
addEventListener('pagehide', persist); addEventListener('visibilitychange', () => document.hidden && persist());

/* ---------- Undo ---------- */
const past = [];
/* Before a change, keep the open day and template as they are and carry on with copies, so a year of saved days costs nothing */
const mark = () => { past.push({ ...S, days: { ...S.days }, tpls: { ...S.tpls }, del: { ...S.del }, ui: { ...S.ui } }); if (past.length > 60) past.shift(); S.days[S.cur] = clone(S.days[S.cur]); if (S.tpls[S.active]) S.tpls[S.active] = clone(S.tpls[S.active]); undoBtn(); };
const undoBtn = () => { $('#undo').disabled = !past.length; };
function undo() { if (!past.length) return; const now = S; S = past.pop(); S.ui = { ...S.ui, step: now.ui.step }; for (const [m, o, p] of [[S.days, now.days, 'day-'], [S.tpls, now.tpls, 'tpl-']]) { for (const k in m) if (m[k] !== o[k]) { m[k] = { ...m[k], ts: Date.now() }; dirty.add(p + k); } for (const k in o) if (!m[k]) { S.del[p + k] = Date.now(); dirty.add(p + k); } } render(); persist(); undoBtn(); toast('Undone'); }

/* ---------- Clinical helpers ---------- */
const num = s => { const m = String(s ?? '').replace(',', '.').match(/\d+(\.\d+)?/); return m ? +m[0] : 0; };
const lb = f => f.wtu === 'lb' || /lb/i.test(f.wt || ''); const kg = f => { const n = num(f.wt); return !n ? 0 : lb(f) ? Math.round(n / 2.20462 * 10) / 10 : n; };
const cm = f => { const s = String(f.ht || '').trim(), m = s.match(/^(\d)\s*(?:'|ft|’)\s*(\d{1,2}(?:\.\d+)?)?/i); if (m) return Math.round((+m[1] * 12 + +(m[2] || 0)) * 2.54); const n = num(s); return !n ? 0 : /in|"/i.test(s) ? Math.round(n * 2.54) : n < 3 ? n * 100 : n; };
const years = f => { const n = num(f.age); return !String(f.age || '').trim() ? null : /m|w|d/i.test(f.age) ? n / (/w/i.test(f.age) ? 52 : /d/i.test(f.age) ? 365 : 12) : n; };
const child = f => { const y = years(f); return y != null && y < 18; };
const bmi = f => { const w = kg(f), h = cm(f); return w && h > 50 ? w / (h / 100) ** 2 : 0; };
const ibw = f => { const h = cm(f); return h > 152 && /^[mf]/i.test(f.sex || '') ? (/^m/i.test(f.sex) ? 50 : 45.5) + 2.3 * (h / 2.54 - 60) : 0; };
const doseWt = (c, d) => { const w = kg(c.f), i = ibw(c.f); if (!w) return [0, '']; const m = c.wb === 'u' ? (bmi(c.f) >= 35 ? (d.iw ? 'i' : 'j') : bmi(c.f) >= 30 && !d.iw ? 'j' : 'a') : c.wb; if (d.aw || m === 'a' || !i || w <= i) return [w, '']; return m === 'i' ? [i, ' ideal wt'] : [i + .4 * (w - i), ' adjusted wt']; };
const g3 = n => String(+n.toPrecision(4));
function amount(c, d, m) { const [w] = doseWt(c, d); return w ? Math.max(d.r, Math.round(w * m / d.r + 1e-9) * d.r) : 0; }
function doseText(c, d, ks) {
  const m = ks.filter(k => typeof k === 'number').sort((a, b) => a - b); if (!m.length) return '';
  const lo = m[0], hi = m[m.length - 1], per = `${g3(lo)}${hi > lo ? '–' + g3(hi) : ''} ${d.u}/kg`; if (child(c.f)) return per;
  const a = amount(c, d, lo), b = amount(c, d, hi); return a ? `${g3(a)}${b > a ? '–' + g3(b) : ''} ${d.u} (${per}${doseWt(c, d)[1]})` : per;
}
/* Weight-based emergency box for a child. Caps: PALS 2025 (epi 1 mg), PALS card (atropine 0.1 to 0.5 mg), anaphylaxis IM epi 0.5 mg, succinylcholine label (IM 150 mg) */
function peds(c, n) {
  const y = years(c.f), w = kg(c.f); if (y == null || y >= 18) return [];
  const head = `CASE ${n} EMERGENCY DOSES · ${c.f.age}${c.f.sex ? c.f.sex[0].toUpperCase() : ''}${w ? `, ${g3(w)} KG` : ''} (CHILD: USE THESE, NOT THE ADULT DOSES)`;
  if (!w || y < 1) return [[head, [w ? 'Under 1 year: write in doses with your staff' : 'Enter the weight to fill this box', 'Atropine ______ · epi ______ · sux ______', 'Fluid bolus ______ · blood volume ______']]];
  const r = v => v < 1 ? +v.toFixed(2) : v < 10 ? +v.toFixed(1) : v < 100 ? Math.round(v) : Math.round(v / 5) * 5, x = (m, cap = 1e9, lo = 0) => r(Math.max(lo, Math.min(cap, w * m))), rg = (a, b, cap) => { const p = x(a, cap), q = x(b, cap); return p === q ? p : p + '–' + q; };
  const maint = w <= 10 ? w * 4 : w <= 20 ? 40 + (w - 10) * 2 : 40 + w;
  return [[head, [`Laryngospasm: propofol ${rg(.5, 1)} mg IV`, `   sux ${rg(.5, .5)} mg IV · severe ${rg(1, 2)} mg IV`, `   no IV: sux ${x(4, 150)} mg IM (max 150)`, `Atropine ${x(.02, .5, .1)} mg IV (0.02 mg/kg, max 0.5)`, `Rocuronium ${x(.6)} mg · RSI ${x(1.2)} mg`, `Sugammadex ${x(2)} mg · deep block ${x(4)} mg`, `Epi, arrest: ${x(.01, 1)} mg IV (0.01 mg/kg)`, `Epi, anaphylaxis: ${x(1, 50)} mcg IV (1 mcg/kg), then escalate`, `   or ${x(.01, .5)} mg IM (0.01 mg/kg, max 0.5)`, `Phenylephrine ${x(1, 100)} mcg IV (1 mcg/kg)`, `Low SBP for age: <${y >= 10 ? 90 : 70 + 2 * Math.floor(y)}`, `LR bolus ${rg(10, 20, 1000)} mL (10–20 mL/kg)`, `Blood volume ~${x(70)} mL (70 mL/kg)`, `Shock: ${x(2, 200)} J, then ${x(4, 200)} J (2, 4 J/kg)`, `Dantrolene ${x(2.5)} mg (2.5 mg/kg)`, `Lipid 20%: ${x(1.5, 100)} mL (1.5 mL/kg)`, `Max lidocaine ${x(4.5, 300)} mg · with epi ${x(7, 500)} mg`, `Max bupivacaine ${x(2.5, 175)} mg (2.5 mg/kg)`, `Maintenance ${r(maint)} mL/h`]]];
}

/* ---------- What gets printed ---------- */
const val = (c, id) => c.v[id] || (c.v[id] = { t: '', c: {} });
const peek = (c, id) => c.v[id] || { t: '', c: {} };
function chipText(c, b, id, x) { const k = b.chips.find(q => q.id === id), l = k ? k.l : x.l || id, dt = k?.dose ? doseText(c, k.dose, x.k || []) : '', parts = [k?.d && !x.d ? k.d : '', dt, ...(x.k || []).filter(v => typeof v === 'string'), x.d].filter(Boolean); return !parts.length ? l : l + (b.sep || ', ') + parts.join(b.sep === ' → ' ? '; ' : ', '); }
function chosen(c, b) { const v = peek(c, b.id).c, order = b.chips.map(k => k.id).filter(i => v[i]); return [...order, ...Object.keys(v).filter(i => !order.includes(i))]; }
function lines(c, b) {
  const v = peek(c, b.id), ch = chosen(c, b).map(i => chipText(c, b, i, v.c[i])), free = (v.t || '').split('\n').map(s => s.replace(/^\s*[•\-*]\s+/, '').trim()).filter(Boolean);
  return [...(b.list ? ch : ch.length ? [ch.join(' · ')] : []), ...free];
}
const sorted = d => d.cases.map((c, i) => [c, i]).sort(([a, i], [b, j]) => (a.f.start || '99') < (b.f.start || '99') ? -1 : (a.f.start || '99') > (b.f.start || '99') ? 1 : i - j).map(x => x[0]);
const BIG = { id: 'big', chips: [], label: 'One-liner' };
/* History that rules something out, or is a finding, not a condition */
const NEG = /^(no |never|denies|none|confirm|nkda|[<>]4|cbc|bmp|ga before|sedation only|grade|easy mask|prior tube|ekg|echo|ordered|records)/i;
function oneLiner(c) { const t = tpl(), o = [], al = peek(c, 'allergy').c; for (const b of t.boxes.filter(b => b.g === 'patient' && on(b) && !['labs', 'allergy', 'meds'].includes(b.id))) for (const i of chosen(c, b)) { const x = peek(c, b.id).c[i], s = chipText(c, { ...b, sep: ', ' }, i, { ...x, k: (x.k || []).filter(k => !/not in (any|the|my) ?notes?|not in notes/.test(k)) }); if (!NEG.test(s)) o.push(s); } const ab = t.boxes.find(b => b.id === 'allergy' && on(b)), a = ab ? chosen(c, ab).filter(i => i !== 'nkda').map(i => i === 'other-allergy' ? al[i].d : al[i].l.toLowerCase()).filter(Boolean) : []; if (a.length) o.push('allergy: ' + a.join(', ')); else if (al.nkda) o.push('NKDA'); return o.join(' · '); }
const bigLines = c => { const l = lines(c, BIG); return l.length ? l : [oneLiner(c)].filter(Boolean); };
/* Patient rows as pieces, so the condition can print bold with its med beside it */
function pieces(c, b) { const v = peek(c, b.id), sep = b.sep || ', '; return [...chosen(c, b).map(i => { const k = b.chips.find(q => q.id === i), x = v.c[i], l = k ? k.l : x.l || i, all = chipText(c, b, i, x), rest = all.length > l.length ? all.slice(l.length).replace(/^[,:]?\s*/, '') : ''; return b.sep === ' ' ? { b: '', t: all } : NEG.test(l) && !/^confirm/i.test(l) ? { b: '', t: all } : { b: l + (rest && b.id === 'meds' ? ':' : ''), t: rest }; }), ...(v.t || '').split('\n').map(s => s.replace(/^\s*[•\-*]\s+/, '').trim()).filter(Boolean).map(s => { const m = s.match(/^([^:]{2,28}):\s+(.+)$/); return m ? { b: m[1] + ':', t: m[2], own: 1 } : { b: '', t: s, own: 1 }; })]; }
const mmdd = s => { const m = /^\d{4}-(\d\d)-(\d\d)$/.exec(s || ''); return m ? m[1] + '/' + m[2] : ''; };
const on = b => !b.off, label = (t, id, d) => t.fields.find(f => f.id === id)?.l || d || '', shown = (t, id) => { const f = t.fields.find(f => f.id === id); return f && !f.off; };
/* What prints. Remembered on this device; everything prints until something is switched off */
const pr = () => { const p = S.ui.pr; return p && typeof p === 'object' ? { ref: ['auto', 'pick', 'none'].includes(p.ref) ? p.ref : 'all', off: arr(p.off, 60).filter(x => typeof x === 'string'), sec: arr(p.sec, 60).filter(x => typeof x === 'string') } : { ref: 'all', off: [], sec: [] }; };
const setPr = o => { mark(); S.ui.pr = { ...pr(), ...o }; persist(); render(); };
/* Match my cases: which reference boxes these plans call for */
function autoRef(t, cs) {
  const x = cs.map(c => [c.f.pos, ...t.boxes.filter(b => on(b) && b.id !== 'goals').flatMap(b => lines(c, b))].join('\n')).join('\n'), has = r => r.test(x), nmb = has(/\b(rocuronium|roc|vecuronium|cisatracurium|full paralysis)\b/i), kid = cs.some(c => child(c.f));
  const need = [[/^infus.*anesth/i, has(/TIVA|remifentanil|dexmedetomidine|sedation|infusion|mcg\/kg\/min/i)], [/vasoactive/i, has(/A-line|aortic stenosis|heart failure|central line|norepi|infusion|pulmonary HTN/i)], [/neuromusc/i, nmb || has(/succinyl|\bsux\b/i)], [/reversal/i, nmb], [/BP.*rate/i, has(/HTN|CAD|AFib|aortic stenosis|esmolol/i)], [/local anesth/i, has(/block|local|spinal|epidural/i)], [/^MAC\b/i, has(/sevo|desflurane|isoflurane|volatile/i)], [/^calc/i, kid || has(/T&S|T&C|EBL|blood loss/i) || cs.some(c => bmi(c.f) >= 30)], [/shoulder|beach/i, has(/beach chair/i)], [/^extub/i, has(/extubation|\bETT\b|NIM|RAE/i)], [/^RSI/i, kid || has(/\bRSI\b/i)], [/^key$|^sources/i, false]];
  return t.ref.filter(([h]) => { const n = need.find(([r]) => r.test(h)); return !n || n[1]; });
}
const refFor = (t, cs) => { const p = pr(); return p.ref === 'none' ? [] : p.ref === 'auto' ? autoRef(t, cs) : p.ref === 'pick' ? t.ref.filter(([h]) => !p.off.includes(h)) : t.ref; };
function model(d = day(), t = tpl()) {
  const no = pr().sec, keep = id => !no.includes(id);
  const cs = sorted(d).map((c, i) => {
    const f = c.f, w = kg(f), h = cm(f), n = i + 1, q = k => shown(t, k) ? (f[k] || '').trim() : '', wt = shown(t, 'wt') && w ? `${g3(w)} kg${q('wtn') ? ` (${q('wtn')})` : ''}` : '', ht = shown(t, 'ht') && h ? `${g3(h)} cm` : '', sx = q('sex'), bm = ht && wt ? bmi(f) : 0;
    const extra = t.fields.filter(x => x.x && !x.off && (f[x.id] || '').trim()).map(x => `${x.l} ${f[x.id].trim()}`);
    const act = t.boxes.filter(b => on(b) && keep(b.id === 'allergy' ? 'allergy' : b.g === 'end' ? b.id : b.g)), bx = act.map(b => ({ ...b, l: lines(c, b) })), dy = b => b.day !== 0, row = b => ({ id: b.id, label: b.label, l: b.l, ...(b.g === 'patient' ? { p: pieces(c, b) } : {}) }), alg = bx.find(b => b.id === 'allergy');
    return { n, pos: q('pos'), allergy: alg ? { head: alg.label, l: alg.l, none: alg.l.length > 0 && alg.l.every(s => /^(nkda|nka|none|no known( drug| medication)? allerg\w+)$/i.test(s.trim())) } : null, start: q('start'), proc: f.proc || 'Procedure', big: [...bigLines(c), ...(extra.length ? [extra.join(' · ')] : [])], writein: keep('writein') ? t.writein : [], noBig: !keep('big'), ref: refFor(t, [c]),
      info: [(q('age') + sx) || '', [wt, ht].filter(Boolean).join(' / '), bm ? 'BMI ' + bm.toFixed(1) : '', q('pos'), q('surg') ? 'Dr. ' + q('surg').replace(/^dr\.?\s+/i, '') : '', ...extra].filter(Boolean).join(' · '),
      secs: [...(keep('big') ? [{ head: t.heads.big, kind: 'text', rows: [{ l: bigLines(c) }] }] : []), ...['patient', 'plan'].map(g => ({ head: t.heads[g], kind: 'rows', g, rows: bx.filter(b => b.g === g && b.id !== 'allergy' && dy(b)).map(row) })), ...bx.filter(b => b.g === 'end' && dy(b)).map(b => ({ head: (b.head || b.label).toUpperCase(), kind: 'list', id: b.id, mark: b.mark || '•', mine: b.mine, rows: [row(b)] }))].filter(s => s.rows.length),
      boxes: bx.map(b => ({ title: b.title, hint: b.hint, l: b.l, side: b.side !== undefined ? b.side : b.g === 'patient' ? 'L' : 'R' })),
      h: { proc: f.proc, room: (d.f.room || '').trim(), surg: q('surg'), start: q('start'), age: q('age'), sex: sx, wtht: [wt, ht].filter(Boolean).join(' / '), bmi: bm ? bm.toFixed(1) : '', asa: q('asa'), npo: q('npo'), block: q('block'), pos: q('pos'), hgb: q('hgb'), cr: q('cr') }, hl: Object.fromEntries(t.fields.map(x => [x.id, x.l])), peds: keep('peds') ? peds(c, n) : [] };
  });
  return { date: mmdd(d.f.date), crew: t.day.filter(x => !x.off && (d.f[x.id] || '').trim()).map(x => `${x.l} ${d.f[x.id].trim()}`).join(' · '), goal: (d.f.goal || '').trim(), ref: refFor(t, d.cases), trim: pr().ref !== 'all', room: keep('room') ? t.room : [], today: keep('today'), planTag: t.heads.plan.split('·').slice(1).join('·').trim(), cases: cs, peds: cs.flatMap(c => c.peds) };
}
const fmt = () => S.ui.fmt === 'case' ? 'case' : 'day';
const build = mine => fmt() === 'case' ? SHEETS.caseSheets(model(), { mine }) : SHEETS.daySheet(model(), { mine, room: !!S.ui.room });
const fname = mine => { const d = mmdd(day().f.date).replace('/', '-') || 'undated'; return fmt() === 'case' ? (mine ? `OR Case Plans ${d}.pdf` : `Anesthesia Plans ${d} for Attending.pdf`) : (mine ? `Day Sheet ${d} Print.pdf` : `Day Sheet ${d} for Senior.pdf`); };
function asText(mine) {
  const m = model(), o = [[m.date, m.crew].filter(Boolean).join(' · ')];
  for (const c of m.cases) { o.push('', `CASE ${c.n} · ${[c.start, c.proc].filter(Boolean).join(' ')}`, c.info); if (c.allergy?.l.length) o.push(`${c.allergy.head}: ${c.allergy.l.join('; ')}`); for (const s of c.secs) { if (s.mine && !mine) continue; const r = s.rows.filter(r => r.l.length); if (!r.length) continue; if (s.kind === 'rows') { o.push('', s.head, ...r.map(x => `${x.label}: ${x.l.join('; ')}`)); } else if (s.kind === 'text') o.push(r[0].l.join(' · ')); else o.push('', s.head, ...r[0].l.map(x => '- ' + x)); } }
  return o.filter((x, i) => x !== undefined && !(x === '' && o[i - 1] === '')).join('\n').trim();
}

/* ---------- Plan check ---------- */
function checks() {
  const out = [], t = tpl(), d = day(), say = (c, m, step, box) => out.push({ c, m, step, box }), cs = sorted(d);
  cs.forEach((c, i) => {
    const n = `Case ${i + 1}`, f = c.f, tx = id => t.boxes.filter(b => on(b) && (id ? id.split(' ').includes(b.id) : true)).flatMap(b => lines(c, b)).join('\n'), has = (id, re) => re.test(tx(id)), hit = (b, k) => !!peek(c, b).c[k];
    const all = [f.proc, ...Object.values(f), ...lines(c, BIG), tx()].join('\n');
    if (/\b\d{9,10}\b|\b\d{3}-\d{2}-\d{4}\b|\b(MRN|DOB|DOD ?ID|SSN|EDIPI)\b/i.test(all)) say(n, 'Looks like a patient identifier is typed in. Take it out before you save or share.', 'case');
    if (!f.proc) say(n, 'No procedure yet.', 'case'); if (!f.age || !f.sex) say(n, 'Age or sex is missing.', 'case');
    for (const b of t.boxes) for (const id of on(b) ? chosen(c, b) : []) { const k = b.chips.find(q => q.id === id), x = peek(c, b.id).c[id]; if (k?.dose && !(x.k || []).length && !x.d) say(n, `${k.l} has no dose picked.`, 'plan', b.id); }
    const blank = t.boxes.filter(b => on(b) && ['v', 'i', 'a', 'm2', 'e', 'post'].includes(b.id) && !lines(c, b).length).map(b => longName(b) || b.label); if (blank.length) say(n, `Plan not finished. Still empty: ${blank.join(', ')}.`, 'plan', t.boxes.find(b => on(b) && ['v', 'i', 'a', 'm2', 'e', 'post'].includes(b.id) && !lines(c, b).length).id);
    for (const [bx, ids] of [['allergy', ['other-allergy']], ['meds', ['confirm-taken-dos', 'confirm-held', 'confirm-last-dose']], ['cardiac', ['ekg', 'echo']], ['labs', ['hgb', 'plt', 'cr', 'k', 'glucose', 'a1c', 'inr']]]) for (const id of ids) { const x = peek(c, bx).c[id]; if (x && !x.d && !(x.k || []).length && t.boxes.some(b => b.id === bx && on(b))) say(n, `${x.l || id} is ticked with nothing listed.`, 'patient', bx); }
    const lowPlt = hit('endo', 'low-platelets') || has('endo', /thrombocytopenia|low platelets/i), cnt = /\d/.test(chosen(c, { id: 'labs', chips: [] }).includes('plt') ? (peek(c, 'labs').c.plt.d || '') : '') || /\d/.test(f.hgb || '');
    if (lowPlt && !cnt && !has('p recheck ask', /platelet|CBC/i)) say(n, 'Low platelets with no count listed. Plan to get one before the start.', 'plan', 'p');
    if (lowPlt && hit('post', 'ketorolac-per-surgeon') && !hit('post', 'ketorolac-only-if-platelets-ok')) say(n, 'Low platelets + ketorolac. Tie it to the count.', 'plan', 'post');
    if (lowPlt && has('a', /nasal (RAE|tube|ETT)/i)) say(n, 'Low platelets + nasal tube: nosebleed risk. Know the count, or plan an oral tube.', 'plan', 'a');
    const hx = t.boxes.filter(b => on(b) && b.g === 'patient').flatMap(b => lines(c, b)).join('\n'); for (const m of [/clonidine/i, /beta blocker|metoprolol|carvedilol|atenolol|propranolol/i]) { const w = hx.match(m); if (w && !m.test([...(peek(c, 'meds').c['confirm-taken-dos']?.k || []), peek(c, 'meds').c['confirm-taken-dos']?.d || ''].join()) && !has('recheck', m)) say(n, `${w[0][0].toUpperCase() + w[0].slice(1)} listed, but not under Confirm taken. Missing a dose can cause rebound.`, 'patient', 'meds'); }
    if (kg(f) >= 100 && !cm(f)) say(n, 'No height, so ideal weight and BMI cannot be worked out. Doses use actual weight.', 'case');
    if (hit('m2', 'tiva') && (hit('m2', 'sevo') || hit('m2', 'desflurane'))) say(n, 'TIVA and a volatile are both picked. Keep both only if you mean to mix.', 'plan', 'm2');
    const roc = has('i m2', /\b(roc|rocuronium|vecuronium|cisatracurium|full paralysis)\b/i);
    if (roc && !has('m', /twitch|TOF/i)) say(n, 'Paralytic planned, no twitch monitor.', 'plan', 'm'); if (roc && !has('e', /sugammadex|neostigmine|intubated/i)) say(n, 'Paralytic planned, no reversal in Emergence.', 'plan', 'e');
    const lma = has('a', /\bLMA\b(?! ready| rescue| in reach)/i) && !has('a', /\bETT\b|RAE|NIM/i), risk = has('gi', /GLP-1|gastroparesis|full stomach|active symptoms/i);
    if (lma && risk) say(n, 'LMA with an aspiration risk listed under GI. Confirm with staff.', 'plan', 'a'); if (risk && !has('i', /RSI/i) && !has('ask why recheck', /RSI|full stomach|aspiration|reflux/i)) say(n, 'Aspiration risk listed, but RSI is not planned or asked about.', 'plan', 'i');
    if (has('i', /\bRSI\b/i) && lma) say(n, 'RSI and LMA are both picked.', 'plan', 'a');
    const dex = has('e', /(^|· )dexamethasone/im), dm = has('endo', /\bDM\b|diabet/i); if (dm && dex && !has('p m post e', /glucose/i)) say(n, 'Diabetes + dexamethasone, no glucose check in the plan.', 'plan', 'm'); if (dex && has('e', /skip dexamethasone/i)) say(n, 'Dexamethasone is both picked and skipped.', 'plan', 'e');
    if (has('prior', /malignant hyperthermia/i) && (has('m2', /sevo|desflurane|isoflurane/i) || has('i', /succinyl|\bsux\b|mask induction/i))) say(n, 'Malignant hyperthermia history with a trigger (volatile or succinylcholine) in the plan.', 'plan', 'm2');
    if (has('prior', /pseudocholinesterase/i) && has('i', /succinyl|\bsux\b/i)) say(n, 'Pseudocholinesterase deficiency with succinylcholine in the plan.', 'plan', 'i');
    if (has('meds allergy', /penicillin/i) && has('p', /cefazolin/i)) say(n, 'Penicillin allergy + cefazolin: confirm the reaction and choice.', 'patient', 'allergy');
    if (t.boxes.some(b => b.id === 'allergy' && on(b))) { if (!has('allergy', /\S/) && t.boxes.some(b => b.g === 'patient' && b.id !== 'allergy' && lines(c, b).length)) say(n, 'Allergies are blank. Tap NKDA or list them.', 'patient', 'allergy'); if (hit('allergy', 'nkda') && Object.keys(peek(c, 'allergy').c).length > 1) say(n, 'NKDA and a drug allergy are both ticked.', 'patient', 'allergy'); }
    if (has('meds allergy', /NSAID|aspirin/i) && hit('allergy', 'nsaid-or-aspirin') && (hit('post', 'ketorolac-per-surgeon') || hit('post', 'ibuprofen-if-surgeon-ok'))) say(n, 'NSAID allergy with ketorolac or ibuprofen in the plan.', 'plan', 'post');
    if (hit('neuro', 'narrow-angle-glaucoma') && hit('p', 'scopolamine-patch')) say(n, 'Narrow-angle glaucoma + scopolamine patch: contraindicated on the label.', 'plan', 'p');
    if (hit('endo', 'anticoagulant') && hit('post', 'ketorolac-per-surgeon')) say(n, 'Anticoagulant + ketorolac: more bleeding risk. Confirm with staff.', 'plan', 'post'); if (hit('endo', 'ckd') && (hit('post', 'ketorolac-per-surgeon') || hit('post', 'ibuprofen-if-surgeon-ok'))) say(n, 'Kidney disease with ketorolac or ibuprofen in the plan.', 'plan', 'post');
    if (child(f) && /4 mg|8 mg/.test(['ondansetron', 'dexamethasone'].flatMap(i => peek(c, 'e').c[i]?.k || []).join())) say(n, 'Adult nausea doses are ticked for a child. Check them by weight.', 'plan', 'e');
    const cef = peek(c, 'p').c.cefazolin?.k || []; if (!child(f) && kg(f) >= 120 && cef.includes('2 g') && !cef.includes('3 g')) say(n, 'Cefazolin 2 g at 120 kg or more: the usual dose is 3 g.', 'plan', 'p');
    if (has('m', /MEP/i) && has('m2', /full paralysis/i)) say(n, 'MEP monitoring with full paralysis: the signals need muscle twitches.', 'plan', 'm2'); if (has('m', /MEP/i) && hit('m2', 'sevo')) say(n, 'MEP monitoring with sevo: gas weakens the signals. TIVA is usual.', 'plan', 'm2');
    if (child(f) && has('post', /codeine|tramadol/i) && !hit('post', 'no-codeine-or-tramadol')) say(n, 'Codeine or tramadol in a child: contraindicated under 12, and under 18 after tonsil surgery.', 'plan', 'post');
    if (/asthma|COPD/i.test(tx('pulm').replace(/\b(no|denies)\b[^·\n]*/gi, '')) && !has('ifthen', /wheeze|bronchospasm/i)) say(n, 'Asthma or COPD with no bronchospasm line in If → then.', 'wrap', 'ifthen');
    if (has('a', /NIM/i) && has('m2', /full paralysis/i)) say(n, 'Nerve monitor tube with full paralysis.', 'plan', 'm2');
    if (bmi(f) >= 35 && c.wb === 'a' && Object.values(peek(c, 'i').c).some(x => (x.k || []).some(k => typeof k === 'number'))) say(n, `BMI ${bmi(f).toFixed(0)}: doses use actual weight. Switch to ideal or adjusted if staff prefers.`, 'plan', 'i');
    if (child(f)) say(n, kg(f) ? 'Child: a weight-based emergency box is added to your Quick Reference. Double-check it.' : 'Child: enter the weight so the emergency dose box can fill in.', 'case');
    const seen = {}; for (const b of t.boxes.filter(b => on(b) && b.g === 'end' && !b.mine)) for (const l of lines(c, b)) { const k = l.toLowerCase().replace(/[^a-z0-9]/g, ''); if (seen[k] && seen[k] !== b.label) say(n, `Said twice: "${l}" is in ${seen[k]} and ${b.label}.`, 'wrap', b.id); seen[k] = b.label; }
    const lost = Object.entries(c.v).filter(([k, v]) => k !== 'big' && (v.t || Object.keys(v.c).length) && !t.boxes.some(b => b.id === k && on(b))); if (lost.length) say(n, `${lost.length} filled field${lost.length > 1 ? 's are' : ' is'} hidden by this template and won't print.`, 'patient');
  });
  if (!d.f.date) say('Day', 'No date.', 'case');
  return out;
}

/* ---------- Drawing the form ---------- */
const STEPS = [['case', 'Case'], ['patient', 'Patient'], ['plan', 'Plan'], ['wrap', 'Wrap-up'], ['sheets', 'Sheets']];
const step = () => STEPS.some(s => s[0] === S.ui.step) ? S.ui.step : 'case';
const btn = (a, l, c = '', x = '') => `<button type="button" class="${c}" data-a="${esc(a)}" ${x}>${l}</button>`;
const inp = (b, v, x = '') => `<input data-b="${esc(b)}" id="${esc(b.replace(/[^a-z0-9]+/gi, '-'))}" value="${esc(v)}" autocomplete="off" autocorrect="off" spellcheck="false" ${x}>`;
const fld = (l, h, c = '') => `<label class="f ${c}"><span>${esc(l)}</span>${h}</label>`;
function done(c, b) { return lines(c, b).length > 0; }
function suggest(c, b) { const s = new Set(); for (const [k, to] of window.LINKS) { const [bx, ch, need] = k.split(':'), hit = peek(c, bx).c[ch]; if (!hit || need && !(hit.k || []).includes(need)) continue; for (const x of to.split(' ')) { const [tb, tc, pk] = x.split(':'), p = pk?.replace(/_/g, ' '), q = tb === b.id && b.chips.find(q => q.id === tc), now = q && peek(c, tb).c[tc]; if (q && (!now || p && !(now.k || []).includes(p) && q.o.includes(p))) s.add(p ? tc + ':' + p : tc); } } const a = peek(c, 'a').c; if (b.id === 'a' && a.lma) s.delete('ett'); if (b.id === 'why' && (peek(c, 'i').c.rsi || !a.lma)) s.delete('lma'); if (b.id === 'why' && !peek(c, 'i').c.rsi) s.delete('rsi'); if (b.id === 'm2' && a.lma) s.delete('full-paralysis'); if (b.id === 'e' && (peek(c, 'endo').c['type-2-dm'] || peek(c, 'endo').c['type-1-dm'])) s.delete('dexamethasone'); if (b.id === 'e' && peek(c, 'e').c['stay-intubated']) s.delete('skip-dexamethasone-glucose'); const nr = ponv(c).length, add = (box, id) => { if (b.id === box && !peek(c, box).c[id] && b.chips.some(q => q.id === id)) s.add(id); }; if (c.f.sex && nr) add('e', 'ondansetron'); if (nr > 2) { add('m2', 'tiva'); add('why', 'tiva'); if (!/diabet|\bDM\b/i.test(Object.values(peek(c, 'endo').c).map(x => x.l).join())) add('e', 'dexamethasone'); } if (bmi(c.f) >= 30 && !child(c.f)) add('endo', 'obesity'); const has = (x, y) => peek(c, x).c[y]; if (/fat (graft|transfer)|filler/i.test(c.f.proc || '')) { add('consid', 'fat-embolism-rare'); add('consid', 'light-mask-pressure-over-the-grafts-afte'); } if (peek(c, 'm').c['twitch-on-the-hand-not-the-face']) s.delete('twitch-monitor'); if ((has('pulm', 'osa')?.k || []).some(x => /^(not using CPAP|CPAP nightly)$/.test(x))) s.delete('cpap-at-home'); const lastDose = (peek(c, 'meds').c['confirm-last-dose']?.k || []).join(); for (const [re, id] of [[/anticoag/, 'last-anticoagulant-dose'], [/insulin/, 'last-insulin-dose-and-time'], [/Viagra/, 'last-viagra-cialis'], [/NSAID/, 'last-nsaid-dose']]) if (re.test(lastDose)) s.delete(id);
  const ch = child(c.f), pos = c.f.pos || ''; if (/prone/i.test(pos)) { add('p', 'prone-eyes-face-free-belly-free-arms-pad'); add('a', 'recheck-tube-after-positioning'); } if (/beach/i.test(pos)) add('ifthen', 'low-bp-sitting-up'); if (ch) { add('p', 'parent-present'); add('recheck', 'loose-teeth'); } if (/tonsil|adenoid/i.test(c.f.proc || '') && ch) add('post', 'no-codeine-or-tramadol'); if (has('p', 'scheduled-block') && has('neuro', 'baseline-weakness-or-numbness')) add('p', 'neuro-exam-before-the-block'); if (kg(c.f) >= 100 && !cm(c.f)) add('recheck', 'height-weight-dos'); if (years(c.f) >= 65) add('consid', 'age-65-or-older'); if (/^f/i.test(c.f.sex || '') && !ch && !has('prior', 'ponv-motion-sickness') && !has('prior', 'never-had-anesthesia')) add('recheck', 'ponv-with-past-procedures'); if (/robot|laparoscop/i.test(c.f.proc || '') && nr > 1) add('p', 'aprepitant');
  if (has('post', 'no-ketorolac')) s.delete('ketorolac-per-surgeon'); if (has('neuro', 'narrow-angle-glaucoma')) s.delete('scopolamine-patch'); if (b.id === 'm2' && has('m2', 'no-more-paralytic')) s.delete('full-paralysis');
  if (b.id === 'a' && (a['oral-rae'] || a['nasal-rae'] || a['nim-tube'] || a['small-tube-mlt'])) s.delete('ett'); if (b.id === 'p' && has('p', 'cefazolin') && !(has('p', 'cefazolin').k || []).length && kg(c.f) && !ch) s.add('cefazolin:' + (kg(c.f) >= 120 ? '3 g' : '2 g')); if (b.id === 'e' && has('e', 'lma-out-awake')) s.delete('awake-head-up'); if (b.id === 'goals') return [...s].slice(0, Math.max(0, 2 - lines(c, b).length)); return [...s]; }

/* Nausea risk, the four usual factors. Nonsmoker is assumed unless smoking or vaping is ticked */
function ponv(c) { if (child(c.f)) return []; const P = (b, k) => peek(c, b).c[k], r = []; if (/^f/i.test(c.f.sex || '')) r.push('female'); if (!(P('pulm', 'smoker') && !(P('pulm', 'smoker').k || []).includes('former')) && !P('pulm', 'vapes-nicotine')) r.push('nonsmoker'); if (P('prior', 'ponv-motion-sickness')) r.push('prior PONV'); if ((P('neuro', 'chronic-pain')?.k || []).some(x => /opioid|bupren/.test(x)) || P('post', 'methadone-given') || P('post', 'home-meds-for-pain')) r.push('post-op opioid'); return r; }
/* Taking a suggestion swaps out the option it replaces. Tapping two yourself still keeps both */
const SWAP = { m2: [['sevo', 'desflurane', 'isoflurane', 'tiva']], e: [['awake-head-up', 'smooth-awake-extubation', 'deep-extubation', 'stay-intubated'], ['dexamethasone', 'skip-dexamethasone-glucose']], post: [['ketorolac-per-surgeon', 'no-ketorolac']], a: [['lma', 'ett'], ['vl-first', 'dl-first-vl-backup']], v: [['1-piv', '2-piv', 'large-bore-piv']] };
const longName = b => { if (b.label.length > 2) return ''; const t = b.title.split('·').slice(1).join('·').trim() || b.title; return t[0].toUpperCase() + t.slice(1).toLowerCase(); };
const moreOpen = new Set();
/* Add one suggestion, with its quick pick, and take out the option it replaces */
function takeSug(c, b, s) { const n = s.indexOf(':'), i = n < 0 ? s : s.slice(0, n), pk = n < 0 ? '' : s.slice(n + 1), k = tpl().boxes.find(x => x.id === b)?.chips.find(q => q.id === i), v = val(c, b).c; if (!k) return ''; const tube = b === 'i' && i === 'rsi' ? tubePlan(c) : ''; v[i] ||= { l: k.l, d: '', k: [] }; if (pk && !(v[i].k ||= []).includes(pk)) v[i].k.push(pk); if (b === 'v' && i === '2-piv' && v['large-bore-piv']) { delete v[i]; return ''; } const out = (SWAP[b] || []).filter(g => g.includes(i)).flat().filter(x => x !== i && v[x]); if (!out.length) return tube; const l = out.map(x => v[x].l).join(', '); out.forEach(x => delete v[x]); return `${v[i].l} replaced ${l}`; }
/* RSI needs a tube: swap the LMA plan for one, with the paralytic, monitor and reversal that go with it */
function tubePlan(c) { if (!peek(c, 'a').c.lma) return ''; const put = (b, i, k = []) => { const q = tpl().boxes.find(x => x.id === b)?.chips.find(x => x.id === i); if (q) val(c, b).c[i] ||= { l: q.l, d: '', k }; }, cut = (b, i) => { delete val(c, b).c[i]; }; cut('a', 'lma'); cut('e', 'lma-out-awake'); cut('m2', 'spontaneous-ventilation'); cut('why', 'lma'); cut('goals', 'smooth-lma-on-the-first-try'); put('a', 'ett'); put('i', 'rocuronium'); put('m', 'twitch-monitor'); put('e', 'sugammadex-by-twitches', child(c.f) ? [] : ['2 mg/kg if ≥2']); put('e', 'awake-head-up'); return 'RSI: LMA plan changed to a breathing tube'; }
/* The mg/kg most adults get, only for drugs already ticked without a dose. Lower at 65+, with OSA or with an LMA. Heart failure and aortic stenosis are left for the user */
function usualDoses(c, set) { if (child(c.f)) return ''; const v = peek(c, 'i').c, old = years(c.f) >= 65, osa = peek(c, 'pulm').c.osa || peek(c, 'pulm').c['snores-no-sleep-study'], sick = peek(c, 'cardiac').c['heart-failure'] || peek(c, 'cardiac').c['aortic-stenosis'], lma = peek(c, 'a').c.lma, u = { fentanyl: osa && lma ? [.5] : osa || old || lma ? [.5, 1] : [1], lidocaine: [1], propofol: sick ? null : old ? [1, 1.5] : [2], rocuronium: [v.rsi ? 1.2 : peek(c, 'a').c['nim-tube'] ? .3 : .6] }; const todo = Object.keys(u).filter(k => v[k] && !(v[k].k || []).length && !v[k].d); if (!set) return todo.filter(k => u[k]).map(k => `${v[k].l.toLowerCase()} ${u[k].join('–')} ${k === 'fentanyl' ? 'mcg' : 'mg'}/kg`).join(', '); for (const k of todo) if (u[k]) v[k].k = u[k]; return sick && todo.includes('propofol') ? 'Propofol left for you: heart history' : ''; }
function boxCard(c, b, open) {
  if (edit) return boxEdit(b);
  const v = peek(c, b.id), pick = chosen(c, b), ls = lines(c, b), sug = suggest(c, b), learn = pick.map(i => window.LEARN[b.id + ':' + i]).filter(Boolean);
  const chipB = k => btn(`chip:${b.id}:${k.id}`, `${esc(k.l)}`, 'chip', `aria-pressed="${!!v.c[k.id]}"`);
  return `<section class="box${open ? ' open' : ''}" id="box-${b.id}">
  <button type="button" class="bh" data-a="open:${b.id}" aria-expanded="${open}"><b>${esc(b.label)}${longName(b) ? `<small>${esc(longName(b))}</small>` : ''}</b><span class="sum">${ls.length ? esc(ls.join(' · ')) : open ? '' : sug.length ? `${sug.length} suggested` : 'Nothing yet'}</span><i class="${ls.length ? 'ok' : ''}" aria-hidden="true"></i></button>
  ${open ? `<div class="bb">${b.hint ? `<p class="hint">${esc(b.hint)}</p>` : ''}
    ${sug.length ? `<div class="sug"><span>Suggested for this patient</span><div class="chips">${sug.map(i => { const [id, ...pk] = i.split(':'), k = b.chips.find(q => q.id === id); return btn(`sug:${b.id}:${i}`, '+ ' + esc(k.l + (pk.length ? (b.sep?.trim() === '→' ? ': ' : b.sep || ', ') + pk.join(':') : '')), 'chip dash'); }).join('')}${sug.length > 1 ? btn('sugall:' + b.id, `Add all ${sug.length}`, 'chip all') : ''}</div></div>` : ''}
    <div class="chips">${b.chips.filter(k => !k.more || v.c[k.id] || moreOpen.has(b.id)).map(chipB).join('')}${b.chips.some(k => k.more && !v.c[k.id]) ? btn('morechips:' + b.id, moreOpen.has(b.id) ? 'Fewer options' : `More options (${b.chips.filter(k => k.more && !v.c[k.id]).length})`, 'chip add', `aria-expanded="${moreOpen.has(b.id)}"`) : ''}${pick.filter(i => !b.chips.some(k => k.id === i)).map(i => btn(`chip:${b.id}:${i}`, esc(v.c[i].l), 'chip', 'aria-pressed="true"')).join('')}${btn('addchip:' + b.id, '+ Add option', 'chip add')}</div>
    ${b.id === 'i' ? weightBar(c) + (usualDoses(c) ? `<div class="us">${btn('usual', 'Fill usual doses', 'mini')}<span>${esc(usualDoses(c))}. Check each one.</span></div>` : '') : ''}${b.id === 'e' && c.f.sex && ponv(c).length ? `<p class="hint">Nausea risk ${ponv(c).length} of 4: ${ponv(c).join(', ')}.${ponv(c).length > 2 ? ' High: think TIVA plus two or more agents.' : ''}</p>` : ''}
    ${pick.filter(i => rich(c, b, i)).map(i => detail(c, b, i)).join('')}
    ${pick.some(i => !rich(c, b, i)) ? `<div class="nr"><span>Add details to</span>${pick.filter(i => !rich(c, b, i)).map(i => btn(`note:${b.id}:${i}`, esc(b.chips.find(q => q.id === i)?.l || peek(c, b.id).c[i].l), 'opt')).join('')}</div>` : ''}
    <label class="f"><span>Anything else for ${esc(b.label)} <small>one line each</small></span><textarea data-b="vt:${b.id}" id="vt-${b.id}" rows="1">${esc(v.t)}</textarea></label>
    ${learn.map(l => `<p class="learn"><b>Why it matters</b> ${esc(l[0])}</p>`).join('')}
    <div class="bf">${btn('next:' + b.id, 'Next field', 'solid')}</div></div>` : ''}</section>`;
}
function weightBar(c) {
  const f = c.f, w = kg(f), i = ibw(f); if (child(f)) return `<p class="note">Under 18: the adult mg amounts are off. Options show mg/kg only, so type the dose you confirm.</p>`; if (!w) return `<p class="note">Add the weight on the Case step and each option shows the actual dose.</p>`;
  const big = i && w > i && bmi(f) >= 30, o = [...(big ? [['u', 'By drug']] : []), ['a', `Actual ${g3(w)} kg`], ...(i && w > i ? [['i', `Ideal ${i.toFixed(0)} kg`], ['j', `Adjusted ${(i + .4 * (w - i)).toFixed(0)} kg`]] : [])]; return `<div class="wb" role="group" aria-label="Dosing weight"><span>Dose by</span>${o.map(([k, l]) => btn('wb:' + k, l, 'seg', `aria-pressed="${c.wb === k || (o.length === 1) || (!big && c.wb === 'u' && k === 'a')}"`)).join('')}</div>${big && c.wb === 'u' ? `<p class="hint">${bmi(f) >= 35 ? 'BMI 35 or more: rocuronium by ideal weight, succinylcholine by actual, the rest by adjusted.' : 'BMI 30 to 35: rocuronium and succinylcholine by actual weight, the rest by adjusted.'} Change it if staff prefers.</p>` : ''}${Object.values(peek(c, 'i').c).length ? '<p class="hint">Tap two doses to print a range.</p>' : ''}`;
}
const rich = (c, b, i) => { const k = b.chips.find(q => q.id === i), x = peek(c, b.id).c[i]; return !!(x.d || (x.k || []).length || k?.dose || k?.o.length || S.ui.note === b.id + ':' + i || (b.g === 'patient' && !/^(no |none|denies|nkda|easy|cbc|bmp|ga before|>4|<4)/i.test(k?.l || ''))); };
function detail(c, b, i) {
  const k = b.chips.find(q => q.id === i), x = peek(c, b.id).c[i], ks = x.k || [], dose = k?.dose, opt = (v, l) => btn(`opt:${b.id}:${i}:${typeof v === 'number' ? '#' + v : v}`, l, 'opt', `aria-pressed="${ks.includes(v)}"`);
  return `<div class="det"><b>${esc(k ? k.l : x.l)}</b><div class="opts">${dose ? dose.m.map(m => { const a = child(c.f) ? 0 : amount(c, dose, m); return opt(m, `${a ? `<strong>${g3(a)} ${dose.u}</strong> ` : ''}${g3(m)} ${dose.u}/kg`); }).join('') : ''}${(k?.o || []).map(o => opt(o, esc(o))).join('')}<input data-b="vd:${b.id}:${i}" id="vd-${b.id}-${i}" value="${esc(x.d)}" placeholder="${esc(k?.d ? 'Prints: ' + k.d : dose ? 'or type a dose' : 'meds, severity, date...')}" aria-label="Details for ${esc(k ? k.l : x.l)}" autocomplete="off"></div></div>`;
}
function boxEdit(b) {
  return `<section class="box edit${b.off ? ' off' : ''}" id="box-${b.id}"><div class="eb"><div class="erow">${fld('Field name', inp(`tb:${b.id}:label`, b.label))}${fld('Title on the Case Plan sheet', inp(`tb:${b.id}:title`, b.title))}</div>${fld('Small hint', inp(`tb:${b.id}:hint`, b.hint))}
  <div class="tools">${btn(`mv:${b.id}:-1`, 'Up', 'mini')}${btn(`mv:${b.id}:1`, 'Down', 'mini')}${btn(`hide:${b.id}`, b.off ? 'Show' : 'Hide', 'mini')}${btn(`delbox:${b.id}`, 'Delete', 'mini')}</div>
  <details ${S.ui.ed === b.id ? 'open' : ''} data-ed="${b.id}"><summary>${b.chips.length} options</summary>${b.chips.map(k => `<div class="ce">${inp(`tc:${b.id}:${k.id}:l`, k.l, 'aria-label="Option name" placeholder="Option"')}${k.dose ? `<input disabled value="${k.dose.m.map(m => g3(m)).join(', ')} ${k.dose.u}/kg" aria-label="Dose choices">` : inp(`tc:${b.id}:${k.id}:o`, k.d ?? k.o.join('; '), `aria-label="${k.d ? 'Text it prints' : 'Quick picks, split with ;'}" placeholder="quick picks; split; with ;"`)}${btn(`delchip:${b.id}:${k.id}`, '&times;', 'x', `aria-label="Delete ${esc(k.l)}"`)}</div>`).join('')}${btn('addchip:' + b.id, '+ Add option', 'mini')}</details></div></section>`;
}
const group = (c, g) => { const t = tpl(), bs = t.boxes.filter(b => b.g === g && (edit || on(b))); const open = S.ui.open ?? bs[0]?.id; return bs.map(b => boxCard(c, b, S.ui.all || open === b.id)).join('') + (edit ? `<div class="bf">${btn('addbox:' + g, '+ Add a field', 'solid')}</div>` : ''); };
const heading = (k, d) => edit ? fld('Section heading on the sheet', inp('th:' + k, tpl().heads[k])) : `<h2>${d}</h2>`;
const allBtn = () => edit ? '' : btn('all', S.ui.all ? 'One at a time' : 'Open all', 'mini');

function vCase(c) {
  const t = tpl(), d = day(), f = c.f, F = id => t.fields.find(x => x.id === id), vis = id => { const x = F(id); return x && !x.off; };
  if (edit) return `<div class="hd"><h2>Edit the top of the sheet</h2></div><p class="hint">Rename any label, or untick it to hide it.</p><div class="lab">${[['day', t.day], ['fields', t.fields]].map(([g, l]) => l.map(x => `<div class="le"><input type="checkbox" data-b="tv:${g}:${x.id}" id="tv-${g}-${x.id}" ${x.off ? '' : 'checked'} aria-label="Show ${esc(x.l)}">${inp(`tl:${g}:${x.id}`, x.l, `aria-label="Label"`)}${x.x ? btn(`delf:${x.id}`, '&times;', 'x', 'aria-label="Delete"') : ''}</div>`).join('')).join('')}</div>${btn('addf', '+ Add a patient field', 'solid')}
    ${fld('Write-in line, filled by hand at the bedside (split with commas)', inp('tw', t.writein.join(', ')))}${fld('Heading: big picture', inp('th:big', t.heads.big))}`;
  const F1 = (id, x = '', cls = '') => vis(id) ? fld(F(id).l, inp('cf:' + id, f[id] || '', x), cls) : '';
  const rec = window.PROCS[f.cat]?.find(p => p[0] === f.proc)?.[2], st = { ...window.STARTERS, ...t.starters }, w = kg(f), b = bmi(f), info = [w && lb(f) ? `${g3(w)} kg` : '', b ? `BMI ${b.toFixed(1)}` : '', ibw(f) ? `ideal ${ibw(f).toFixed(0)} kg` : ''].filter(Boolean).join(' · ');
  return `<details class="dayc" ${(S.ui.dayOpen ?? !(d.f.room || d.f.staff)) ? 'open' : ''} data-ed="day"><summary><b>The day</b><span>${esc([mmdd(d.f.date), ...t.day.filter(x => !x.off && d.f[x.id]).map(x => x.l + ' ' + d.f[x.id])].filter(Boolean).join(' · '))}</span></summary><div class="grid">${fld('Date', inp('df:date', d.f.date, 'type="date"'))}${t.day.filter(x => !x.off).map(x => fld(x.l, inp('df:' + x.id, d.f[x.id] || ''))).join('')}${fld('Goal for the day', inp('df:goal', d.f.goal || '', 'placeholder="prints on your copy only"'), 'wide')}</div></details>
  <div class="hd"><h2>Case ${sorted(d).indexOf(c) + 1}</h2><div class="tools">${btn('dup', 'Duplicate', 'mini')}${cases().length > 1 ? btn('delcase', 'Delete', 'mini') : ''}</div></div>
  <p class="hint">Age, sex and procedure only. No names, DOD IDs or birthdays.</p>
  <div class="grid"><div class="f wide pick"><label for="cf-proc"><span>Procedure</span></label>${inp('cf:proc', f.proc || '', 'placeholder="Start typing: cysto, shoulder, thyroid" role="combobox" aria-expanded="false" aria-controls="plist"')}<div id="plist" role="listbox"></div></div>
  ${fld('Type of surgery', `<select data-b="cf:cat" id="cf-cat"><option value="">Pick one</option>${Object.keys(window.PROCS).map(k => `<option ${f.cat === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select>`)}
  ${F1('start', 'type="time"')}${F1('age', 'placeholder="58"')}${vis('sex') ? `<div class="f"><span>${esc(F('sex').l)}</span><div class="segs">${['M', 'F'].map(x => btn('sex:' + x, x, 'seg', `aria-pressed="${f.sex === x}"`)).join('')}</div></div>` : ''}
  ${vis('wt') ? `<div class="f"><label for="cf-wt"><span>${esc(F('wt').l)}</span></label><div class="unit">${inp('cf:wt', f.wt || '', 'inputmode="decimal"')}${btn('unit', lb(f) ? 'lb' : 'kg', 'seg', `aria-label="Unit: ${lb(f) ? 'pounds' : 'kilograms'}. Tap to switch"`)}</div></div>` : ''}${F1('wtn', 'placeholder="Sept 2026"')}${F1('ht', `placeholder="cm, or 5'10"`)}${F1('pos', 'list="posl"')}${F1('surg')}${t.fields.filter(x => x.x && !x.off).map(x => F1(x.id)).join('')}</div><datalist id="posl">${['Supine', 'Lithotomy', 'Prone', 'Lateral', 'Beach chair', 'Steep Trendelenburg', 'Left lateral'].map(p => `<option>${p}</option>`).join('')}</datalist>
  <p class="calc" id="calc" aria-live="polite">${esc(info)}</p>
  <details class="more" data-ed="more" ${S.ui.more ? 'open' : ''}><summary>More boxes for the Case Plan sheet</summary><div class="grid">${['asa', 'npo', 'block', 'hgb', 'cr'].map(k => F1(k)).join('')}</div></details>
  <div class="start"><h3>Usual plan</h3><p class="hint">Picking a surgery adds its usual plan. Change it here, then edit anything in Plan. Weight-based doses stay yours to pick.</p><div class="chips">${Object.entries(st).filter(([k]) => S.ui.allSt || c.st === k || !c.st && rec === k || t.starters[k] || !c.st && !rec && ['ett', 'lma', 'mac'].includes(k)).map(([k, s]) => btn('st:' + k, esc(s.name), 'chip' + (rec === k ? ' rec' : ''), `aria-pressed="${c.st === k}"`)).join('')}${btn('allst', S.ui.allSt ? 'Show fewer' : 'All usual plans', 'chip add')}${btn('savest', 'Save this plan as a new one', 'chip add')}</div></div>`;
}
function vPatient(c) { return `<div class="hd">${heading('patient', 'Patient history')}${allBtn()}</div>${group(c, 'patient')}${edit ? '' : `<section class="bigp"><div class="hd"><h2>One-liner</h2>${btn('autobig', peek(c, 'big').t ? 'Rewrite from history' : 'Edit it', 'mini')}</div><p class="hint">Every condition in one line, the way you would present it. It writes itself from the history until you change it.</p><textarea data-b="vt:big" id="vt-big" rows="3" placeholder="${esc(oneLiner(c))}" aria-label="One-liner">${esc(peek(c, 'big').t)}</textarea></section>`}`; }
function vPlan(c) { return `<div class="hd">${heading('plan', 'Plan')}${allBtn()}</div>${group(c, 'plan')}`; }
function vWrap(c) { return `<div class="hd"><h2>Wrap-up</h2>${allBtn()}</div>${group(c, 'end')}`; }
function learnList() { const o = []; sorted(day()).forEach((c, i) => { for (const b of tpl().boxes) for (const k of chosen(c, b)) { const l = window.LEARN[b.id + ':' + k]; if (l) o.push([i + 1, c.id, chipText(c, { ...b, sep: ', ' }, k, { l: peek(c, b.id).c[k].l }), l]); } const s = window.LEARN['starter:' + c.st]; if (s) o.push([i + 1, c.id, window.STARTERS[c.st].name, s]); }); return o; }
function mineSays() { const p = pr(), r = build(true), g = !p.sec.includes('goals'), n = r.pages.length, c = cases().length, rf = fmt() === 'day' ? r.front ? 'drug reference on the front' : n > Math.ceil(c / (c === 5 || c === 6 ? 3 : 4)) ? 'drug reference on the back' : '' : n > c ? 'drug reference behind each case' : ''; const x = [rf, fmt() === 'day' ? g && 'learning goals' : !p.sec.includes('room') && 'room setup'].filter(Boolean).join(' + '); return (x ? x[0].toUpperCase() + x.slice(1) : 'Your cases') + ` · ${n} page${n > 1 ? 's' : ''}`; }
const calm = h => h !== h.toUpperCase() ? h : h === 'KEY' ? 'Key' : (w => w[0].toUpperCase() + w.slice(1))(h.replace(/[A-Z]{4,}/g, m => m.toLowerCase()));
function whatPrints() {
  const t = tpl(), p = pr(), dayf = fmt() === 'day', kid = cases().some(c => child(c.f)), onRef = new Set(refFor(t, cases()).map(r => r[0]));
  const secs = [['big', 'One-liner'], ['allergy', 'Allergies'], ['patient', 'Patient'], ['plan', 'Plan'], ...t.boxes.filter(b => on(b) && b.g === 'end' && (dayf ? b.day !== 0 : b.side !== null)).map(b => [b.id, b.label]), ...(dayf ? [['writein', 'Write-in line'], ['today', 'Day map']] : [['room', 'Room setup']]), ...(kid ? [['peds', 'Child emergency doses']] : [])];
  const off = secs.filter(([k]) => p.sec.includes(k)), refT = { all: 'full drug reference', auto: 'drug reference matched to my cases', pick: `${onRef.size} of ${t.ref.length} drug boxes`, none: 'no drug reference' }[p.ref], say = (off.length ? 'Leaving out ' + off.map(x => x[1]).join(', ') : 'All sections') + ' · ' + refT;
  return `<details class="wp" data-ed="wp" ${S.ui.wp ? 'open' : ''}><summary><b>What prints</b><span>${esc(say)}</span></summary><div class="wpb">
    <h3>Sections</h3><div class="chips">${secs.map(([k, l]) => btn('sec:' + k, esc(l), 'chip', `aria-pressed="${!p.sec.includes(k)}"`)).join('')}</div>
    <h3>Drug reference <small>your copy only</small></h3><div class="seg2" role="group" aria-label="Drug reference">${[['all', 'All'], ['auto', 'Match my cases'], ['none', 'None']].map(([k, l]) => btn('ref:' + k, l, 'seg', `aria-pressed="${p.ref === k}"`)).join('')}</div>
    <div class="chips">${t.ref.map(([h], i) => btn('rbox:' + i, esc(calm(h)), 'chip sm', `aria-pressed="${onRef.has(h)}"`)).join('')}</div>
    <p class="hint">Saved for next time. Turning something off here never deletes what you typed.${p.ref === 'auto' ? ' Matched from your plans, so check that the boxes you want are ticked.' : ''}</p>${off.length || p.ref !== 'all' ? btn('prall', 'Print everything again', 'mini') : ''}</div></details>`;
}
function vSheets() {
  const ck = checks(), ln = learnList(), dayf = fmt() === 'day';
  return `<div class="hd"><h2>Your plan sheets</h2></div><div class="fmt" role="group" aria-label="Sheet layout">${btn('fmt:day', '<b>Day Sheet</b><span>All cases on one foldable page</span>', 'big', `aria-pressed="${dayf}"`)}${btn('fmt:case', '<b>Case Plan</b><span>One full page per case</span>', 'big', `aria-pressed="${!dayf}"`)}</div>
  ${whatPrints()}
  <div class="outs"><div><b>My copy</b><span>${esc(mineSays())}</span>${btn('save:1', 'Save PDF', 'go')}</div><div><b>For senior or attending</b><span>Cases only, nothing personal</span>${btn('save:0', 'Save PDF', 'go')}</div></div>
  <div class="tools">${framed ? '' : btn('openpdf', 'Open to print', 'mini')}${btn('copytext', 'Copy as text', 'mini')}${btn('pics', 'Save as pictures', 'mini')}${dayf ? btn('room', S.ui.room ? 'Hide empty rows' : 'Leave room to write', 'mini', `aria-pressed="${!!S.ui.room}"`) : ''}</div>
  <p class="hint">Print 2-sided${dayf ? ', flip on short edge. Dotted lines are the folds.' : ', flip on long edge.'}</p><div id="picbox"></div>
  <section class="chk"><h3>${ck.length ? `Plan check: ${ck.length} to look at` : 'Plan check: nothing to fix'}</h3>${ck.map((x, i) => `<button type="button" data-a="fix:${i}"><b>${esc(x.c)}</b> ${esc(x.m)}</button>`).join('')}<p class="hint">Catches common mismatches only, and it cannot see your chart. Compare the schedule, surgeon note, med lists and note dates yourself. It does not replace your staff.</p></section>
  <div class="seg2" role="group" aria-label="Which copy to preview">${btn('pv:1', 'My copy', 'seg', `aria-pressed="${S.ui.pv !== 0}"`)}${btn('pv:0', 'Senior copy', 'seg', `aria-pressed="${S.ui.pv === 0}"`)}</div><div id="mainprev"></div>
  ${ln.length ? `<section class="ll"><h3>Learn from today's cases</h3>${ln.map(([n, cid, name, l]) => `<article><h4>Case ${n} · ${esc(name)}</h4><p>${esc(l[0])}</p><p class="src">${esc(l[1] ? 'Source: ' + l[1] : 'Standard teaching, no source checked yet')}${l[2] ? ` · Read: ${esc(l[2])}` : ''}</p></article>`).join('')}<p class="hint">Written in our own words as study notes. Chapter numbers change by edition, so look for the title.</p></section>` : ''}`;
}
function tabs() { const cs = sorted(day()), c = cur(); $('#cases').innerHTML = cs.map((x, i) => btn('case:' + x.id, `<b>${i + 1}</b><span>${esc([x.f.start, x.f.proc || 'New case'].filter(Boolean).join(' '))}</span>`, 'ct', `aria-pressed="${x === c}"`)).join('') + btn('addcase', '+ Case', 'ct plus'); }
function nav() { $('#steps').innerHTML = STEPS.map(([k, l]) => btn('step:' + k, l, 'st', step() === k ? 'aria-current="step"' : '')).join(''); const i = STEPS.findIndex(s => s[0] === step()); $('#bar').innerHTML = (i ? btn('step:' + STEPS[i - 1][0], 'Back', 'bk') : '') + (i < STEPS.length - 1 ? btn('step:' + STEPS[i + 1][0], 'Next: ' + STEPS[i + 1][1], 'nx') : '') + (i < STEPS.length - 1 ? btn('create', 'Create my plan sheets', 'go') : btn('save:1', 'Save my PDF', 'go')); }
function render(focus) {
  const c = cur(), a = document.activeElement?.id, y = scrollY; S.ui.c = c.id;
  document.body.classList.toggle('editing', edit); $('#tname').textContent = 'Template: ' + tpl().name; $('#edit').textContent = edit ? 'Done editing' : 'Edit fields'; $('#edit').setAttribute('aria-pressed', edit);
  $('#exnote').hidden = !day().ex; const td = new Date(), old = !day().ex && day().f.date && day().f.date < `${td.getFullYear()}-${pad(td.getMonth() + 1)}-${pad(td.getDate())}` && S.ui.oldNo !== S.cur; $('#old').hidden = !old; if (old) $('#oldt').textContent = `This is your ${mmdd(day().f.date)} plan.`; $('#upd').hidden = !(S.active !== 'shared' && (tpl().base || 0) < SHARED.v && S.ui.updNo !== SHARED.v);
  tabs(); nav(); $('#form').innerHTML = (edit ? `<p class="ednote">Editing <b>${esc(tpl().name)}</b>. Changes save as you go, and your plans keep their text.</p>` : '') + ({ case: vCase, patient: vPatient, plan: vPlan, wrap: vWrap, sheets: vSheets }[step()])(c);
  document.body.dataset.step = step(); $$('textarea', $('#form')).forEach(grow); scrollTo(0, y); const el = document.getElementById(focus || a); if (el && el !== document.activeElement) el.focus({ preventScroll: true }); draw();
}
const rebox = id => { const b = tpl().boxes.find(x => x.id === id), el = $('#box-' + id); if (!b || !el) return render(); const a = document.activeElement?.dataset?.a; el.outerHTML = boxCard(cur(), b, true); $$('textarea', $('#box-' + id)).forEach(grow); if (a) $$('#box-' + id + ' [data-a]').find(x => x.dataset.a === a)?.focus({ preventScroll: true }); };
const grow = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
let drawT; const drawSoon = () => { clearTimeout(drawT); drawT = setTimeout(draw, 220); };
function draw() {
  clearTimeout(drawT); const main = $('#mainprev'), side = $('#side'), wide = matchMedia('(min-width:1080px)').matches; if (!main && !wide) return;
  const r = build(S.ui.pv !== 0), nz = Math.min(...r.sizes), warn = nz < 6 ? `<p class="warn">Text shrank to ${nz.toFixed(1)} pt to fit. Trim the longest case.</p>` : '';
  const h = warn + r.pages.map((p, i) => `<button type="button" class="sheet" data-a="zoom:${i}" aria-label="Page ${i + 1}, tap to zoom">${SHEETS.svg(p)}</button>`).join('');
  if (main) main.innerHTML = h; side.innerHTML = wide && !main ? h : '';
}
function status() { const el = $('#stat'); if (el) el.textContent = !store && !cloud ? 'Not saving: this browser\u2019s storage is blocked or full. Save your PDF before you leave.' : cloud ? 'Saved to your private space, on all your devices' : 'Saved in this browser only'; }
let toastT; function toast(m, u) { const t = $('#toast'); t.innerHTML = `<span>${esc(m)}</span>${u ? btn('undo', 'Undo') : ''}`; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), u ? 5000 : 3000); }

/* ---------- Changing the template ---------- */
function mine() { if (S.active !== 'shared') return tpl(); const t = clone(SHARED); t.id = 't' + uid(); t.base = SHARED.v; t.name = 'My template'; let n = 2; while (Object.values(S.tpls).some(x => x.name === t.name)) t.name = 'My template ' + n++; S.tpls[t.id] = t; S.active = t.id; toast('Saved as your own template: ' + t.name); return t; }
const tbox = id => mine().boxes.find(b => b.id === id);
function mergeShared() { const t = mine(); let n = 0; SHARED.boxes.forEach((b, i) => { const m = t.boxes.find(x => x.id === b.id); if (!m) { if (!t.rm.includes(b.id)) { t.boxes.splice(Math.min(i, t.boxes.length), 0, clone(b)); n++; } } else for (const k of b.chips) if (!m.chips.some(x => x.id === k.id) && !t.rm.includes(b.id + ':' + k.id)) { m.chips.push(clone(k)); n++; } }); for (const [k, s] of Object.entries(SHARED.starters)) if (!t.starters[k]) { t.starters[k] = clone(s); n++; } t.ref = clone(SHARED.ref); t.base = SHARED.v; return n; }

/* ---------- Dialogs ---------- */
const dlg = $('#dlg'); let dlgKind = '';
function open(kind, html) { dlgKind = kind; $('#dbody').innerHTML = html; if (!dlg.open) dlg.showModal(); $('#dbody').scrollTop = 0; }
const ask = (q, a, l) => open('ask', `<h2>${esc(q)}</h2><div class="tools">${btn(a, l, 'go')}${btn('close', 'Cancel', 'mini')}</div>`);
const prompt1 = (q, a, l, ph = '', v = '') => { open('ask', `<h2>${esc(q)}</h2><form data-f="${esc(a)}"><input id="ans" value="${esc(v)}" placeholder="${esc(ph)}" aria-label="${esc(q)}" autocomplete="off"><div class="tools"><button class="go">${esc(l)}</button>${btn('close', 'Cancel', 'mini')}</div></form>`); $('#ans').focus(); };
function library(q = '', by = S.ui.by || 'date') {
  S.ui.by = by; const rows = Object.values(S.days).filter(d => d.cases.some(c => c.f.proc) || d.id === S.cur).flatMap(d => sorted(d).map((c, i) => ({ d, c, i, cat: c.f.cat || 'No type picked', staff: d.f.staff || 'No staff listed' }))).filter(r => !q || [mmdd(r.d.f.date), r.c.f.proc, r.cat, r.staff, r.c.f.surg, peek(r.c, 'big').t].join(' ').toLowerCase().includes(q.toLowerCase())).sort((a, b) => (b.d.f.date || '').localeCompare(a.d.f.date || '') || a.i - b.i);
  const gs = {}; for (const r of rows) (gs[by === 'cat' ? r.cat : by === 'staff' ? r.staff : (r.d.f.date ? new Date(r.d.f.date + 'T12:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : 'No date') + '\u0000' + r.d.id] ||= []).push(r);
  const list = Object.entries(gs).map(([k, rs]) => `<section class="lg"><div class="hd"><h3>${esc(k.split('\u0000')[0])}</h3>${by === 'date' ? `<div class="tools">${btn('day:' + rs[0].d.id, rs[0].d.id === S.cur ? 'Open now' : 'Open day', 'mini')}${btn('delday:' + rs[0].d.id, 'Delete', 'mini')}</div>` : ''}</div>${rs.map(r => `<div class="lr"><button type="button" data-a="goto:${r.d.id}:${r.c.id}"><b>${esc(r.c.f.proc || 'New case')}</b><span>${esc([(r.c.f.age || '') + (r.c.f.sex || ''), by === 'date' ? r.cat : mmdd(r.d.f.date), r.d.f.staff ? 'Staff ' + r.d.f.staff : ''].filter(Boolean).join(' · '))}</span></button>${btn(`reuse:${r.d.id}:${r.c.id}`, 'Reuse plan', 'mini')}</div>`).join('')}</section>`).join('');
  if (dlgKind === 'lib' && dlg.open && $('#llist')) { $('#llist').innerHTML = list || '<p class="hint">No match.</p>'; $$('[data-a^="by:"]', dlg).forEach(b => b.setAttribute('aria-pressed', b.dataset.a === 'by:' + by)); return; }
  open('lib', `<div class="hd"><h2>My plans</h2>${btn('newday', '+ New day', 'go')}</div><input id="lq" type="search" placeholder="Search surgery, staff, condition" aria-label="Search plans" value="${esc(q)}"><div class="seg2" role="group" aria-label="Group by">${[['date', 'By date'], ['cat', 'By type'], ['staff', 'By staff']].map(([k, l]) => btn('by:' + k, l, 'seg', `aria-pressed="${by === k}"`)).join('')}</div><div id="llist">${list || '<p class="hint">Nothing saved yet.</p>'}</div><div class="tools">${btn('backup', 'Back up everything', 'mini')}<label class="mini fileb">Restore a backup<input type="file" id="fback" accept=".json,application/json,text/plain"></label>${btn('example', 'See an example day', 'mini')}</div><p class="hint">${cloud ? 'Your plans sync privately to your own Claude account. Other people with this link cannot see them.' : 'Your plans stay in this browser on this device. Nobody else can see them. Back up to move them.' + (/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone ? ' Safari can clear them if you do not visit for a week, so add this page to your Home Screen.' : '')}</p>`);
}
function templates() {
  const t = tpl(), all = [SHARED, ...Object.values(S.tpls)], room = t.room.map(r => r[0] + ': ' + r[1]).join('\n'), ref = t.ref.map(([h, l]) => '# ' + h + '\n' + l.join('\n')).join('\n\n');
  open('tpl', `<h2>Templates</h2><p class="hint">A template is the field names, options, room setup and Quick Reference. It never holds patient info.</p>${all.map(x => `<div class="lr"><button type="button" data-a="use:${x.id}" aria-pressed="${x.id === t.id}"><b>${esc(x.name)}</b><span>${x.id === 'shared' ? 'Shared with everyone who has this link' : 'Yours'}${x.id === t.id ? ' · in use' : ''}</span></button></div>`).join('')}
  <div class="tools">${btn('editmode', 'Edit fields and options', 'go')}${btn('copytpl', 'Make a copy', 'mini')}${t.id !== 'shared' ? btn('rentpl', 'Rename', 'mini') + btn('deltpl', 'Delete', 'mini') : ''}</div>
  ${owner && t.id !== 'shared' ? `<section class="pub"><h3>Publish for everyone</h3><p>Makes <b>${esc(t.name)}</b> the shared template on this link. People who made their own keep it and get offered your update.</p>${btn('pubask', 'Publish my template', 'go')}</section>` : ''}
  <h3>Share this template</h3><div class="tools">${webLink ? btn('linktpl', 'Copy a link', 'mini') : ''}${btn('codetpl', 'Copy template code', 'mini')}${SITE_SRC ? btn('sitecopy', 'Download this app with my template', 'mini') : ''}</div>
  <h3>Use someone else's</h3><form data-f="import"><textarea id="ans" rows="2" placeholder="Paste a template code here" aria-label="Template code"></textarea><div class="tools"><button class="mini">Add template</button></div></form>
  <details><summary>Room setup checklist</summary><p class="hint">One per line, as Name: details. Prints on your Case Plan copy.</p><textarea data-b="troom" id="troom" rows="8" aria-label="Room setup">${esc(room)}</textarea></details>
  <details><summary>Quick Reference page</summary><p class="hint">A line starting with # is a box title. Start a line with spaces to indent it. If you change a dose, check it against a source first.</p><textarea data-b="tref" id="tref" rows="14" aria-label="Quick Reference">${esc(ref)}</textarea></details>`);
}
const about = () => open('about', `<h2>About this tool</h2><p>Fill in your cases, tap <b>Create my plan sheets</b>, and get a Day Sheet or Case Plan as a PDF. No account needed.</p><p><b>Privacy.</b> ${cloud ? 'Your plans are kept in your private Claude storage and in this browser.' : 'What you type stays in this browser.'} Use age, sex and procedure only. Never enter names, DOD IDs, birthdays or record numbers.</p><p><b>Doses.</b> Dose buttons do the arithmetic from the standard ranges on the Quick Reference page. They are not orders. Confirm with your staff and check concentrations in Pyxis.</p><p><b>Checked Dec 28, 2026</b> against FDA labels, ASA, AHA/ACC, ADA, MHAUS, ASRA, ANZCA and Resuscitation Council UK. Learning notes with no source listed are standard teaching that still needs checking. <b>Not yet reviewed by a staff anesthesiologist.</b></p><p><b>Status.</b> Resident-made and unofficial. Not a product of any hospital, service or program.</p>`);

/* ---------- Saving files ---------- */
let dl = null, owner = false, art = null, cloud = null; const framed = window.self !== window.top, webLink = !framed && /^https?:$/.test(location.protocol);
async function saveFile(name, data, type) {
  if (dl) { try { await dl.save({ filename: name, data }); toast('Saved ' + name); return true; } catch (e) { if (e?.code === 'declined') return false; if (e?.code === 'rate_limited') { toast('One moment, then try again.'); return false; } return null; } }
  if (framed) return null;
  if (type === 'application/pdf' && matchMedia('(pointer:coarse)').matches && navigator.canShare) { const f = new File([data], name, { type }); if (navigator.canShare({ files: [f] })) try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e?.name === 'AbortError') return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast('Saved ' + name); return true;
}
async function savePdf(m) { const r = build(m), n = fname(m), b = SHEETS.pdf(r.pages, n.slice(0, -4)); if (await saveFile(n, b, 'application/pdf') === null) { pictures(m); toast('This view cannot save PDFs, so here are the pages as pictures.'); } }
function pictures(m = S.ui.pv !== 0) {
  if (step() !== 'sheets') { S.ui.step = 'sheets'; render(); }
  $('#picbox').innerHTML = `<p class="hint"><b>Press and hold</b> a page (or right-click) and choose Save. They print at full size.</p>` + build(m).pages.map((p, i) => `<img alt="Page ${i + 1}" src="${SHEETS.canvas(p, 3).toDataURL('image/png')}">`).join(''); $('#picbox').scrollIntoView({ block: 'start' });
}
async function copy(s, ok) { try { await navigator.clipboard.writeText(s); toast(ok); } catch { open('copy', `<h2>Copy this</h2><textarea id="ans" rows="10" readonly>${esc(s)}</textarea>`); $('#ans').select(); } }
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
async function pack(t) { const x = clone(t); delete x.ts; delete x.rm; for (const k of ['ref', 'room']) if (JSON.stringify(x[k]) === JSON.stringify(window.SHARED_DEFAULT[k])) delete x[k]; const std = norm(window.SHARED_DEFAULT).boxes; x.boxes = x.boxes.map(b => std.some(q => q.id === b.id && JSON.stringify(q) === JSON.stringify(b)) ? { id: b.id, same: 1 } : b); for (const b of x.boxes) for (const c of b.chips || []) if (!c.o.length) delete c.o; const raw = new TextEncoder().encode(JSON.stringify(x)); if (!window.CompressionStream) return 'MAP0.' + b64(raw); return 'MAP1.' + b64(new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())); }
async function unpack(s) { const m = String(s).trim().match(/MAP([01])\.([\w-]+)/); if (!m) throw 0; const u = Uint8Array.from(atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); const txt = m[1] === '0' ? new TextDecoder().decode(u) : await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); if (txt.length > 2e6) throw 0; const o = JSON.parse(txt); if (!Array.isArray(o.boxes)) throw 0; o.boxes = o.boxes.map(b => b?.same ? window.SHARED_DEFAULT.boxes.find(q => q.id === b.id) : b).filter(Boolean); return norm(o); }
function addTpl(t) { mark(); t.id = 't' + uid(); t.base = SHARED.v; t.ts = Date.now(); S.tpls[t.id] = t; S.active = t.id; save('tpl'); render(); toast('Using template: ' + t.name, 1); }
const dayFromTpl = t => { const x = clone(t); delete x.ts; delete x.base; x.rm = []; x.id = 'shared'; x.v = SHARED.v + 1; return x; };

/* ---------- Actions ---------- */
const A = {
  step: s => { S.ui.step = s; S.ui.open = undefined; render(); persist(); scrollTo(0, 0); }, create: () => { A.step('sheets'); }, undo, close: () => dlg.close(),
  case: id => { S.ui.c = id; S.ui.open = undefined; render(); }, addcase: () => { mark(); const c = newCase(); c.f.surg = cur().f.surg || ''; cases().push(c); S.ui.c = c.id; S.ui.step = 'case'; save(); render('cf-proc'); },
  dup: () => { mark(); const c = clone(cur()); c.id = uid(); c.f.start = ''; cases().push(c); S.ui.c = c.id; save(); render(); toast('Case copied', 1); }, delcase: () => { mark(); const i = cases().indexOf(cur()); cases().splice(i, 1); S.ui.c = cases()[Math.max(0, i - 1)].id; save(); render(); toast('Case deleted', 1); },
  sex: x => { mark(); cur().f.sex = cur().f.sex === x ? '' : x; save(); render(); }, wb: k => { mark(); cur().wb = k; save(); rebox('i'); },
  open: id => { S.ui.all = false; S.ui.open = (S.ui.open ?? tpl().boxes.find(b => on(b) && b.g === { patient: 'patient', plan: 'plan', wrap: 'end' }[step()])?.id) === id ? null : id; if (S.ui.open === null) S.ui.open = '-'; const y = $('#box-' + id).getBoundingClientRect().top; render(); scrollBy(0, $('#box-' + id).getBoundingClientRect().top - y); }, all: () => { S.ui.all = !S.ui.all; render(); },
  next: id => { const g = tpl().boxes.find(b => b.id === id).g, bs = tpl().boxes.filter(b => b.g === g && on(b)), n = bs[bs.findIndex(b => b.id === id) + 1]; if (n) { S.ui.all = false; S.ui.open = n.id; render(); const el = $('#box-' + n.id); scrollTo(0, scrollY + el.getBoundingClientRect().top - $('#stick').offsetHeight - 10); $('.bh', el).focus({ preventScroll: true }); } else if (step() === 'patient') { S.ui.open = '-'; render('vt-big'); $('#vt-big').scrollIntoView({ block: 'center' }); } else A.step(step() === 'plan' ? 'wrap' : 'sheets'); },
  chip: (b, i) => { mark(); const v = val(cur(), b), k = tpl().boxes.find(x => x.id === b)?.chips.find(q => q.id === i); if (v.c[i]) delete v.c[i]; else v.c[i] = { l: k?.l || i, d: '', k: [] }; save(); rebox(b); }, opt: (b, i, ...r) => { mark(); let o = r.join(':'); if (o[0] === '#') o = +o.slice(1); const x = val(cur(), b).c[i]; x.k = x.k || []; x.k = x.k.includes(o) ? x.k.filter(q => q !== o) : [...x.k, o]; save(); rebox(b); },
  sug: (b, ...r) => { mark(); const out = takeSug(cur(), b, r.join(':')); save(); rebox(b); if (out) toast(out, 1); },
  sugall: b => { mark(); const c = cur(), bx = tpl().boxes.find(x => x.id === b), out = []; for (const i of suggest(c, bx)) { if (suggest(c, bx).includes(i)) { const o = takeSug(c, b, i); if (o) out.push(o); } } save(); rebox(b); if (out.length) toast(out.join('. '), 1); },
  morechips: b => { moreOpen.has(b) ? moreOpen.delete(b) : moreOpen.add(b); rebox(b); },
  usual: () => { mark(); const c = cur(), left = usualDoses(c, 1); save(); rebox('i'); if (left) toast(left, 1); },
  note: (b, i) => { S.ui.note = b + ':' + i; rebox(b); $('#vd-' + b + '-' + i)?.focus(); },
  addchip: b => prompt1('New option', 'addchip:' + b, 'Add', 'what the button should say'), delchip: (b, i) => { mark(); const t = mine(), x = t.boxes.find(q => q.id === b); x.chips = x.chips.filter(k => k.id !== i); t.rm.push(b + ':' + i); S.ui.ed = b; save('tpl'); render(); toast('Option deleted', 1); },
  addbox: g => prompt1('New field', 'addbox:' + g, 'Add', 'field name'), delbox: b => { mark(); const t = mine(); t.boxes = t.boxes.filter(x => x.id !== b); t.rm.push(b); save('tpl'); render(); toast('Field deleted', 1); }, hide: b => { mark(); const x = tbox(b); if (x.off) delete x.off; else x.off = 1; save('tpl'); render(); },
  mv: (b, n) => { mark(); const t = mine(), x = t.boxes.find(q => q.id === b), same = t.boxes.filter(q => q.g === x.g), o = same[same.indexOf(x) + +n]; if (!o) return; const i = t.boxes.indexOf(x), j = t.boxes.indexOf(o); t.boxes[i] = o; t.boxes[j] = x; save('tpl'); render(); $('#box-' + b).scrollIntoView({ block: 'center' }); },
  addf: () => prompt1('New patient field', 'addf', 'Add', 'e.g. Code status'), delf: id => { mark(); const t = mine(); t.fields = t.fields.filter(f => f.id !== id); save('tpl'); render(); },
  editmode: () => { dlg.close(); edit = true; if (step() === 'sheets') S.ui.step = 'patient'; render(); }, edit: () => { edit = !edit; if (edit && step() === 'sheets') S.ui.step = 'patient'; render(); scrollTo(0, 0); },
  allst: () => { S.ui.allSt = !S.ui.allSt; render(); }, st: k => { mark(); const c = cur(); if (c.st === k) { c.st = ''; save(); return render(); } if (autoSt?.c === c.id && autoSt.j === planJson(c)) for (const x of tpl().boxes) if (x.g !== 'patient') delete c.v[x.id]; const b = window.STARTERS[k], t = tpl(); if (b) for (const [bx, ids] of Object.entries(b.c)) { const x = t.boxes.find(q => q.id === bx); if (!x) continue; const v = val(c, bx); for (const q of ids) { const [i, pk] = q.split('~'), ch = x.chips.find(q => q.id === i); if (ch && !v.c[i]) v.c[i] = { l: ch.l, d: '', k: child(c.f) ? [] : i === 'cefazolin' && kg(c.f) ? [kg(c.f) >= 120 ? '3 g' : '2 g'] : pk ? pk.split(';').filter(p => ch.o.includes(p)) : [] }; } } else for (const [bx, s] of Object.entries(t.starters[k].v)) { const v = val(c, bx); v.c = { ...clone(s.c), ...v.c }; if (s.t && !v.t) v.t = s.t; } c.st = k; save(); render(); toast(`Usual plan added: ${(b || t.starters[k]).name}`, 1); autoSt = { c: c.id, j: planJson(c) }; },
  savest: () => prompt1('Name this usual plan', 'savest', 'Save', 'e.g. TIVA sinus case', cur().f.proc || ''),
  autobig: () => { mark(); const s = oneLiner(cur()); val(cur(), 'big').t = s; save(); render('vt-big'); if (!s) toast('Tick some history first.'); },
  sec: k => { const o = pr().sec; setPr({ sec: o.includes(k) ? o.filter(x => x !== k) : [...o, k] }); }, ref: k => setPr({ ref: k }), prall: () => setPr({ ref: 'all', sec: [], off: [] }),
  rbox: i => { const t = tpl(), h = t.ref[+i][0], now = new Set(refFor(t, cases()).map(r => r[0])); now.has(h) ? now.delete(h) : now.add(h); const off = t.ref.map(r => r[0]).filter(x => !now.has(x)); setPr({ ref: !off.length ? 'all' : now.size ? 'pick' : 'none', off }); },
  fmt: k => { S.ui.fmt = k; persist(); render(); }, pv: n => { S.ui.pv = +n; render(); }, room: () => { S.ui.room = !S.ui.room; render(); }, save: n => savePdf(n === '1'), pics: () => pictures(), copytext: () => copy(asText(S.ui.pv !== 0), 'Copied. Paste it into your message.'),
  fix: i => { const x = checks()[+i]; if (!x) return; const m = x.c.match(/Case (\d+)/); if (m) S.ui.c = sorted(day())[+m[1] - 1].id; S.ui.step = x.step; S.ui.all = false; S.ui.open = x.box; render(); const el = x.box && $('#box-' + x.box); el ? scrollTo(0, scrollY + el.getBoundingClientRect().top - $('#stick').offsetHeight - 10) : scrollTo(0, 0); },
  zoom: i => { const p = build(S.ui.pv !== 0).pages[+i]; open('zoom', `<div class="zoom">${SHEETS.svg(p)}</div>`); dlg.classList.add('wide'); },
  lib: () => library(), by: k => library($('#lq').value, k), day: id => { S.cur = id; S.ui.c = null; S.ui.step = 'case'; dlg.close(); render(); persist(); }, goto: (d, c) => { S.cur = d; S.ui.c = c; S.ui.step = 'case'; dlg.close(); render(); persist(); }, newday: () => { mark(); const d = newDay(day()); S.days[d.id] = d; S.cur = d.id; S.ui.c = null; S.ui.step = 'case'; S.ui.dayOpen = undefined; dlg.close(); save(); render(); },
  delday: id => ask('Delete this day and its cases?', 'delday2:' + id, 'Delete'), delday2: id => { mark(); delete S.days[id]; S.del['day-' + id] = Date.now(); dirty.add('day-' + id); if (!Object.keys(S.days).length) { const d = newDay(); S.days[d.id] = d; } if (!S.days[S.cur]) { S.cur = Object.keys(S.days)[0]; S.ui.c = null; } persist(); render(); library(); toast('Day deleted', 1); },
  reuse: (d, c) => { mark(); const o = S.days[d].cases.find(x => x.id === c), n = newCase(), t = tpl(); n.f = { proc: o.f.proc || '', cat: o.f.cat || '', pos: o.f.pos || '', surg: o.f.surg || '' }; n.st = o.st; for (const b of t.boxes) if (b.g !== 'patient' && b.id !== 'recheck' && o.v[b.id]) n.v[b.id] = clone(o.v[b.id]); const e = cases().find(x => !x.f.proc && !Object.values(x.v).some(v => v.t || Object.keys(v.c).length)); if (e) cases()[cases().indexOf(e)] = n; else cases().push(n); S.ui.c = n.id; S.ui.step = 'case'; dlg.close(); save(); render(); toast('Plan reused. Patient fields are blank.', 1); },
  backup: () => { const s = JSON.stringify({ map: 1, days: S.days, tpls: S.tpls, active: S.active }); saveFile('My Anesthesia Plan backup.json', s, 'application/json').then(r => r === null && copy(s, 'Backup copied. Paste it into a note.')); },
  example: () => { mark(); const e = clone(window.EXAMPLE), d = newDay(); d.ex = 1; d.f = { ...d.f, ...e.f }; d.cases = e.cases.map(x => { const v = {}; for (const [k, b] of Object.entries(x.v)) { v[k] = { t: b.t || '', c: {} }; for (const [i, q] of Object.entries(b.c || {})) v[k].c[i] = { l: SHARED.boxes.find(z => z.id === k)?.chips.find(z => z.id === i)?.l || i, d: q.d || '', k: (q.k || []).filter(Boolean).map(z => /^[\d.]+$/.test(z) && SHARED.boxes.find(y => y.id === k)?.chips.find(y => y.id === i)?.dose ? +z : z) }; } return { id: uid(), f: x.f, wb: 'a', st: x.st, v }; }); S.days[d.id] = d; S.cur = d.id; S.ui.c = null; S.ui.step = 'case'; if (dlg.open) dlg.close(); save(); render(); },
  exout: () => { mark(); const id = S.cur; delete S.days[id]; S.del['day-' + id] = Date.now(); dirty.add('day-' + id); const e = Object.values(S.days).sort((a, b) => b.ts - a.ts)[0] || newDay(); S.days[e.id] = e; S.cur = e.id; S.ui.c = null; S.ui.step = 'case'; save(); render(); },
  tpls: () => templates(), use: id => { mark(); S.active = id; persist(); render(); templates(); }, copytpl: () => { mark(); const t = clone(tpl()); t.id = 't' + uid(); t.name = 'Copy of ' + t.name; t.base = SHARED.v; S.tpls[t.id] = t; S.active = t.id; save('tpl'); render(); templates(); }, rentpl: () => prompt1('Rename template', 'rentpl', 'Save', '', tpl().name), deltpl: () => ask(`Delete "${tpl().name}"?`, 'deltpl2', 'Delete'), deltpl2: () => { mark(); const id = S.active; delete S.tpls[id]; S.del['tpl-' + id] = Date.now(); dirty.add('tpl-' + id); S.active = 'shared'; persist(); render(); templates(); toast('Template deleted', 1); },
  codetpl: async () => copy(await pack(tpl()), 'Template code copied. They paste it under Templates.'), linktpl: async () => copy(location.href.split('#')[0] + '#t=' + await pack(tpl()), 'Link copied. It opens this site with your template.'),
  sitecopy: () => { const j = JSON.stringify(dayFromTpl(tpl())).replace(/</g, '\\u003c'), tag = '<script type="application/json" id="shared-template">', i = SITE_SRC.indexOf(tag), e = SITE_SRC.indexOf('<\/script>', i); saveFile('my-anesthesia-plan.html', SITE_SRC.slice(0, i) + tag + j + SITE_SRC.slice(e), 'text/html'); },
  updsee: () => { mark(); const n = mergeShared(); save('tpl'); render(); toast(n ? `Added ${n} new fields or options to yours` : 'You already have everything', 1); }, updno: () => { S.ui.updNo = SHARED.v; persist(); render(); },
  pubask: () => ask('Publish this template to everyone who has the link?', 'pub', 'Publish'), pub: async () => { persist(); const t = dayFromTpl(tpl()), old = S.active; dlg.close(); toast('Publishing...'); try { S.active = 'shared'; persist(); await art.publish(window.PAGE(JSON.stringify(t).replace(/</g, '\\u003c'))); } catch (e) { S.active = old; persist(); toast(e?.code === 'conflict' ? 'The page changed meanwhile. It will reload; publish again.' : 'Could not publish. Nothing changed.'); } },
  oldno: () => { S.ui.oldNo = S.cur; persist(); render(); }, unit: () => { mark(); const f = cur().f; f.wtu = f.wtu === 'lb' ? '' : 'lb'; f.wt = String(f.wt || '').replace(/[^\d.,]/g, ''); save(); render('cf-wt'); }, openpdf: () => { const r = build(true), u = URL.createObjectURL(SHEETS.pdf(r.pages, fname(true).slice(0, -4))); const w = window.open(u, '_blank'); if (!w) savePdf(true); setTimeout(() => URL.revokeObjectURL(u), 120000); },
  about, other: () => { closeList(); $('#cf-cat').focus(); }
};
const FORMS = {
  addchip: (v, b) => { mark(); const x = tbox(b), k = parseChip(v); while (x.chips.some(q => q.id === k.id)) k.id = 'c' + uid(); x.chips.push(k); S.ui.ed = b; if (!edit) val(cur(), b).c[k.id] = { l: k.l, d: '', k: [] }; save('tpl'); save(); render(); },
  addbox: (v, g) => { mark(); const t = mine(), id = 'f' + uid(), b = { id, g, label: v, title: v.toUpperCase(), hint: '', chips: [], ...(g === 'end' ? { list: 1, side: 'L', mark: '•' } : {}) }; let i = -1; t.boxes.forEach((x, j) => { if (x.g === g) i = j; }); t.boxes.splice(i + 1, 0, b); S.ui.ed = id; save('tpl'); render(); $('#box-' + id).scrollIntoView({ block: 'center' }); },
  addf: v => { mark(); mine().fields.push({ id: 'x' + uid(), l: v, x: 1 }); save('tpl'); render(); }, rentpl: v => { mark(); mine().name = v; save('tpl'); render(); templates(); return 1; },
  savest: v => { mark(); const c = cur(), t = mine(), k = 's' + uid(), o = {}; for (const b of t.boxes) if (b.g !== 'patient' && b.id !== 'recheck' && !b.mine && c.v[b.id]) { o[b.id] = clone(c.v[b.id]); for (const q of Object.values(o[b.id].c)) if (q.d && /\d/.test(q.d)) q.d = ''; } t.starters[k] = { name: v, v: normV(o) }; c.st = k; save('tpl'); save(); render(); toast('Saved to your usual plans', 1); },
  import: async v => { try { addTpl(await unpack(v)); } catch { toast('That code did not work. Copy the whole thing and try again.'); return 1; } }
};
function closeList() { const l = $('#plist'); if (l) { l.innerHTML = ''; l.classList.remove('on'); $('#cf-proc').setAttribute('aria-expanded', 'false'); } }
/* Picking a surgery adds its usual plan, but only while the plan is untouched */
let autoSt = null; const planJson = c => JSON.stringify(tpl().boxes.filter(b => b.g !== 'patient').map(b => [b.id, peek(c, b.id)]));
function autoPlan(c, k) { const own = autoSt?.c === c.id && autoSt.j === planJson(c), empty = tpl().boxes.every(b => b.g === 'patient' || !lines(c, b).length); if (own) { for (const b of tpl().boxes) if (b.g !== 'patient') delete c.v[b.id]; c.st = ''; } if (k && (own || empty) && c.st !== k) { A.st(k); past.pop(); undoBtn(); } }
function procList() {
  const q = ($('#cf-proc').value || '').toLowerCase().trim(), cat = cur().f.cat, l = $('#plist'), ws = q.split(/\s+/).filter(Boolean), h = []; let n = 0; const own = {}; for (const d of Object.values(S.days)) for (const c of d.cases) if (c.f.cat && c.f.proc && c !== cur()) (own[c.f.cat] ||= new Set()).add(c.f.proc);
  for (const [k, ps] of Object.entries(window.PROCS)) { if (!q && cat && k !== cat) continue; const all = [...ps, ...[...(own[k] || [])].filter(p => !ps.some(x => x[0] === p)).map(p => [p])], m = all.map((p, i) => [p, i]).filter(([p]) => ws.every(w => (p[0] + ' ' + k).toLowerCase().includes(w))); if (!m.length) continue; h.push(`<h5>${esc(k)}</h5>` + m.slice(0, q ? 5 : cat ? 14 : 3).map(([p]) => { n++; return `<button type="button" role="option" data-a="proc:${esc(k.replace(/:/g, ''))}:0" data-p="${esc(p[0])}" data-k="${esc(k)}">${esc(p[0])}</button>`; }).join('')); }
  l.innerHTML = h.join('') + (q ? `<button type="button" data-a="other">Other: keep "${esc($('#cf-proc').value.trim())}" and pick the type</button>` : ''); l.classList.add('on'); $('#cf-proc').setAttribute('aria-expanded', 'true');
}

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const dc = e.target.closest('.dayc > summary'); if (dc) S.ui.dayOpen = !dc.parentElement.open;
  const b = e.target.closest('[data-a]'); if (!b) { if (!e.target.closest('.pick')) closeList(); return; } const [k, ...r] = b.dataset.a.split(':');
  if (k === 'proc') { mark(); const c = cur(), o = window.PROCS[b.dataset.k]?.find(p => p[0] === b.dataset.p); c.f.proc = b.dataset.p; c.f.cat = b.dataset.k; if (o?.[1] && (!c.f.pos || autoSt?.pos === c.f.pos)) { c.f.pos = o[1]; } autoPlan(c, o?.[2]); if (autoSt) autoSt.pos = c.f.pos; save(); render('cf-start'); return; }
  A[k]?.(...r);
});
let typing = null;
document.addEventListener('focusin', e => { typing = null; if (e.target.id === 'cf-proc') { procList(); const y = e.target.getBoundingClientRect().top; if (innerWidth < 700 && y > 240) scrollBy(0, y - 170); } });
document.addEventListener('input', e => {
  const el = e.target, b = el.dataset.b; if (el.id === 'lq') return library(el.value); if (!b) return; if (typing !== b) { mark(); typing = b; } if (el.tagName === 'TEXTAREA') grow(el);
  const [k, x, y, z] = b.split(':'), v = el.value;
  if (k === 'df') { day().f[x] = v; save(); } else if (k === 'cf') { cur().f[x] = v; save(); if (x === 'proc') { procList(); tabs(); } if (['wt', 'ht', 'age'].includes(x)) { const f = cur().f, bm = bmi(f), i = ibw(f); $('#calc').textContent = [lb(f) && kg(f) ? g3(kg(f)) + ' kg' : '', bm ? 'BMI ' + bm.toFixed(1) : '', i ? `ideal ${i.toFixed(0)} kg` : ''].filter(Boolean).join(' · '); } }
  else if (k === 'vt') { val(cur(), x).t = v; save(); sum(x); } else if (k === 'vd') { val(cur(), x).c[y].d = v; save(); sum(x); }
  else { const was = S.active; const t = mine(); if (k === 'tb') t.boxes.find(q => q.id === x)[y] = v; else if (k === 'tc') { const c = t.boxes.find(q => q.id === x).chips.find(q => q.id === y); if (z === 'l') c.l = v; else if (c.d !== undefined) c.d = v; else c.o = v.split(';').map(s => s.trim()).filter(Boolean); } else if (k === 'th') t.heads[x] = v; else if (k === 'tl') t[x].find(q => q.id === y).l = v; else if (k === 'tv') { const f = t[x].find(q => q.id === y); if (el.checked) delete f.off; else f.off = 1; } else if (k === 'tw') t.writein = v.split(',').map(s => s.trim()).filter(Boolean).slice(0, 8); else if (k === 'troom') t.room = v.split('\n').filter(s => s.trim()).map(s => { const i = s.indexOf(':'); return i < 0 ? [s.trim(), ''] : [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }); else if (k === 'tref') { t.ref = []; for (const l of v.split('\n')) { if (/^#/.test(l)) t.ref.push([l.replace(/^#\s*/, ''), []]); else if (l.trim() && t.ref.length) t.ref[t.ref.length - 1][1].push(l.replace(/\s+$/, '')); } } save('tpl'); if (was !== S.active) $('#tname').textContent = 'Template: ' + t.name; }
});
const sum = id => { const el = $('#box-' + id + ' .sum'), b = tpl().boxes.find(q => q.id === id); if (el && b) { const l = lines(cur(), b); el.textContent = l.join(' · '); $('#box-' + id + ' .bh i').className = l.length ? 'ok' : ''; } };
document.addEventListener('change', async e => { const el = e.target; if (el.dataset.b === 'cf:start') { tabs(); $('#form h2').textContent = 'Case ' + (sorted(day()).indexOf(cur()) + 1); } if (el.id === 'fback' && el.files[0]) { try { const o = JSON.parse(await el.files[0].text()); if (!o.map) throw 0; mark(); for (const [k, d] of Object.entries(o.days || {})) if (okId(k)) { const n = normDay(d, k); if (!S.days[k] || S.days[k].ts < n.ts) { S.days[k] = n; dirty.add('day-' + k); } } for (const [k, t] of Object.entries(o.tpls || {})) if (okId(k) && !S.tpls[k]) { S.tpls[k] = { ...norm(t), id: k, ts: Date.now() }; dirty.add('tpl-' + k); } persist(); render(); dlgKind = ''; library(); toast('Backup restored', 1); } catch { toast('That file is not a backup from this app.'); } } });
document.addEventListener('submit', async e => { e.preventDefault(); const f = e.target.dataset.f; if (!f) return; const [k, ...r] = f.split(':'), v = $('#ans', e.target).value.trim(); if (!v) return; if (k !== 'import') dlg.close(); if (!await FORMS[k](v, ...r) && k === 'import') dlg.close(); });
document.addEventListener('toggle', e => { const k = e.target.dataset?.ed; if (!k) return; if (k === 'more') S.ui.more = e.target.open; else if (k === 'wp') S.ui.wp = e.target.open; else if (e.target.open) S.ui.ed = k; $$('textarea', e.target).forEach(grow); }, true);
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'z' && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { e.preventDefault(); undo(); } if (e.key === 'Escape') closeList(); if (e.target.id === 'cf-proc' && e.key === 'ArrowDown') { e.preventDefault(); $('#plist button')?.focus(); } else if (e.target.closest?.('#plist') && /Arrow(Up|Down)/.test(e.key)) { e.preventDefault(); const l = $$('#plist button'), i = l.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1); (l[i] || $('#cf-proc')).focus(); } });
dlg.addEventListener('close', () => { dlg.classList.remove('wide'); dlgKind = ''; }); dlg.addEventListener('click', e => e.target === dlg && dlg.close());
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; draw(); } });

/* Same app open in another tab: take its changes instead of overwriting them */
addEventListener('storage', e => { if (e.key !== KEY || !e.newValue || typing && !document.hidden) return; try { const ui = S.ui, c = S.cur; boot(JSON.parse(e.newValue)); if (S.days[c]) S.cur = c; S.ui = { ...S.ui, ...ui }; past.length = 0; undoBtn(); render(); } catch { } });
if (window.SINGLE_FILE && !framed) { navigator.storage?.persist?.().catch(() => { }); if (location.protocol === 'https:') navigator.serviceWorker?.register('sw.js').catch(() => { }); }

/* ---------- Private sync, only when opened inside Claude by someone signed in ---------- */
let pushing = false, col = null;
async function cloudPush() { if (!col || pushing || !dirty.size) return; pushing = true; try { while (dirty.size) { const id = [...dirty][0]; dirty.delete(id); const day = id.startsWith('day-'), o = (day ? S.days : S.tpls)[id.slice(4)]; if (o?.ex) continue; await col.doc(id).set(o ? { ts: o.ts || 1, j: JSON.stringify(o, slim) } : { ts: S.del[id] || Date.now(), del: true }); } cloud = true; } catch (e) { if (e?.code !== 'unavailable' && e?.code !== 'resource_exhausted') { col = null; cloud = null; } } pushing = false; status(); }
function pull(snap) {
  let ch = false; const seen = new Set(), busy = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
  for (const d of snap.docs) { const x = d.data(), id = d.id, isDay = id.startsWith('day-'), k = id.slice(4), m = isDay ? S.days : S.tpls; if (!okId(k)) continue; seen.add(id); if (x.del) { if (m[k] && (m[k].ts || 1) < x.ts) { delete m[k]; ch = true; } continue; } if ((S.del[id] || 0) > x.ts) { dirty.add(id); continue; } if (!m[k] || (m[k].ts || 1) < x.ts) { if (busy && isDay && k === S.cur) continue; try { const o = JSON.parse(x.j); m[k] = isDay ? normDay(o, k) : { ...norm(o), id: k, ts: x.ts }; ch = true; } catch { } } else if ((m[k].ts || 1) > x.ts) dirty.add(id); }
  if (!snap.metadata.fromCache) { for (const k in S.days) if (!seen.has('day-' + k) && S.days[k].cases.some(c => c.f.proc)) dirty.add('day-' + k); for (const k in S.tpls) if (!seen.has('tpl-' + k)) dirty.add('tpl-' + k); }
  if (!S.days[S.cur]) S.cur = Object.keys(S.days)[0] || (d => (S.days[d.id] = d).id)(newDay()); if (!S.tpls[S.active]) S.active = 'shared'; if (ch) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } if (!busy) render(); } cloudPush();
}
async function inClaude() {
  if (!window.claude?.use) return; const use = n => window.claude.use(n).catch(() => null);
  use('downloads').then(x => { dl = x; });
  const [db, user, a] = await Promise.all([use('db'), use('user'), use('artifact')]); art = a; owner = !!a && !!(await user?.isOwner?.().catch(() => false));
  const id = await user?.id?.().catch(() => null); if (!db || !id) return; col = db.collection('data/users/' + id); col.onSnapshot(s => { if (!s.metadata.fromCache) { cloud = true; status(); } pull(s); }, () => { col = null; cloud = null; status(); });
}

/* ---------- Start ---------- */
const css = document.createElement('style'); css.textContent = Object.entries(window.UIFONTS).map(([w, b]) => `@font-face{font-family:Atkinson;font-weight:${w};src:url(data:font/woff2;base64,${b})}`).join('') + `@font-face{font-family:SheetC;src:url(data:font/ttf;base64,${window.FONTS.C.b64})}@font-face{font-family:SheetCB;src:url(data:font/ttf;base64,${window.FONTS.CB.b64})}`; document.head.append(css); document.fonts?.load('10px SheetC'); document.fonts?.load('10px SheetCB');
function start(hot) {
  boot(hot?.S || saved); if (S.active === 'shared') S.seen = SHARED.v; render(); status(); undoBtn(); inClaude();
  const m = location.hash.match(/^#t=(MAP[01]\.[\w-]+)/); if (m) { history.replaceState(null, '', location.pathname + location.search); unpack(m[1]).then(t => { window.PENDING = t; open('ask', `<h2>Use the template "${esc(t.name)}"?</h2><p>Someone shared it with you. It adds to your templates and changes none of your plans. Doses and options in it are theirs, so check them.</p><div class="tools">${btn('take', 'Use this template', 'go')}${btn('close', 'No thanks', 'mini')}</div>`); }).catch(() => toast('That template link is broken. Ask for a new one.')); }
}
A.take = () => { dlg.close(); addTpl(window.PENDING); };
window.claude?.hot?.snapshot?.(() => ({ S }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
window.__map = { get tpl() { return tpl; }, suggest: (c, id) => suggest(c, tpl().boxes.find(b => b.id === id)), usualDoses, oneLiner, LINKS: window.LINKS,  get S() { return S; }, model, asText, checks, build, norm, pack, unpack, SHARED, peds };
}
