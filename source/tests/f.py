from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
import json
U='http://127.0.0.1:8123/dist/site/index.html#new';import os
O=os.getcwd()+'/test/';os.makedirs(O,exist_ok=True)
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':390,'height':844},accept_downloads=True,permissions=['clipboard-read','clipboard-write']);pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto(U);pg.wait_for_timeout(300);J=pg.evaluate;OP=lambda s:J("s=>{let e=document.querySelector(s);while(e){if(e.tagName==='DETAILS')e.open=true;e=e.parentElement}}",s) if s[0] in '#[' and '>>' not in s else None;_f=pg.fill;pg.fill=lambda s,t:(OP(s),_f(s,t));C=lambda s:(OP(s),pg.click(s),pg.wait_for_timeout(60));st=lambda s:C(f'#steps [data-a="step:{s}"]')
    pg.click('#cf-proc');pg.keyboard.type('cyst');pg.wait_for_timeout(80);pg.screenshot(path=O+'u-pick.png');C('#plist button[data-p="Cystoscopy"]')
    ok('picker sets type + position',pg.input_value('#cf-cat')=='Urology' and pg.input_value('#cf-pos')=='Lithotomy');ok('recommended starter',pg.locator('.rec').count()==1)
    pg.fill('#cf-age','65');C('[data-a="sex:M"]');pg.fill('#cf-wt','271 lb');pg.fill('#cf-ht',"5'10");pg.wait_for_timeout(50);ok('lb+ft calc','122.9 kg' in pg.inner_text('#calc') and 'BMI 38' in pg.inner_text('#calc'),pg.inner_text('#calc'))
    C('[data-a="st:cysto"]');st('patient');C('[data-a="open:pulm"]');C('[data-a="chip:pulm:osa"]');C('[data-a="opt:pulm:osa:severe"]');pg.fill('#vd-pulm-osa','AHI 40');pg.wait_for_timeout(60);pg.screenshot(path=O+'u-osa.png')
    ok('checkbox + text',J("__map.model().cases[0].boxes.find(b=>b.title=='PULM').l[0]")=='OSA, severe, AHI 40',J("__map.model().cases[0].boxes.find(b=>b.title=='PULM').l"))
    pg.fill('#vt-pulm','line one\nline two');ok('free text lines',J("__map.model().cases[0].boxes.find(b=>b.title=='PULM').l.length")==3)
    st('plan');C('[data-a="open:i"]');C('[data-a="opt:i:propofol:#1.5"]');C('[data-a="opt:i:propofol:#2"]');I=lambda:J("__map.model().cases[0].boxes.find(b=>b.title.startsWith('I ')).l.join('|')");ok('dose range',"Propofol 140–190 mg (1.5–2 mg/kg adjusted wt)" in I(),I())
    pg.screenshot(path=O+'u-ind.png');C('[data-a="wb:i"]');ok('ideal weight',"ideal wt" in I(),I());C('[data-a="undo"]');ok('undo',"ideal wt" not in I())
    C('[data-a="open:post"]');ok('suggestion shows','SpO2' in pg.inner_text('#box-post .sug'));C('[data-a="addchip:post"]');pg.fill('#ans','Step-down <b>x</b>');C('#dlg .go');ok('custom option + forks template',J("__map.S.active")!='shared' and 'Step-down <b>x</b>' in J("__map.asText(true)"));ok('escaped',pg.locator('#box-post .chip b').count()==0)
    C('#menu');C('#dbody [data-a=editmode]');pg.fill('#tb-airway-label' if pg.locator('#tb-airway-label').count() else '#tb-v-label','IV lines');ok('rename field',J("__map.model().cases[0].secs[2].rows[0].label")=='IV lines',J("__map.model().cases[0].secs[2].rows"))
    C('[data-a="addbox:plan"]');pg.fill('#ans','Blood plan');C('#dlg .go');pg.screenshot(path=O+'u-edit.png');C('[data-a="mv:v:1"]');ok('reorder',J("__map.model().cases[0].secs[2].rows.map(r=>r.label).slice(0,2)")==['P','IV lines']);C('[data-a="hide:m"]');ok('hide',not any('M · MONITORS'==t for t in J("__map.model().cases[0].boxes.map(b=>b.title)")));C('[data-a="undo"]')
    st('case');pg.fill('#tl-fields-surg','Attending surgeon');C('[data-a="addf"]');pg.fill('#ans','Code');C('#dlg .go');C('#edit');k=J("document.querySelector('#form input[id^=cf-x]').id");pg.fill('#'+k,'Full');ok('custom patient field','Code Full' in J("__map.model().cases[0].info"),J("__map.model().cases[0].info"))
    C('[data-a="savest"]');pg.fill('#ans','My scope');C('#dlg .go');ok('own usual plan',J("Object.values(__map.S.tpls)[0].starters && Object.values(Object.values(__map.S.tpls)[0].starters).length")==1)
    code=J("__map.pack(Object.values(__map.S.tpls)[0])");ok('code size',len(code)<16000,len(code));print('  link length',len(code))
    # reload keeps data
    pg.reload();pg.wait_for_timeout(300);ok('reload keeps work',pg.input_value('#cf-age')=='65')
    # child
    C('[data-a="addcase"]');pg.fill('#cf-proc','Tonsillectomy');pg.keyboard.press('Escape');pg.fill('#cf-age','12');pg.fill('#cf-wt','40');C('[data-a="sex:M"]');pd=J("__map.model().peds[0]");ok('child box',pd[0].startswith('CASE') and any('160' not in x and 'max 150' in x for x in pd[1]),pd);print('\n'.join('   '+x for x in pd[1]))
    st('plan');C('[data-a="open:i"]');C('[data-a="chip:i:propofol"]');C('[data-a="opt:i:propofol:=propofol"]');ok('12 y and 40 kg gets amounts',J("__map.model().cases.find(c=>c.proc=='Tonsillectomy').boxes.find(b=>b.title.startsWith('I ')).l[0]")=='Propofol 100–120 mg (2.5–3 mg/kg)')
    st('sheets');pg.wait_for_timeout(300);pg.locator('#picbox').scroll_into_view_if_needed();pg.screenshot(path=O+'u-sheets.png');C('[data-a="copytext"]');ok('copy text','CASE 1' in J("navigator.clipboard.readText()"))
    with pg.expect_download() as d: C('.outs [data-a="save:1"]')
    d.value.save_as(O+'peds.pdf')
    for w in range(1,81,7): pass
    # caps over a weight/age sweep
    bad=J("""(()=>{const o=[];for(const [a,w] of [[1,10],[3,14],[7,24],[10,33],[14,60],[17,110]]){const r=__map.peds({f:{age:String(a),wt:String(w),sex:'M'},v:{}},1)[0][1];o.push([a,w,...r])}return o})()""");[print('  ',x[0],'y',x[1],'kg |',' | '.join(x[2:])) for x in (bad[0],bad[-1])]
    # library, reuse, delete
    C('#menu');C('#dbody [data-a=lib]');pg.screenshot(path=O+'u-lib.png');pg.fill('#lq','cysto');ok('library search',pg.locator('#llist .lr').count()==1);C('[data-a="by:cat"]');ok('by type','Urology' in pg.inner_text('#llist'));C('#dlg [data-a="newday"]');C('#menu');C('#dbody [data-a=lib]');C('[data-a^="reuse"]');ok('reuse blanks patient',pg.input_value('#cf-age')=='' and pg.input_value('#cf-proc')!='')
    C('#menu');C('#dbody [data-a=tpls]');pg.wait_for_timeout(100);pg.screenshot(path=O+'u-tpl.png')
    with pg.expect_download() as d: C('[data-a="sitecopy"]')
    d.value.save_as(O+'copy.html');pg2=cx.browser.new_page();pg2.goto('file://'+O+'copy.html');pg2.wait_for_timeout(400);ok('app copy carries template',pg2.evaluate("__map.SHARED.fields.find(f=>f.id=='surg').l")=='Attending surgeon');pg2.close()
    pg.keyboard.press('Escape')
    # eight cases + long text + hostile template
    r=J("""async()=>{const e=await __map.unpack(await __map.pack({name:'<img src=x onerror=alert(1)>',boxes:[{id:'__proto__',label:'<script>1</scr'+'ipt>',chips:[{l:'"><img src=x onerror=window.PWN=1>',o:['a:b']}]}],fields:[],day:[],ref:[],room:[]}));return [e.name,e.boxes[0].id]}""");ok('hostile template cleaned',r[1]!='__proto__',r)
    C('#menu');C('#dbody [data-a=tpls]');pg.fill('#ans',J("""__map.pack({name:'<img src=x onerror=window.PWN=1>',boxes:[{id:'zz',g:'patient',label:'<img src=x onerror=window.PWN=1>',chips:[{l:'"><img src=x onerror=window.PWN=1>',o:['a:b']}]}],fields:[],day:[],ref:[],room:[]})"""));C('[data-f=import] button');pg.wait_for_timeout(200);st('patient');pg.wait_for_timeout(200);C('.box .chip');C('.opt');ok('no injection',J("window.PWN")is None and J("document.querySelectorAll('img[src=x]').length")==0 and 'undefined' not in J("__map.asText(1)"),J("__map.asText(1)"))
    ok('page errors',not er,er)
    # no-Claude frame: sandboxed like claude.ai's public view
    pg3=b.new_page(viewport={'width':390,'height':844});e3=[];pg3.on('pageerror',lambda e:e3.append(str(e)));open(O+'frame.html','w').write('<iframe sandbox="allow-scripts" style="width:100%;height:800px" src="../dist/art/index.html"></iframe>')
    pg3.goto('http://127.0.0.1:8123/test/frame.html');pg3.wait_for_timeout(900);f=pg3.frames[1];print(e3,f.url);ok('frame loads w/o storage','Not saved' in f.inner_text('#stat'),f.inner_text('#stat'));f.click('#menu');f.click('#dbody [data-a=example]');f.click('#steps [data-a="step:sheets"]');f.click('.outs [data-a="save:1"]');pg3.wait_for_timeout(1500);ok('picture fallback',f.locator('#picbox img').count()==2);ok('frame errors',not e3,e3)
    src=f.locator('#picbox img').first.get_attribute('src');import base64;open(O+'pic.png','wb').write(base64.b64decode(src.split(',')[1]));
    b.close()
