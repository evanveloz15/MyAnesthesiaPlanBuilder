import sys
from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;ENG=sys.argv[2] if len(sys.argv)>2 else 'chromium';n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:700])
UA={'ios':'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1','android':'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 Chrome/143.0 Mobile Safari/537.36'}
EPIC="""PRE-ANESTHESIA EVALUATION
Procedure: ***
HPI: ***

Past Medical History
CV: ***
Resp: ***
GI/Hepatic: ***
Renal: ***
Endo: ***
Neuro/Psych: ***
Functional capacity: ***
Prior anesthesia complications: ***
Allergies: ***

Physical Exam
Mallampati: ***   TMD: ***   Mouth opening: ***
Heart: ***
Lungs: ***

Assessment and Plan
ASA Class: ***
Anesthetic plan: ***
Monitors: ***
Post-op pain: ***
Favorite color: ***"""
with sync_playwright() as p:
    b=p.webkit.launch() if ENG=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    cx=b.new_context(viewport={'width':W,'height':844});pg=cx.new_page();J=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.set_default_timeout(6000)
    def fit(k):
        r=J("[...document.querySelectorAll('dialog[open] *, #form button, #form select')].filter(e=>e.offsetParent&&!/(^| )(i|pm)( |$)/.test(e.className)).filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1||e.tagName=='BUTTON'&&e.scrollWidth>e.clientWidth+1}).map(e=>e.dataset.a||e.id||e.tagName+e.textContent.slice(0,20))");ok('fits: '+k,not r,r)
    F='http://127.0.0.1:8123/dist/site/index.html'
    pg.goto(F);pg.wait_for_timeout(300);pg.click('[data-a=fresh]');pg.click('[data-a=agree]');pg.keyboard.press('Escape')
    pg.fill('#cf-proc','lap chole');pg.click('#plist button >> nth=0');pg.fill('#cf-age','58');pg.click('[data-a="sex:M"]');pg.click('[data-a="asa:III"]');pg.press('#cf-age','Tab')
    pg.click('#steps [data-a="step:patient"]');pg.click('[data-a="mets:lt"]');pg.click('[data-a="open:cardiac"]');pg.click('[data-a="chip:cardiac:htn"]')
    pg.click('#steps [data-a="step:wrap"]');t=pg.input_value('#cern');ok('standard note, Cerner blanks','HEENT: _\n' in t and 'CARDIOVASCULAR: HTN' in t and 'ASA: III' in t,t);ok('no obstetric line for a man','OBSTETRIC' not in t);pg.click('[data-fold=cern] > summary') if not J("document.querySelector('[data-fold=cern]').open") else 0;ok('tells which key','F3' in pg.inner_text('#cernb'));fit('note')
    pg.click('[data-a=noteadd]');fit('add a format');pg.screenshot(path=f'/tmp/s12-{W}-add.png');pg.fill('#nname','County General');pg.select_option('#nsys','epic');pg.fill('#nt',EPIC);pg.click('[data-a=notematch]');m=pg.input_value('#nt');print(m)
    for k in ('Procedure: {procedure}','HPI: {summary}','CV: {cardiac}','Resp: {pulm}','GI/Hepatic: {gi}','Renal: {gu}','Neuro/Psych: {neuro}','Functional capacity: {mets}','Prior anesthesia complications: {anes_hx}','Allergies: {allergies}','Mallampati: {mallampati}','TMD: {tmd}','Mouth opening: {mouth_opening}','ASA Class: {asa}','Anesthetic plan: {anesthesia}','Monitors: {monitors}','Post-op pain: {postop}'): ok('matched '+k,k in m)
    ok('unknown heading left alone','Favorite color: ***' in m)
    pg.evaluate("()=>{const t=document.querySelector('#nt');t.focus();t.setSelectionRange(t.value.length,t.value.length)}");pg.select_option('#nins','position');ok('insert at the cursor',pg.input_value('#nt').endswith('{position}'));pg.screenshot(path=f'/tmp/s12-{W}-edit.png')
    pg.click('[data-a=notesave]');pg.wait_for_timeout(100);t=pg.input_value('#cern');ok('own format used','CV: HTN' in t and 'ASA Class: III' in t and 'Resp: ***' in t and 'Functional capacity: <4 (poor)' in t,t);ok('Epic key','F2' in pg.inner_text('#cernb'));fit('own note')
    J("()=>{window.__c='';navigator.clipboard.writeText=async s=>{window.__c=s}}");pg.click('[data-a="cerncopy:hx"]');pg.wait_for_timeout(60);h=J('__c');pg.click('[data-a="cerncopy:ap"]');pg.wait_for_timeout(60);a=J('__c');ok('parts split at the exam','CV: HTN' in h and 'Mallampati' not in h and a.startswith('Physical Exam'),(h[-80:],a[:80]))
    pg.click('[data-a=noteedit]');pg.click('[data-a=notecode]');pg.wait_for_timeout(80);code=J('__c');ok('shared code',code.startswith('NOTE1.'));pg.check('#nk');pg.click('[data-a=notesave]');pg.wait_for_timeout(100);t=pg.input_value('#cern');ok('blank lines can be left out','Resp:' not in t and 'CV: HTN' in t,t)
    pg.click('[data-a=noteadd]');pg.click('dialog details summary');pg.fill('#ncode',code);pg.click('[data-a=noteload]');ok('code loads',pg.input_value('#nname')=='County General' and '{cardiac}' in pg.input_value('#nt'));pg.click('#dclose')
    pg.select_option('#nsel','std');pg.wait_for_timeout(80);ok('switch back','HEENT: _' in pg.input_value('#cern'))
    pg.click('#steps [data-a="step:sheets"]');pg.click('[data-a^="cernc:"]');pg.wait_for_timeout(80);ok('one tap from Sheets','CARDIOVASCULAR: HTN' in J('__c'));fit('sheets');pg.wait_for_timeout(400);pg.reload();pg.wait_for_timeout(300);ok('formats kept',J("__map.S.ui.notes?.length")==1)
    ok('no errors',not er,er)
    for k,ua in UA.items():
        c2=b.new_context(viewport={'width':W,'height':844},user_agent=ua,**({'is_mobile':True,'has_touch':True} if ENG!='firefox' else {}));q=c2.new_page();q.goto(F+'#app');q.wait_for_timeout(400)
        if q.locator('[data-a=agree]:visible').count():q.click('[data-a=agree]')
        q.wait_for_timeout(200);tx=q.inner_text('#dbody') if q.locator('dialog[open]').count() else ''
        ok(k+' steps open from the link',({'ios':'Open as Web App','android':'three dots'}[k]) in tx and 'in development' in tx,tx[:300]);q.screenshot(path=f'/tmp/s12-{W}-{k}.png');r=q.evaluate("document.querySelector('#dbody').scrollWidth<=document.querySelector('#dbody').clientWidth+1");ok(k+' fits',r);c2.close()
    b.close()
print('fails',n[0])
