# 6.16: no preselected dexamethasone dose or midazolam, i beside options, teen amounts off
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import _open,_agree
from playwright.sync_api import sync_playwright
def ok(l,c,x=''):print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:600])
U='http://127.0.0.1:8123/dist/site/index.html'
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in(320,390,1280):
        pg=b.new_page(viewport={'width':W,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate
        pg.goto(U+'#new');pg.wait_for_timeout(300)
        def case(f,proc='Laparoscopic cholecystectomy'):
            J("""a=>{const S=__map.S,c=S.days[S.cur].cases[0];S.ui.begun=1;c.v={};c.st='';c.f={start:'07:30'};S.ui.step='case';S.ui.home=0;dispatchEvent(new Event('pagehide'))}""");pg.reload();pg.wait_for_timeout(300)
            pg.fill('#cf-proc',proc);pg.wait_for_timeout(250);pg.keyboard.press('ArrowDown');pg.keyboard.press('Enter');pg.wait_for_timeout(300)
            J("a=>{const S=__map.S,c=S.days[S.cur].cases[0];Object.assign(c.f,a);S.ui.step='plan';S.ui.open='e';dispatchEvent(new Event('pagehide'))}",f);pg.reload();pg.wait_for_timeout(350)
        case({'age':'45','sex':'F','wt':'120','ht':'165'})
        v=J("(()=>{const c=__map.S.days[__map.S.cur].cases[0];return JSON.stringify([c.st,c.v.e.c.dexamethasone,(c.v.p||{}).c])})()")
        ok('dexamethasone on the plan with no dose, midazolam not picked','"k":[]' in v and 'midazolam' not in v,v)
        t=pg.inner_text('#form');ok('range shows without tapping','Usual nausea dose: 4 to 8 mg' in t,t[-1500:]);ok('dose order',[x.strip() for x in pg.locator('[data-a^="opt:e:dexamethasone"]').all_inner_texts()]==['4 mg','8 mg','10 mg'])
        i=pg.locator('[data-a="tip:chip:e:dexamethasone"]');ok('one i beside the name',i.count()==1);o=J("document.querySelector('[data-dx$=\":e:dexamethasone\"]').open");i.click();pg.wait_for_timeout(150);t=pg.inner_text('#tipbox');ok('i opens the guidance','Fifth Consensus' in t and '10 mg is above' in t,t);ok('row did not toggle',J("document.querySelector('[data-dx$=\":e:dexamethasone\"]').open")==o)
        pg.screenshot(path=f'/tmp/s19-{W}-e.png');pg.keyboard.press('Escape');ok('fits',J("document.documentElement.scrollWidth<=innerWidth"))
        if W==1280:
            pg.mouse.move(5,5);pg.locator('[data-a="tip:chip:e:ondansetron"]').hover();pg.wait_for_timeout(150);ok('hover shows it',pg.locator('#tipbox').is_visible() and 'near the end' in pg.inner_text('#tipbox'))
        J("__map.S.ui.open='i';dispatchEvent(new Event('pagehide'))");pg.reload();pg.wait_for_timeout(300);t=pg.inner_text('#form');ok('weight i',pg.locator('[data-a="tip:wb"]').count()==1);pg.click('[data-a="tip:wb"]');pg.wait_for_timeout(120);ok('weight guide','Adjusted' in pg.inner_text('#tipbox'));pg.screenshot(path=f'/tmp/s19-{W}-i.png');pg.keyboard.press('Escape')
        J("__map.S.ui.step='sheets';dispatchEvent(new Event('pagehide'))");pg.reload();pg.wait_for_timeout(500);ok('review flags the missing dose','Dexamethasone has no dose selected' in pg.inner_text('.chk'),pg.inner_text('.chk')[:900])
        ops=J("()=>__map.build(true).pages.map(p=>p.ops.filter(o=>o.k==='t').map(o=>o.s).join('|')).join('|')");ok('printed reference',all(x in ops for x in('Dexamethasone 4–8 mg at induction','Bupivacaine 2 mg/kg plain','Labetalol 5–20 mg')),ops[-3000:])
        case({'age':'16','sex':'M','wt':'63','ht':'175'},'Wrist arthroscopy');t=J("JSON.stringify(__map.model().cases[0].secs)");ok('teen: no amounts',' mcg (' not in t and ' mg (' not in t,t[-900:]);J("__map.S.ui.open='i';dispatchEvent(new Event('pagehide'))");pg.reload();pg.wait_for_timeout(300);ok('teen note','Under 18: amounts are not calculated' in pg.inner_text('#form'))
        pg.goto(U+'#doses');pg.reload();pg.wait_for_timeout(300);ok('teen group hidden','Ages 12' not in pg.inner_text('#dbody'))
        ok('no errors',not er,er)
    b.close()
