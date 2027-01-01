# 6.19: every tool says what it does, and one thing has one name everywhere
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import _open,_agree
from playwright.sync_api import sync_playwright
n=[0]
def ok(l,c,x=''):n[0]+=not c;print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:500])
TOOLS={'medlist':'Home medication guide','casedoses':'Doses for this case','refview':'Quick Reference','calc':'Calculators','crisis':'Emergency cards'}
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in(320,390,1280):
        pg=b.new_page(viewport={'width':W,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate;pg.goto('http://127.0.0.1:8123/dist/site/index.html#new');pg.wait_for_timeout(300)
        J("()=>{const S=__map.S,c=S.days[S.cur].cases[0];S.ui.begun=1;S.ui.home=0;S.ui.step='plan';c.f={proc:'Laparoscopic cholecystectomy',start:'07:30',age:'45',wt:'70',ht:'175',sex:'M'};dispatchEvent(new Event('pagehide'))}");pg.reload();pg.wait_for_timeout(300)
        for a,name in TOOLS.items():
            pg.click('[data-a=menu]');pg.wait_for_timeout(80);t=pg.locator(f'#dbody [data-a={a}]');ok(f'{W} {name}: named and described in the menu',t.locator('b').inner_text()==name and len(t.locator('small').inner_text())>20);t.click();pg.wait_for_timeout(120);ok('window has the same name',pg.locator('#dbody h2').first.inner_text().strip().startswith(name),pg.locator('#dbody h2').first.inner_text());ok('fits',J("(()=>{const e=document.querySelector('#dbody');return e.scrollWidth<=e.clientWidth+1})()"));pg.click('#dclose')
        pg.click('[data-a=menu]');q=J("""()=>[...document.querySelectorAll('#dbody button')].filter(e=>e.scrollWidth>e.clientWidth+1||[...e.children].some(c=>{const r=c.getBoundingClientRect(),z=e.getBoundingClientRect();return r.right>z.right+1||r.bottom>z.bottom+1})).map(e=>e.innerText)""");ok('menu text stays inside its buttons',not q,q);pg.click('#dclose')
        for s,want in(('plan',('casedoses','refview','calc','crisis')),('patient',('medlist','calc','crisis'))):
            J("s=>{__map.S.ui.step=s;dispatchEvent(new Event('pagehide'))}",s);pg.reload();pg.wait_for_timeout(250)
            for a in want:ok(f'{s}: {TOOLS[a]}',pg.locator(f'.find [data-a={a}]').inner_text()==TOOLS[a])
            pg.click('[data-a="tip:tools"]');pg.wait_for_timeout(80);ok(f'{s}: i explains the tools first',all(x in pg.inner_text('#tipbox') for x in('Home medication guide','Doses for this case','Quick Reference')));pg.keyboard.press('Escape')
        T=J("document.documentElement.innerHTML.replace(/<script[\\s\\S]*?<\\/script>/g,'')");ok('old names gone',not any(x in T for x in('Reference sheet','drug reference','Emergency reference')));ok('page fits',J("document.documentElement.scrollWidth<=innerWidth"));ok('no errors',not er,er);pg.close()
    # sources are named, never 'textbook' or 'one trial'
    pg=b.new_page(viewport={'width':390,'height':900});pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300)
    T=pg.evaluate("()=>JSON.stringify([window.PEDD,window.DOSRC,window.HELP,window.TIPS])");import re;v=re.findall(r'(?i)[^"]{0,40}(?:textbook:|\\bone (?:small |adult )?trial|\\bone study|published adult|published review|(?<!FDA )(?<!propofol )\\blabel: )[^"]{0,30}',T);ok('no vague sources',not v,v[:6])
    R=pg.evaluate("()=>PEDD.flatMap(g=>g[1]).filter(r=>!r[9]||/FDA label(;|$)/.test(r[9])).map(r=>r[0])");ok('every pediatric dose names its source and which label',not R,R)
    for a,w,o,c,want in(('5','18','m2','tiva',('Morgan & Mikhail, 7th ed., ch. 42: 60 to 250','Paediatr Anaesth, 1999','Source: FDA label (Pfizer, Sep 2026)')),('45','70','m2','dexmedetomidine',('Source: FDA label, rev. Oct 2026',))):
        pg.evaluate("a=>{const S=__map.S,c=S.days[S.cur].cases[0];S.ui.begun=1;S.ui.home=0;S.ui.step='plan';S.ui.open=a[2];c.v={};c.f={proc:'x',start:'07:30',age:a[0],wt:a[1],sex:'F'};dispatchEvent(new Event('pagehide'))}",[a,w,o]);pg.reload();pg.wait_for_timeout(250);pg.click(f'[data-a="chip:{o}:{c}"]');pg.wait_for_timeout(80);J2=pg.evaluate;J2("document.querySelector('.cdn').open=true");t=pg.inner_text(f'#box-{o}');ok(f'{c} at {a} y shows its sources',all(x in t for x in want),t[-900:])
    b.close()
print('fails',n[0])
