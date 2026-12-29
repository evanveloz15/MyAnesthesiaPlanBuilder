"""Make the PDFs from a JSON file, without tapping through the form. Same engine as the website.
   python3 make.py day.json outdir        (needs: pip playwright + chromium or webkit)
   day.json: {"f": {"date":"2026-01-05","room":"4","staff":"","senior":"","intern":"","goal":""},
              "cases": [{"f": {"proc":"","start":"07:30","age":"","sex":"M","wt":"","ht":"","pos":"","surg":"","asa":""},
                         "allergy":"NKDA", "cardiac":"HTN: on ACEi/ARB\\n>4 METs", "v":"1 PIV", ... one key per box id, one line per bullet}]}
   Patient boxes: "Condition: med" prints the condition in bold with the med beside it. Leave "big" out and nothing prints there.
   Box ids: big allergy airway cardiac pulm gi endo neuro meds prior labs | v p m i a m2 e post | ifthen consid recheck ask why goals
   De-identified only: age, sex, procedure. Keep day.json out of this public repo."""
import sys, json, base64, os
from playwright.sync_api import sync_playwright
src = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), *(['..', 'index.html'] if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')) else ['dist', 'site', 'index.html'])))
day = json.load(open(sys.argv[1])); out = sys.argv[2] if len(sys.argv) > 2 else '.'; os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    try: b = p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None, args=['--no-sandbox'])
    except Exception: b = p.webkit.launch()
    pg = b.new_page(); pg.goto('file://' + src); pg.wait_for_timeout(400)
    r = pg.evaluate("""async D => { const S = __map.S, d = S.days[S.cur], ids = new Set(['big', ...__map.tpl().boxes.map(b => b.id)]), bad = [];
      S.ui.pr = { ref: 'all', off: [], sec: [], date: true }; d.f = { ...d.f, ...D.f }; d.cases = D.cases.map((c, i) => { const v = {}; for (const [k, t] of Object.entries(c)) { if (k === 'f') continue; if (!ids.has(k)) { bad.push(k); continue; } v[k] = { t: Array.isArray(t) ? t.join('\\n') : String(t), c: {} }; } return { id: 'm' + i, wb: 'a', st: '', f: c.f, v }; });
      const b64 = async x => { const a = new Uint8Array(await x.arrayBuffer()); let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.subarray(i, i + 8192)); return btoa(s); }, o = {};
      for (const [n, m] of [['Print', true], ['for Senior', false]]) { const q = __map.build(m); o[n] = await b64(SHEETS.pdf(q.pages, 'Day Sheet')); o.fit = q.fit; }
      return { o, bad, checks: __map.checks().map(x => x.c + ': ' + x.m) }; }""", day)
    mmdd = '-'.join(day['f'].get('date', '').split('-')[1:]) or 'undated'
    for n in ('Print', 'for Senior'): open(os.path.join(out, f'Day Sheet {mmdd} {n}.pdf'), 'wb').write(base64.b64decode(r['o'][n]))
    print('text size', r['o']['fit']['s'], '| layout', r['o']['fit']['mode'], '| unknown boxes', r['bad']); print('\n'.join(r['checks'])); b.close()
