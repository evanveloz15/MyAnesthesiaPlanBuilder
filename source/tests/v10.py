import sys,base64
from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;ENG=sys.argv[2] if len(sys.argv)>2 else 'chromium';SH='shots' in sys.argv
n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:900])
with sync_playwright() as p:
    b=p.webkit.launch() if ENG=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    cx=b.new_context(viewport={'width':W,'height':844},device_scale_factor=2);pg=cx.new_page();J=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.set_default_timeout(6000)
    def shot(k):
        if SH: pg.screenshot(path=f'/tmp/s10-{W}-{k}.png',full_page=True)
    def fit(k):
        r=J("[...document.querySelectorAll('#form button,#form select,#form input:not([type=hidden]),#form textarea,dialog[open] li,dialog[open] summary')].filter(e=>e.offsetParent&&!/(^| )(i|pm)( |$)/.test(e.className)).filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1||r.left<-1||e.tagName=='BUTTON'&&e.scrollWidth>e.clientWidth+1}).map(e=>e.dataset.a||e.id||e.textContent.slice(0,30))");ok('fits: '+k,not r and J("document.documentElement.scrollWidth<=innerWidth"),r)
    L=lambda i:J("i=>{const m=__map,t=m.tpl().boxes.find(b=>b.id===i).title;return m.model().cases[0].boxes.find(b=>b.title===t)?.l||[]}",i)
    V="__map.S.days[__map.S.cur].cases[0]"
    pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);pg.click('[data-a=fresh]');pg.click('[data-a=agree]');pg.keyboard.press('Escape')
    pg.click('#steps [data-a="step:case"]');pg.fill('#cf-proc','lap chole');pg.click('#plist button >> nth=0')
    pg.fill('#cf-age','58');pg.click('[data-a="sex:F"]');pg.fill('#cf-wt','80');pg.fill('#cf-ht','165');pg.click('[data-a="asa:II"]');pg.press('#cf-ht','Tab')
    pg.click('[data-a=posq]');ok('position to confirm is kept',J(V+".f.posq")=='1');shot('case');fit('case')
    # assessment
    pg.click('#steps [data-a="step:patient"]');pg.click('[data-a="help:mets"]');ok('METs classes explained','flight of stairs' in pg.inner_text('.mets .help'));shot('mets');pg.click('[data-a="mets:mid"]');ok('METs saved',any('>4 METs' in x for x in L('cardiac')),L('cardiac'))
    if not pg.locator('#box-cardiac .bb').count():pg.click('[data-a="open:cardiac"]')
    ok('METs not offered twice',pg.locator('#box-cardiac [data-a="chip:cardiac:gt-4-mets"]').count()==0)
    pg.click('[data-a="chip:cardiac:htn"]');pg.click('[data-a="opt:cardiac:htn:not on medication"]');pg.select_option('#wh-cardiac-htn','2 months ago');ok('HTN, not on medication, with a date','not on medication (2 months ago)' in ' '.join(L('cardiac')),L('cardiac'));fit('cardiac');shot('cardiac')
    pg.click('[data-a="open:labs"]');pg.click('[data-a="chip:labs:cbc-normal"]');pg.select_option('#labw','2 weeks ago');pg.click('[data-a="chip:labs:bmp-normal"]');ok('one date for all labs',L('labs')==['CBC normal (2 weeks ago) · BMP normal (2 weeks ago)'],L('labs'))
    pg.select_option('#wh-labs-bmp-normal','yesterday');ok('one lab can differ','BMP normal (yesterday)' in L('labs')[0] and 'CBC normal (2 weeks ago)' in L('labs')[0],L('labs'));fit('labs');shot('labs')
    pg.click('[data-a="open:airway"]');pg.click('[data-a=examon]');pg.select_option('#ex-src','Day of surgery');pg.select_option('#ex-mp','II');pg.select_option('#ex-lung','Clear bilaterally')
    # plan
    pg.click('#steps [data-a="step:plan"]')
    if not pg.locator('#box-v .bb').count():pg.click('[data-a="open:v"]')
    pg.click('[data-a="ivs:L"]');pg.select_option('#cf-ivp','Forearm');ok('PIV side and site print','PIV site: left forearm' in L('v'),L('v'));fit('v');shot('v')
    pg.click('[data-a="open:a"]');ok('three airway plans by default',any(x=='Airway plan A: DL · B: VL · C: LMA' for x in L('a')),L('a'));pg.select_option('#cf-awc-s','Two-hand mask + OPA');ok('third plan editable',any('C: Two-hand mask + OPA' in x for x in L('a')),L('a'))
    pg.select_option('#cf-awb-s','__');pg.fill('#cf-awb','Intubating LMA');pg.press('#cf-awb','Tab');ok('own airway text',any('B: Intubating LMA' in x for x in L('a')),L('a'))
    pg.click('[data-a="opt:a:ett:7.0"]') if pg.locator('[data-a="opt:a:ett:7.0"]').count() else (pg.click('[data-a="note:a:ett"]'),pg.click('[data-a="opt:a:ett:7.0"]'))
    pg.click('[data-a="opt:a:ett:7.5"]');ok('two sizes use a slash','ETT 7.0 / 7.5' in ' '.join(L('a')),L('a'))
    pg.click('[data-a="chip:a:lma"]');pg.click('[data-a="mk:or:a:lma"]');pg.click('[data-a="mk:or:a:ett"]');ok('either one, decide on the day','LMA / ETT 7.0 / 7.5 (decide day of surgery)' in ' '.join(L('a')),L('a'));fit('a');shot('a')
    pg.click('[data-a="open:e"]');ok('dexamethasone has no preselected dose','Dexamethasone' in ' '.join(L('e')) and '10 mg' not in ' '.join(L('e')),L('e'));pg.click('[data-a="opt:e:dexamethasone:4 mg"]');ok('one dose at a time','Dexamethasone 4 mg' in ' '.join(L('e')) and '10 mg' not in ' '.join(L('e')),L('e'))
    pg.fill('#vd-e-dexamethasone','6 mg');pg.press('#vd-e-dexamethasone','Tab');ok('typed dose replaces the picked one','Dexamethasone 6 mg' in ' '.join(L('e')) and '4 mg, 6' not in ' '.join(L('e')),L('e'));ok('picked dose looks off',pg.locator('[data-a^="opt:e:dexamethasone"][aria-pressed=true]').count()==0)
    pg.click('[data-a="opt:e:dexamethasone:10 mg"]');ok('picking again clears the typed dose','Dexamethasone 10 mg' in ' '.join(L('e')) and '10 mg, 6' not in ' '.join(L('e')),L('e'))
    pg.click('[data-a="chip:e:dexmedetomidine"]');pg.click('[data-a="opt:e:dexmedetomidine:#0.5"]');ok('dexmedetomidine dose','40 mcg (0.5 mcg/kg) over 10 min' in ' '.join(L('e')) or 'mcg/kg' in ' '.join(L('e')) and 'over 10 min' in ' '.join(L('e')),L('e'))
    pg.click('[data-a="chip:e:nitrous"]');pg.click('[data-a="opt:e:nitrous:70%"]');pg.click('[data-a="mk:pm:e:nitrous"]');ok('± prints','± Nitrous oxide for washout 70%' in ' '.join(L('e')),L('e'));pg.click('[data-a="tip:chip:e:nitrous"]');ok('nitrous explained','Avoid with pneumothorax' in pg.inner_text('#tipbox'));pg.keyboard.press('Escape');fit('e');shot('e')
    pg.click('[data-a="open:p"]');pg.click('[data-a="chip:p:midazolam"]');pg.click('[data-a="opt:p:midazolam:1–2 mg"]');t=' '.join(L('p'));pg.click('[data-a="mk:pm:p:midazolam"]');t2=' '.join(L('p'));ok('± midazolam can be made firm','± midazolam' in t and 'Midazolam 1–2 mg' in t2 and '±' not in t2,(t,t2));pg.click('[data-a="mk:pm:p:midazolam"]');ok('and back','± midazolam' in ' '.join(L('p')),L('p'))
    pg.click('[data-a="open:post"]')
    if not pg.locator('[data-a="opt:post:ketorolac-per-surgeon:15 mg"]').count():
        if not pg.locator('[data-a="note:post:ketorolac-per-surgeon"]').count():pg.click('[data-a="chip:post:ketorolac-per-surgeon"]')
    pg.click('[data-a="opt:post:ketorolac-per-surgeon:15 mg"]');ok('ketorolac prints the dose only','Ketorolac per surgeon, 15 mg' in ' '.join(L('post')) and '65' not in ' '.join(L('post')),L('post'));pg.click('[data-a="tip:chip:post:ketorolac-per-surgeon"]');ok('reason sits behind the i','65 or older' in pg.inner_text('#tipbox'));pg.keyboard.press('Escape')
    pg.click('[data-a=refview]');ok('reference opens',pg.locator('.rv').count()>15);pg.fill('#refq','propofol');ok('reference search',0<pg.locator('.rv:visible').count()<10,pg.locator('.rv:visible').count());fit('reference');shot('ref') if 0 else None
    if SH:pg.screenshot(path=f'/tmp/s10-{W}-ref.png')
    pg.click('#dclose')
    q=L('ask');ok('open questions go to the attending list',any('Position (Supine): confirm with surgeon' in x for x in q) and any('Considering: Nitrous' in x for x in q) and any(' vs ' in x for x in q),q)
    # note
    pg.click('#steps [data-a="step:wrap"]');t=pg.input_value('#cern');print(t);ok('note order',t.index('SCHEDULED PROCEDURE')<t.index('HISTORY OF PRESENT')<t.index('PULMONARY')<t.index('METS')<t.index('ANESTHESIA HISTORY')<t.index('PHYSICAL EXAM')<t.index('ASSESSMENT/PLAN'))
    ok('nothing made up','PULMONARY: _\n' in t and 'Risks discussed: _\n' in t and t.rstrip().endswith('_') is False or 'Heart: _\n' in t);ok('filled from the plan','ASA: II' in t and 'Emergency: No' in t and 'Mallampati: II' in t and 'METS: 4–10' in t)
    pg.click('[data-a=cernfill]');t=pg.input_value('#cern');ok('one tap fills blank history','PULMONARY: None documented per chart review' in t and 'Heart: _\n' in t);pg.select_option('#cf-risk','With patient, questions answered');pg.wait_for_timeout(80);ok('note follows a menu','Risks discussed: With patient' in pg.input_value('#cern'))
    pg.select_option('#cf-npo-s','Since midnight');pg.wait_for_timeout(80);ok('NPO in the note','NPO: Since midnight' in pg.input_value('#cern'));fit('review');shot('wrap')
    J("()=>{window.__c='';navigator.clipboard.writeText=async s=>{window.__c=s}}") ;pg.click('[data-a="cerncopy:all"]');pg.wait_for_timeout(100);ok('copy gives the whole note',J("window.__c")==pg.input_value('#cern'),J("window.__c")[:100])
    # survives a reload
    a=L('a'),L('labs'),L('v'),L('e');pg.wait_for_timeout(500);pg.reload();pg.wait_for_timeout(400);ok('kept after reload',a==(L('a'),L('labs'),L('v'),L('e')),L('a'))
    J("()=>{__map.S.ui.fmt='day'}")
    for f in ('day','case'):
        J(f"__map.S.ui.fmt='{f}'");d=J("async()=>{const r=__map.build(true);const b=SHEETS.pdf(r.pages,'x');const a=new Uint8Array(await b.arrayBuffer());let s='';for(const c of a)s+=String.fromCharCode(c);return btoa(s)}");open(f'/tmp/v10-{f}.pdf','wb').write(base64.b64decode(d))
    ok('no errors',not er,er);b.close()
print('fails',n[0])
