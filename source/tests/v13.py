import sys,re
from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:600])
U='http://localhost:8123/dist/site/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':W,'height':844 if W<800 else 900});cx.grant_permissions(['clipboard-read','clipboard-write']);pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.on('dialog',lambda d:d.accept())
    fits=lambda s='dialog #dbody':pg.evaluate("s=>{const e=document.querySelector(s);return !e||e.scrollWidth<=e.clientWidth+1}",s)
    wide=lambda:pg.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1")
    pg.goto(U);pg.wait_for_timeout(500)
    t=pg.inner_text('#form');ok('home words','Your judgment, organized' in t and 'No AI in your plan' in t and 'customizable starting plan' in t and 'default plan' not in t.lower(),t[:500]);ok('home fits',wide());pg.screenshot(path=f'/tmp/s13-{W}-home.png',full_page=True)
    if W<900:
        a=pg.inner_html('.hs span.hs-p');pg.click('[data-a="herov:1"]');pg.wait_for_timeout(200);ok('picture switches',a!=pg.inner_html('.hs span.hs-p'));pg.screenshot(path=f'/tmp/s13-{W}-home2.png')
    # tips: click and hover
    pg.click('[data-a="tip:learn"]');ok('tip on click',pg.is_visible('#tipbox') and 'What changes' in pg.inner_text('#tipbox'));bx=pg.locator('#tipbox').bounding_box();ok('tip inside screen',bx['x']>=0 and bx['x']+bx['width']<=W);pg.keyboard.press('Escape');ok('esc closes tip',not pg.is_visible('#tipbox'))
    pg.mouse.move(2,2);pg.hover('[data-a="tip:learn"]');pg.wait_for_timeout(100);ok('tip on hover',pg.is_visible('#tipbox'));pg.mouse.move(2,2);pg.wait_for_timeout(100);ok('hover away closes',not pg.is_visible('#tipbox'))
    # learning mode
    pg.click('[data-a="learn:1"]');pg.wait_for_timeout(200)
    if pg.locator('[data-a=agree]:visible').count():pg.click('[data-a=agree]')
    pg.wait_for_timeout(300);ok('learning bar','Learning mode.' in pg.inner_text('#form'));ok('no starting plan fold',pg.locator('[data-fold=plan]').count()==0)
    pg.fill('#cf-proc','Laparoscopic cholecystectomy');pg.wait_for_timeout(300);pg.keyboard.press('Enter');pg.wait_for_timeout(300);pg.fill('#cf-age','58');pg.fill('#cf-wt','90');pg.wait_for_timeout(200)
    st=pg.evaluate("()=>{const S=__map.S,c=S.days[S.cur].cases[0];return [c.st,c.f.pos||'',Object.values(c.v).some(v=>Object.keys(v.c||{}).length),c.f.proc]}");ok('nothing filled in',not st[0] and not st[1] and not st[2] and 'chole' in st[3].lower(),st)
    pg.evaluate("document.querySelector('[data-a=\"step:patient\"]').click()");pg.wait_for_timeout(300)
    def openb(i):
        if not pg.locator(f'#box-{i}.open').count():pg.click(f'#box-{i} .bh')
        pg.wait_for_timeout(150)
    openb('pulm');ok('options hidden',not pg.locator('#box-pulm [data-a="chip:pulm:osa"]').is_visible());ok('no suggestions','Suggested' not in pg.inner_text('#box-pulm'))
    pg.click('#box-pulm .coach summary');ok('prompts show','Sleep apnea' in pg.inner_text('#box-pulm .coach'))
    pg.click('[data-a="lcmp:pulm"]');pg.wait_for_timeout(150);ok('asks for own answer first',pg.locator('#cmp-pulm').count()==0)
    pg.fill('#vt-pulm','OSA, no CPAP\nno asthma');pg.click('[data-a="lcmp:pulm"]');pg.wait_for_timeout(200);x=pg.inner_text('#cmp-pulm');ok('recognizes OSA not asthma','OSA' in x and 'asthma' not in x.split('Clinical note')[0].lower(),x);ok('prompt stays open',pg.locator('#box-pulm .coach[open]').count()==1);pg.screenshot(path=f'/tmp/s13-{W}-lm1.png')
    openb('gi');pg.fill('#vt-gi','GERD with active symptoms, on Ozempic');pg.click('[data-a="lopt:gi"]');ok('options show',pg.locator('[data-a="chip:gi:gerd"]').is_visible())
    pg.evaluate("document.querySelector('[data-a=\"step:plan\"]').click()");pg.wait_for_timeout(300);ok('no dashes',pg.locator('#form .chip.dash:visible').count()==0,pg.locator('#form .chip.dash:visible').count())
    openb('i');pg.fill('#vt-i','propofol, rocuronium');pg.click('[data-a="lcmp:i"]');pg.wait_for_timeout(200);x=pg.inner_text('#cmp-i');ok('compare uses history and procedure','propofol' in x.lower() and re.search('RSI|rapid',x),x);pg.locator('#cmp-i').scroll_into_view_if_needed();pg.screenshot(path=f'/tmp/s13-{W}-lm2.png');ok('plan fits',wide())
    q=pg.locator('#cmp-i .chip.dash');k=q.count();q.nth(0).click();pg.wait_for_timeout(200);ok('adding from compare',pg.locator('#cmp-i .chip.dash').count()<k)
    pg.click('[data-a="learn:0"]');pg.wait_for_timeout(300);ok('off restores','Learning mode.' not in pg.inner_text('#form') and pg.inner_text('#box-i') )
    ok('text kept','rocuronium' in pg.evaluate("()=>{const S=__map.S;return S.days[S.cur].cases[0].v.i.t}"))
    pg.evaluate("document.querySelector('[data-a=\"step:case\"]').click()");pg.wait_for_timeout(200);ok('starting plan fold back',pg.locator('[data-fold=plan]').count()==1)
    # library
    pg.evaluate("""()=>{const S=__map.S;const mk=(id,proc,age,sex,wt,ht,cat,note)=>{const d=JSON.parse(JSON.stringify(S.days[S.cur]));d.id=id;d.done=0;d.ts=Date.now()-3e8;d.f={date:'2026-12-20',staff:'Test Attending'};const c=d.cases[0];c.id=id+'c';c.st='ett';c.f={proc,age,sex,wt,ht,cat,surg:'Dr Someone',start:'07:30',room:'4',dbd:note};c.v={cardiac:{c:{htn:{l:'HTN',d:'since 2011',k:[]}},t:'secret free text'}};d.cases=[c];S.days[id]=d};mk('dx1','Total hip arthroplasty','76','F','60','160','Orthopedics','Bigger IV before turning');mk('dx2','Total hip arthroplasty','45','M','98','180','Orthopedics','');localStorage.setItem('my-anesthesia-plan.v1',JSON.stringify(S))}""")
    pg.reload();pg.wait_for_timeout(700)
    raw=pg.evaluate("()=>JSON.stringify(__map.S.days.dx1)");print(raw[:700])
    ok('details erased',not re.search(r'secret|2011|Someone|"age"|"wt"|"ht"|07:30|2026-12-20',raw),raw);ok('grouped kept','"look"' in raw and 'Bigger IV' in raw and '"w":60' in raw,raw)
    pg.evaluate("__map.S.ui.home=1");pg.click('#homeb');pg.wait_for_timeout(200);pg.evaluate("document.querySelector('[data-a=lib]').click()");pg.wait_for_timeout(200)
    L=lambda q:(pg.fill('#lq',q),pg.wait_for_timeout(150),pg.inner_text('#llist'))[2]
    x=L('hip');ok('library shows both','75–79 yr F' in x and '45–49 yr M' in x,x)
    for q in ['hip 76 female 60 kg','60 kg 76 hip','76','58 kg','75-79','woman hip']:
        x=L(q);ok('search '+q,'75–79' in x and '45–49' not in x,x)
    ok('lib fits',fits());pg.fill('#lq','');pg.wait_for_timeout(100);pg.screenshot(path=f'/tmp/s13-{W}-lib.png')
    pg.click('[data-a="seecase:dx1:dx1c"]');pg.wait_for_timeout(200);x=pg.inner_text('dialog');ok('case view has fields','What worked' in x and 'Post-op course' in x and 'about 60 kg' in x,x);pg.fill('[data-note="dx1:dx1c:dbp"]','PACU 1 hr, no nausea, call 301-555-1234');pg.wait_for_timeout(500);y=pg.evaluate("__map.S.days.dx1.cases[0].f.dbp");ok('notes save, phone removed','no nausea' in y and '1234' not in y,y);pg.screenshot(path=f'/tmp/s13-{W}-see.png');ok('see fits',fits())
    pg.click('#dclose');pg.evaluate("document.querySelector('[data-a=fresh]').click()");pg.wait_for_timeout(300);pg.fill('#cf-proc','Total hip arthroplasty');pg.wait_for_timeout(300);pg.keyboard.press('Enter');pg.wait_for_timeout(300);pg.fill('#cf-age','78');pg.fill('#cf-wt','62');pg.wait_for_timeout(300)
    x=pg.inner_text('#likes');ok('similar cases','Cases like this' in x and x.index('75–79')<x.index('45–49') and 'Bigger IV' in x,x);pg.locator('#likes').scroll_into_view_if_needed();pg.screenshot(path=f'/tmp/s13-{W}-like.png');ok('likes fit',wide())
    # editors
    pg.evaluate("document.querySelector('[data-a=menu]').click()");pg.wait_for_timeout(200);pg.click('dialog [data-a=tpls]');pg.wait_for_timeout(200);x=pg.inner_text('dialog');ok('no code in templates box','|' not in x and '@' not in x,x);pg.click('[data-a="tip:importtpl"]');ok('import tip','Paste it here' in pg.inner_text('#tipbox'));pg.screenshot(path=f'/tmp/s13-{W}-tpl.png');pg.keyboard.press('Escape');ok('esc keeps window',pg.locator('dialog[open]').count()==1)
    pg.click('[data-a=edroom]');pg.wait_for_timeout(200);n0=pg.locator('.er').count();pg.click('[data-a=radd]');pg.wait_for_timeout(200);pg.keyboard.type('Cart');ok('room add',pg.locator('.er').count()==n0+1 and pg.evaluate("__map.tpl().room.at(-1)[0]")=='Cart');pg.click(f'[data-a="rmv:{n0}:-1"]');ok('room move',pg.evaluate("__map.tpl().room.at(-2)[0]")=='Cart');pg.click(f'[data-a="rdel:{n0-1}"]');ok('room remove',pg.locator('.er').count()==n0);ok('room fits',fits());pg.screenshot(path=f'/tmp/s13-{W}-room.png');pg.click('[data-a=tpls]')
    r0=pg.evaluate("JSON.stringify(__map.tpl().ref)");pg.click('[data-a=edref]');pg.wait_for_timeout(200);pg.locator('details[data-rb="1"] summary').click();pg.wait_for_timeout(300);ok('box opens',pg.locator('.er').count()>1);ok('ref fits',fits());pg.screenshot(path=f'/tmp/s13-{W}-ref.png')
    i=pg.locator('[data-re="q:1:0:a"]');v=i.input_value();i.fill('ZZ test drug 1 mg');ok('line edit',pg.evaluate("__map.tpl().ref[1][1][0]").startswith('ZZ test drug 1 mg'));i.fill(v);ok('edit back is identical',pg.evaluate("JSON.stringify(__map.tpl().ref)")==r0)
    pg.click('[data-a="ladd:1"]');pg.wait_for_timeout(150);pg.keyboard.type('New drug');m=pg.locator('.er').count()-1;pg.fill(f'[data-re="q:1:{m}:k"]','alpha-1');pg.fill(f'[data-re="q:1:{m}:w"]','1 min');ok('line parts',pg.evaluate("__map.tpl().ref[1][1].at(-1)")=='New drug | alpha-1 @ 1 min',pg.evaluate("__map.tpl().ref[1][1].at(-1)"));pg.click(f'[data-a="lin:1:{m}"]');ok('indent',pg.evaluate("__map.tpl().ref[1][1].at(-1)").startswith('   New'));pg.click(f'[data-a="ldel:1:{m}"]');ok('remove line',pg.evaluate("JSON.stringify(__map.tpl().ref)")==r0)
    pg.click('[data-a=badd]');pg.wait_for_timeout(200);ok('add box',pg.locator('details[data-rb]').count()==len(__import__('json').loads(r0))+1);pg.click('[data-a=refstd]');pg.wait_for_timeout(200);ok('restore',pg.evaluate("JSON.stringify(__map.tpl().ref)==JSON.stringify(SHARED_DEFAULT.ref)"))
    pg.click('#dclose')
    # every tip fits
    bad=[]
    for k in pg.evaluate("Object.keys(TIPS)"):
        r=pg.evaluate("""k=>{const b=document.createElement('button');b.className='i tp';b.dataset.a='tip:'+k;b.textContent='i';b.style.position='fixed';b.style.right='10px';b.style.top='300px';document.body.append(b);b.focus();b.click();const t=document.querySelector('#tipbox'),z=t.getBoundingClientRect(),o=[t.hidden,z.left,z.right,z.top,z.bottom,t.scrollWidth>t.clientWidth+1];b.remove();return [...o,innerWidth,innerHeight]}""",k)
        if r[0] or r[1]<0 or r[2]>r[6] or r[3]<0 or r[4]>r[7] or r[5]:bad.append((k,r))
    ok('all tips fit',not bad,bad)
    pg.goto(U+'#learn');pg.reload();pg.wait_for_timeout(500);ok('#learn link',pg.evaluate("__map.S.ui.learn")==1)
    ok('no errors',not er,er);b.close()
print('fails',n[0])
