# every theme, light and dark, every new screen: contrast and accessibility rules (axe), sideways scroll, small targets, first-visit flow
from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
F='http://127.0.0.1:8123/dist/site/index.html';axe=open('/home/claude/map/vendor/axe/package/axe.min.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);iss={}
    for sch in('light','dark'):
        for look in('teal','navy','sea','land','air','white','slate','plum','monitor'):
            for w,h in((360,740),(1300,850)):
                for z in((0,1) if look in('teal','monitor') else (0,)):
                    cx=b.new_context(viewport={'width':w,'height':h},color_scheme=sch,reduced_motion='reduce');cx.add_init_script(f"localStorage.setItem('map-look','{{\"t\":\"{look}\",\"m\":\"auto\",\"z\":{z}}}')");pg=cx.new_page();pg.goto(F);pg.wait_for_timeout(250)
                    def chk(s):
                        pg.wait_for_timeout(60);o=pg.evaluate('document.documentElement.scrollWidth-innerWidth')
                        if o>0: iss[f'{look} {w} z{z} {s} scrolls sideways {o}']=1
                        pg.evaluate(axe);r=pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','best-practice']}).then(r=>r.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].html.slice(0,120),(v.nodes[0].any[0]||{}).message||'']))")
                        for v in r: iss[f'{sch} {look} {w} {s} '+' | '.join(map(str,v))]=1
                        for x in pg.evaluate("[...document.querySelectorAll('button,input:not([type=file]),select,summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<40||r.width<28)&&!e.disabled&&e.id!=='tname'&&!e.classList.contains('i')}).map(e=>(e.dataset.a||e.id||e.textContent).slice(0,30))"): iss[f'small target {s} {x}']=1
                    chk('home');pg.click('#menu');chk('menu');pg.click('#dbody [data-a=medlist]');pg.fill('#medin','lisinopril, ozempic, eliquis, foobarzol, ezetimibe');chk('meds');pg.click('#dclose');
                    for a in('calc','crisis','privacy','feedback','about'): pg.click('#menu');pg.click(f'#dbody [data-a={a}]');chk(a);(pg.click('#dbody [data-a=legal]'),chk('legal')) if a=='about' else None;pg.click('#dclose')
                    pg.click('#menu');pg.click('#dbody [data-a=appearance]');chk('appearance');pg.click('#dclose');pg.click('#menu');pg.click('#dbody [data-a=how]');chk('how');pg.click('#dclose');pg.click('.home .hl [data-a=example]');chk('case')
                    pg.click('#steps [data-a="step:patient"]');pg.fill('#find','ozem');chk('find');pg.click('#steps [data-a="step:plan"]');chk('plan');pg.click('#steps [data-a="step:sheets"]');chk('sheets');pg.click('#menu');pg.click('#dbody [data-a=lib]');chk('library');pg.click('#dclose');cx.close()
    print('\n'.join(iss) or 'no issues')
    # first visit
    cx=b.new_context(viewport={'width':390,'height':844});pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto(F);pg.wait_for_timeout(300);J=pg.evaluate
    ok('first visit opens the start page',J("document.body.dataset.step")=='home' and pg.locator('.hs svg').count()==2);ok('sample leaves no trace',J("!__map.S.days.sample && Object.keys(__map.S.days).length==1"))
    pg.click('[data-a=fresh]');ok('start opens the form with a guide',pg.locator('#cf-proc').is_visible() and 'Step 1 of 5' in pg.inner_text('.gd'));pg.reload();pg.wait_for_timeout(200);ok('start page does not come back',J("document.body.dataset.step")=='case')
    pg.fill('#cf-proc','Mastec');pg.click('#plist button >> nth=0');pg.fill('#cf-age','55');pg.click('[data-a="sex:F"]');pg.fill('#cf-wt','80');pg.click('#steps [data-a="step:patient"]');ok('case marked complete',pg.locator('#steps .st >> nth=0').locator('i.ok').count()==1)
    pg.fill('#find','apixaban');pg.click('[data-a="find:endo:anticoagulant"]');ok('medication finds the condition',J("!!__map.S.days[__map.S.cur].cases[0].v.endo.c.anticoagulant") and pg.locator('#box-endo .det').count()==1)
    pg.fill('#find','rsi');pg.wait_for_timeout(50);ok('finds plan items from any step',pg.locator('[data-a="find:i:rsi"]').count()==1)
    pg.click('.gd [data-a=guideoff]');ok('guide hides',pg.locator('.gd').count()==0);pg.click('#steps [data-a="step:wrap"]');ok('one clear next button on Review',pg.locator('#bar button').all_inner_texts()==['Back','Generate sheets'],pg.locator('#bar button').all_inner_texts())
    pg.click('#menu');pg.click('#dbody [data-a=how]');pg.click('#dbody [data-a=home]');ok('start page can be reopened',pg.locator('.ip').count()==1);pg.click('.ip');ok('plan still there',J("__map.S.days[__map.S.cur].cases[0].f.proc")!='')
    pg.click('#menu');pg.click('#dbody [data-a=appearance]');pg.click('[data-a="look:t:plum"]');pg.reload();pg.wait_for_timeout(200);ok('theme is remembered',J("document.documentElement.dataset.look")=='plum');ok('errors',not er,er)
    # someone who already has plans never sees it
    cx2=b.new_context();q=cx2.new_page();q.goto(F);s=J("localStorage.getItem('my-anesthesia-plan.v1')");q.evaluate("s=>{const o=JSON.parse(s);delete o.ui;localStorage.setItem('my-anesthesia-plan.v1',JSON.stringify(o))}",s);q=cx2.new_page();q.goto(F);q.wait_for_timeout(200);ok('existing user goes straight to the form',q.evaluate("document.body.dataset.step")=='case' and q.locator('.gd').count()==0);b.close()
