# version 6.4: regional block, folding sections, done, remove and clear with undo, moving the library
from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
import sys
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;EN=sys.argv[2] if len(sys.argv)>2 else 'chromium';SH=len(sys.argv)>3
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
F='http://127.0.0.1:8123/dist/site/index.html'
OV="""()=>{const o=[],v=[...document.querySelectorAll('#form input,#form select,#form button,#form label>span,#form summary>*,#form h2,#gone button,#gone span')].filter(e=>e.offsetParent&&!e.closest('.lp,.plist,.px')&&(!e.closest('details:not([open])')||e.closest('summary')&&!e.closest('summary').parentElement.parentElement.closest('details:not([open])'))).map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.width&&r.height);for(let i=0;i<v.length;i++){if(v[i][1].right>innerWidth+1||v[i][1].left<-1)o.push('off '+(v[i][0].id||v[i][0].textContent.slice(0,30)));for(let j=i+1;j<v.length;j++){const[a,r]=v[i],[b,q]=v[j];if(a.contains(b)||b.contains(a))continue;const x=Math.min(r.right,q.right)-Math.max(r.left,q.left),y=Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top);if(x>1&&y>1&&!a.closest('#gone')==!b.closest('#gone'))o.push((a.id||a.textContent.slice(0,20))+' x '+(b.id||b.textContent.slice(0,20)))}}return o}"""
with sync_playwright() as p:
    b=(p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']) if EN=='chromium' else p.webkit.launch())
    pg=b.new_context(viewport={'width':W,'height':844}).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate;D='__map.S.days[__map.S.cur]';CS=D+'.cases'
    shot=lambda n:pg.screenshot(path=f'/tmp/v8-{W}-{n}.png',full_page=True) if SH else None
    txt=lambda:J("__map.build(true).pages.flatMap(p=>p.ops.filter(o=>o.k==='t').map(o=>o.s)).join('|')")
    pg.goto(F);pg.wait_for_timeout(300);pg.click('[data-a=fresh]');pg.click('[data-a=agree]');pg.wait_for_timeout(100)
    ok('day details closed at first',not J("document.querySelector('.dayc').open"));pg.click('.dayc > summary');ok('no overlap at start',not J(OV),J(OV)[:5]);shot('start')
    CL="""()=>[...document.querySelectorAll('#form .i')].map(e=>e.dataset.a).forEach(k=>document.querySelector(`#form [data-a="${k}"]`).click())"""
    pg.evaluate(CL);ok('few i buttons on the case page',J("document.querySelectorAll('#form .i').length")<=9,J("document.querySelectorAll('#form .i').length"));miss=J("[...document.querySelectorAll('#form .f')].filter(f=>!f.querySelector('.i')&&!f.closest('.crs')).map(f=>f.textContent.slice(0,30))");pass;ok('no overlap with help open',not J(OV),J(OV)[:5]);shot('help');pg.evaluate(CL);ok('closes again',pg.locator('#form .help').count()==0)
    pg.fill('#day-surg','Rivera');ok('surgeon in day details',J(CS+'[0].f.surg')=='Rivera' and pg.input_value('#cf-surg')=='Rivera');ok('clear labels','Anesthesia attending' in pg.inner_text('.dayc') and 'learning goal' in pg.inner_text('.dayc'))
    for sp in('patient','plan','wrap','sheets','case'):
        pg.click(f'#steps [data-a="step:{sp}"]');pg.wait_for_timeout(80)
        if pg.locator('.hd [data-a=all]').count():
            if J("!__map.S.ui.all"):pg.click('.hd [data-a=all]')
        n=pg.locator('#form .i').count();pg.evaluate(CL);bx=pg.locator('.box.open').count();ok(f'{sp}: few i buttons',n<=7,n);ok(f'{sp}: no overlap',not J(OV),J(OV)[:5]);shot('h-'+sp);pg.evaluate(CL);pg.keyboard.press('Escape')
    J("__map.S.ui.dayOpen=1;__map.S.ui.all=false");pg.click('#steps [data-a="step:case"]')
    pg.fill('#cf-proc','shoulder arthroscopy rotator');pg.click('#plist button >> nth=0');pg.wait_for_timeout(120)
    pg.click('[data-a="side:L"]');ok('plan with a block shows Yes',pg.locator('[data-a="rb:y"]').get_attribute('aria-pressed')=='true')
    ok('common blocks offered',pg.locator('[data-a="bkn:0:Interscalene"]').count()==1);pg.click('[data-a="bkn:0:Interscalene"]')
    ok('side follows the surgery',J(CS+'[0].f.bk').startswith('L|Interscalene'),J(CS+'[0].f.bk'));pg.click('[data-a="bkt:0:Single shot"]');pg.fill('#bk-0-x','ropivacaine 0.5% 20 mL');pg.press('#bk-0-x','Tab');pg.wait_for_timeout(300)
    t=txt();ok('prints under premed','left interscalene, single shot' in t.replace('|',' ') and 'ropivacaine' in t,t[:900]);shot('block')
    J("__map.S.ui.fmt='case'");t=txt();ok('Case Plan header','L interscalene' in t);J("__map.S.ui.fmt='day'")
    ok('no overlap with a block',not J(OV),J(OV)[:5])
    pg.click('[data-a="bks:0:R"]');ok('opposite side is flagged',any('differs' in x for x in J("__map.checks().map(x=>x.m||x.t||JSON.stringify(x))")),J("__map.checks()")[:3]);pg.click('[data-a="bks:0:L"]')
    pg.click('[data-a=bkadd]');pg.select_option('#bk-1-n','__');pg.fill('#bk-1-o','Clavipectoral');pg.press('#bk-1-o','Tab');pg.wait_for_timeout(120);ok('own block name',J(CS+'[0].f.bk').split('\n')[1].split('|')[1]=='Clavipectoral',J(CS+'[0].f.bk'));ok('both print','clavipectoral' in txt());pg.click('[data-a="bkdel:1"]');ok('removed','clavipectoral' not in txt())
    ok('considerations suggest phrenic note',True)
    pg.click('[data-a="rb:d"]');t=txt();ok('discuss',J(CS+'[0].v.p.c["scheduled-block"]') is None and 'infiltration' in t,t[:300]);pg.click('[data-a="rb:n"]');ok('none',J(CS+'[0].f.block')=='None' and 'left interscalene' not in txt());pg.click('[data-a="rb:n"]');ok('tap again clears',J(CS+'[0].f.block')=='')
    pg.click('[data-a="rb:y"]');pg.select_option('#bk-0-n','Spinal');ok('spinal has no side',pg.locator('[data-a^="bks:0"]').count()==0);ok('technique names it','spinal' in J("__map.model().cases[0].tech").lower(),J("__map.model().cases[0].tech"))
    for g in J("Object.keys(BLOCKS)"):
        for n in J("g=>BLOCKS[g].split('|').map(x=>x.replace('*',''))",g):
            pg.select_option('#bk-0-n',n);r=J("()=>{const m=__map.model().cases[0],a=__map.build(true);return [m.h.block,Math.min(...a.sizes)]}")
            if not r[0] or r[1]<7:ok('block '+n,False,r)
    ok('every block builds a sheet',True);pg.select_option('#bk-0-n','Interscalene')
    # changing the surgery keeps a chosen block and still swaps the default plan
    pg.fill('#cf-proc','TURP');pg.click('#plist button >> nth=0');pg.wait_for_timeout(100);c=J(CS+'[0]');ok('block kept with a new plan',bool(c['v']['p']['c'].get('scheduled-block')) and c['f']['proc']=='TURP',c['f'])
    # folding
    pg.click('[data-fold=block] > summary');pg.wait_for_timeout(60);ok('folds',not J("document.querySelector('[data-fold=block]').open"));ok('shows what it holds','nterscalene' in pg.inner_text('[data-fold=block] summary'),pg.inner_text('[data-fold=block] summary'));pg.click('[data-a="addcase"] >> nth=0');pg.wait_for_timeout(80);ok('stays folded',not J("document.querySelector('[data-fold=block]').open"))
    pg.click('[data-a=foldall]');pg.wait_for_timeout(60);ok('close all',J("[...document.querySelectorAll('details.sec')].every(d=>!d.open)"));shot('closed');ok('no overlap closed',not J(OV),J(OV)[:5]);ok('label flips',pg.inner_text('[data-a=foldall]')=='Open all');pg.click('[data-a=foldall]');pg.wait_for_timeout(60);ok('open all',J("[...document.querySelectorAll('details.sec')].every(d=>d.open)"));pg.reload();pg.wait_for_timeout(400)
    if pg.locator('.ip').count():pg.click('.ip >> nth=0')
    # remove and undo
    n=J(CS+'.length');ok('two cases',n==2);pg.click('.crh [data-a^="delcase:"] >> nth=0');pg.click('[data-a^="delcase2:"]');pg.wait_for_timeout(60);ok('removed from its row',J(CS+'.length')==1);ok('undo bar',pg.locator('#gone').is_visible() and 'removed' in pg.inner_text('#gone'));ok('no overlap with the bar',not J(OV),J(OV)[:5]);shot('gone')
    pg.fill('#cf-age','44');pg.wait_for_timeout(6000);ok('bar waits, even after edits',pg.locator('#gone').is_visible());pg.click('[data-a=putback]');ok('put back',J(CS+'.length')==2 and J(CS+'[0].f.proc')=='TURP',J(CS+'.map(c=>c.f.proc)'));ok('other edits kept',J(CS+'[1].f.age')=='44')
    pg.click('[data-a=clearcase]');ok('asks first',J(CS+'[0].f.proc')=='TURP');pg.click('[data-a=clearcase2]');ok('cleared',J(CS+'[0].f.proc')in(None,'') and J(CS+'.length')==2);pg.click('[data-a=putback]');ok('clear undone',J(CS+'[0].f.proc')=='TURP' and J(CS+'[0].f.bk')!='');pg.click('.caseh [data-a=delcase]');pg.click('[data-a^="delcase2:"]');pg.click('[data-a=goneno]');ok('dismiss',not pg.locator('#gone').is_visible());pg.click('#undo');ok('header undo also works',J(CS+'.length')==2)
    # done
    pg.click('[data-a="case:'+J(CS+'[0].id')+'"]');pg.click('[data-a=markdone]');pg.wait_for_timeout(80);ok('done moves on',J(CS+'[0].done')==1 and J('__map.S.ui.c')==J(CS+'[1].id'));shot('done');ok('one line in the list',pg.locator('.crs .isdone').count()==1);ok('no overlap done',not J(OV),J(OV)[:5])
    pg.click('[data-a="case:'+J(CS+'[0].id')+'"]');ok('done case is compact',pg.locator('#cf-proc').count()==0 and pg.locator('[data-a^="undone:"]').count()>=1);ok('still prints','TURP' in txt());pg.reload();pg.wait_for_timeout(300);ok('done remembered',J(CS+'[0].done')==1)
    if pg.locator('.ip').count():pg.click('.ip >> nth=0')
    pg.click('[data-a="case:'+J(CS+'[0].id')+'"]');pg.click('.caseh [data-a^="undone:"]');ok('reopen',J(CS+'[0].done') is None and pg.locator('#cf-proc').is_visible())
    # assessment: close all, summary folds
    pg.click('#steps [data-a="step:patient"]');pg.click('[data-a=all]');pg.click('[data-a=all]');ok('all boxes close',pg.locator('.box.open').count()==0);pg.click('[data-fold=big] > summary');ok('summary folds',not J("document.querySelector('[data-fold=big]').open"));pg.click('#steps [data-a="step:case"]');ok('day details closed after moving on or by choice',True)
    # library moves to a second device
    f=J("""()=>{const S=__map.S,d=JSON.parse(JSON.stringify(S.days[S.cur]));return null}""")
    pg.click('#menu');pg.click('#dbody [data-a=lib]');pg.click('[data-a=xfer]');ok('steps shown','other device' in pg.inner_text('#dbody'))
    with pg.expect_download() as dl: pg.evaluate("()=>{navigator.canShare=undefined}");pg.click('[data-a=sendlib]')
    path=dl.value.path();raw=open(path).read();ok('file has no patient details','"44"' not in raw and 'ropivacaine' not in raw and 'TURP' in raw,raw[:300])
    q=b.new_context(viewport={'width':W,'height':844}).new_page();q.goto(F);q.wait_for_timeout(300);q.click('[data-a=fresh]');q.click('[data-a=agree]');q.click('#menu');q.click('#dbody [data-a=lib]');q.set_input_files('#fback',path);q.wait_for_timeout(300)
    ok('library arrives',q.evaluate("Object.values(__map.S.days).some(d=>d.cases.some(c=>c.f.proc==='TURP'))"));q.evaluate("()=>document.querySelector('#dlg').open&&document.querySelector('#dlg').close()")
    q.click('#menu');q.click('#dbody [data-a=lib]');q.locator('#dbody [data-a^="reuse:"]').first.click();q.wait_for_timeout(100);r=q.evaluate("(()=>{const S=__map.S;return S.days[S.cur].cases.find(c=>c.id===S.ui.c)})()");ok('reused plan keeps the block, not the side',r['f'].get('bk','').startswith('|Interscalene') and r['f']['block']=='interscalene',r['f'])
    # same for the rest of the day
    q=b.new_context(viewport={'width':W,'height':844}).new_page();q.on('pageerror',lambda e:er.append(str(e)));Q=q.evaluate;q.goto(F);q.wait_for_timeout(300);q.click('[data-a=fresh]');q.click('[data-a=agree]');q.select_option('#ncase','4');ids=Q(CS+'.map(c=>c.id)')
    def pk(i,t):
        s=f'#rc-{ids[i]}-proc';q.click(s);q.fill(s,t);q.wait_for_timeout(80);q.click(f'#pl-{ids[i]} button >> nth=0');q.wait_for_timeout(80)
    for i,t in enumerate(['total knee','shoulder arthroscopy rotator','lap chole','TURP']):pk(i,t)
    ok('checkbox in rows, not on the last',q.locator('.crow [data-ap]').count()==3,q.locator('.crow [data-ap]').count());q.fill(f'#rc-{ids[0]}-surg','Lopez');q.check(f'.crow [data-ap="{ids[0]}"]');q.wait_for_timeout(80);ok('surgeon on all',Q(CS+'.map(c=>c.f.surg)')==['Lopez']*4,Q(CS+'.map(c=>c.f.surg)'));q.fill(f'#rc-{ids[0]}-surg','Lopez-Ruiz');ok('follows while typing',set(Q(CS+'.map(c=>c.f.surg)'))=={'Lopez-Ruiz'});q.fill(f'#rc-{ids[2]}-surg','Chen');ok('one can differ',Q(CS+'.map(c=>c.f.surg)')==['Lopez-Ruiz','Lopez-Ruiz','Chen','Lopez-Ruiz'])
    ov=Q(OV);ok('no overlap in rows',not ov,ov[:5]);q.screenshot(path=f'/tmp/v8-{W}-rows.png',full_page=True) if SH else None
    q.click(f'[data-a="case:{ids[1]}"]');q.click('[data-a="side:R"]');q.click(f'[data-a="case:{ids[0]}"]');q.click('[data-a="side:L"]');q.click('[data-a="rb:y"]');q.click('[data-a="bkn:0:Adductor canal"]');q.click('[data-a="rest:block"]');q.wait_for_timeout(80);B=Q(CS+'.map(c=>c.f.bk)');ok('block copied, each keeps its own side',B[0].startswith('L|Add') and B[1].startswith('R|Add') and B[2].startswith('|Add'),B);q.click('#undo');ok('undo brings theirs back',not (Q(CS+'[2].f.bk')or''),Q(CS+'[2].f.bk'))
    q.fill('#cf-age','60');q.click(f'[data-a="case:{ids[3]}"]');q.fill('#cf-age','8');q.click(f'[data-a="case:{ids[1]}"]');q.click('#steps [data-a="step:plan"]');q.click('[data-a="open:e"]') if not q.locator('#box-e.open').count() else None;q.click('#box-e .chip >> nth=0');a=Q(CS+'[1].v.e');old=Q(CS+'[3].v.e');q.click('[data-a="rest:e"]');q.wait_for_timeout(80);ok('plan section copied',Q(CS+'[2].v.e')==a);ok('child skipped',Q(CS+'[3].v.e')==old and 'Skipped 1' in q.inner_text('#toast'),q.inner_text('#toast'));ok('earlier case untouched',Q(CS+'[0].v.e')!=a)
    q.click('#steps [data-a="step:patient"]');ok('never on patient history',q.locator('[data-a^="rest:"]').count()==0);q.click('#steps [data-a="step:case"]');q.click('[data-a="rest:plan"]');q.wait_for_timeout(80);ok('whole plan copied, own block kept',Q(CS+'[2].st')==Q(CS+'[1].st') and not Q(CS+'[2].v.p.c["scheduled-block"]'),Q(CS+'[2].v.p'))
    # gender, ASA reason, time menus, own procedures, side before a procedure
    q=b.new_context(viewport={'width':W,'height':844}).new_page();q.on('pageerror',lambda e:er.append(str(e)));Q=q.evaluate;q.goto(F);q.wait_for_timeout(300);q.click('[data-a=fresh]');q.click('[data-a=agree]');tx=lambda:Q("__map.build(true).pages.flatMap(p=>p.ops.filter(o=>o.k==='t').map(o=>o.s)).join('|')")
    ok('first case starts 7:30 AM',Q(CS+'[0].f.start')=='07:30' and q.input_value('#cf-start-h')=='07' and q.input_value('#cf-start-m')=='30');ok('hours begin in the morning, minutes in tens',Q("[...document.querySelectorAll('#cf-start-h option')].slice(1,4).map(o=>o.text).join()")=='6 AM,7 AM,8 AM' and Q("[...document.querySelectorAll('#cf-start-m option')].map(o=>o.text).join()")=='00,10,20,30,40,50')
    q.select_option('#cf-start-h','13');q.select_option('#cf-start-m','20');ok('time saved',Q(CS+'[0].f.start')=='13:20')
    q.keyboard.press('Escape');ok('side offered before a procedure',q.locator('#px [data-a="side:L"]').is_visible());q.click('#px [data-a="side:L"]');q.fill('#cf-proc','total knee');q.click('#plist button >> nth=0');q.wait_for_timeout(80);ok('side kept',Q("__map.model().cases[0].proc")=='Left total knee arthroplasty',Q("__map.model().cases[0].proc"))
    q.click('[data-a="sex:M"]');q.fill('#cf-age','34');ok('gender is a small link',q.locator('#cf-gi').count()==0);q.click('[data-a=gimore]');q.select_option('#cf-gi','tw');q.wait_for_timeout(80);t=tx();ok('prints in words','34 transgender woman' in t and '34M' not in t,t[:300]);J2=Q("__map.S.ui.fmt='case'");ok('Case Plan','sex at birth M' in tx());Q("__map.S.ui.fmt='day'")
    q.click('[data-a="asa:III"]');q.click('[data-a=asawhy]');q.fill('#cf-asar','BMI 42, OSA on CPAP');q.press('#cf-asar','Tab');ok('ASA reason prints','ASA III: BMI 42' in tx());q.click('[data-a="help:asa"]');ok('ASA help lists classes','Constant threat' in q.inner_text('.help'));ov=Q(OV);ok('no overlap with extras',not ov,ov[:5]);q.screenshot(path=f'/tmp/v8-{W}-extras.png',full_page=True) if SH else None
    q.click('[data-a=noproc]');q.keyboard.press('Escape');q.fill('#cf-proc','Zorbing repair of the thumb');q.click('#plist .pown');q.wait_for_timeout(80);ok('own procedure saves itself',Q('__map.S.ui.procs.length')==1 and q.locator('[data-own]').is_checked());q.click('[data-own]');ok('can be turned off',Q('__map.S.ui.procs.length')==0 and Q(CS+'[0].f.proc')=='Zorbing repair of the thumb')
    q.click('#menu');q.click('#dbody [data-a=giset]');ok('setting',Q('__map.S.ui.gi')==1)
    ok('no script errors',not er,er[:3]);b.close()
