from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
U='http://127.0.0.1:8123/dist/site/index.html#new'
with sync_playwright() as p:
    for eng in('webkit','chromium'):
        b=p.webkit.launch() if eng=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);d={k:v for k,v in p.devices['iPhone 15'].items() if k!='default_browser_type'}
        cx=b.new_context(**d);cx.add_init_script("navigator.canShare=()=>true;navigator.share=async o=>{window.__sh=[o.files[0].name,o.files[0].size]}");pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto(U);pg.wait_for_timeout(300);J=pg.evaluate;print(eng)
        ok('day details start closed',not J("document.querySelector('.dayc').open"));pg.fill('#df-room','4');pg.fill('#df-staff','Smith');pg.tap('#steps [data-a="step:patient"]');pg.tap('#steps [data-a="step:case"]');ok('day stays as I left it',J("document.querySelector('.dayc').open"));ok('day line',['OR 4' in pg.inner_text('.dayc summary')][0],pg.inner_text('.dayc summary'))
        pg.tap('.dayc summary');pg.wait_for_timeout(100);pg.tap('[data-a="sex:M"]');ok('stays closed if I close it',not J("document.querySelector('.dayc').open"))
        pg.fill('#cf-age','60');pg.fill('#cf-wt','220');pg.tap('[data-a=unit]');ok('lb button',J("__map.model().cases[0].h.wtht")=='99.79 kg' or '99.8 kg' in J("__map.model().cases[0].h.wtht"),J("__map.model().cases[0].h.wtht"))
        pg.tap('#undo');ok('undo unit',J("__map.model().cases[0].h.wtht")=='220 kg');pg.tap('#undo');ok('undo typing',J("__map.model().cases[0].h.wtht")=='');pg.fill('#cf-wt','100')
        pg.tap('#steps [data-a="step:patient"]');pg.tap('[data-a="open:cardiac"]');pg.tap('[data-a="chip:cardiac:htn"]');pg.tap('#steps [data-a="step:wrap"]');ok('plain HTN: no ACEi nudge',pg.locator('#box-ifthen .sug').count()==0);pg.tap('#steps [data-a="step:patient"]');pg.tap('[data-a="open:cardiac"]');pg.tap('[data-a="opt:cardiac:htn:on ACEi/ARB"]');pg.tap('#steps [data-a="step:wrap"]');pg.tap('#box-ifthen .sug [data-a^="sug:ifthen:low-bp"]');L=lambda:J("__map.model().cases[0].boxes.find(b=>b.title.startsWith('CONTING')).l[0]");ok('default + pick',L()=='Hypotension → phenylephrine; vasopressin if refractory (ACEi/ARB)',L())
        pg.tap('#bar [data-a=create]');pg.tap('.outs [data-a="save:1"]');pg.wait_for_timeout(300);ok('phone share sheet gets the PDF',(J('window.__sh')or[''])[0].endswith('.pdf'),J('window.__sh'))
        pg.wait_for_timeout(400);sz=J("localStorage.getItem('my-anesthesia-plan.v1').length");ok('slim save',sz<2500,sz)
        # other tab
        p2=cx.new_page();p2.goto(U);p2.wait_for_timeout(300);p2.tap('#steps [data-a="step:case"]');p2.fill('#cf-surg','Newname');p2.wait_for_timeout(1500);pg.wait_for_timeout(1200);ok('other tab picked up',J("__map.model().cases[0].h.surg")=='Newname',J("__map.model().cases[0].h.surg"));p2.close()
        # stale day
        J("()=>{const S=__map.S;S.days[S.cur].f.date='2020-01-06'}");pg.tap('#steps [data-a="step:plan"]');ok('old-day prompt',pg.is_visible('#old') and '01/06' in pg.inner_text('#old'));pg.tap('#old [data-a=newday]');ok('new weekday',J("(()=>{const [y,m,d]=__map.S.days[__map.S.cur].f.date.split('-');return new Date(y,m-1,d).getDay()%6})()")!=0 and not pg.is_visible('#old'));pg.tap('#menu');pg.tap('#dbody [data-a=lib]');ok('old day kept',J("Object.values(__map.S.days).some(d=>d.f.date=='2020-01-06')"));pg.tap('#dclose')
        pg.reload();pg.wait_for_timeout(300);ok('reload fine',J("Object.keys(__map.S.days).length")==2)
        # a year of cases
        r=J("()=>{const S=__map.S,o=JSON.stringify(Object.values(S.days)[0]);for(let i=0;i<250;i++){const d=JSON.parse(o);d.id='y'+i;d.cases=Array.from({length:4},()=>JSON.parse(JSON.stringify(d.cases[0])));S.days['y'+i]=d}return 1}");t=J("()=>{const t=performance.now();document.querySelector('#steps [data-a=\"step:plan\"]').click();document.querySelector('.bh').click();return Math.round(performance.now()-t)}");ok('1000 saved cases still fast',t<400,t);print('  ms',t)
        ok('errors',not er,er);b.close()
