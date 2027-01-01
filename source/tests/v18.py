# 6.15: clear all cases or the example from the top, always asks first, Undo works
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _open,_agree
from playwright.sync_api import sync_playwright
n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:500])
U='http://127.0.0.1:8123/dist/site/index.html'
SEED="""a=>{const S=__map.S,D=864e5,f=n=>{const t=new Date(Date.now()+n*D);return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};S.days={};for(const [id,n,k] of a)S.days[id]={id,ts:Date.now(),f:{date:f(n),staff:'Rivera',room:'8',senior:'',intern:'',goal:''},cases:[...Array(k)].map((_,i)=>({id:id+i,f:{proc:['Total hip arthroplasty','TURP','Laparoscopic cholecystectomy with a long name to wrap'][i%3],age:'50',cat:''},wb:'u',st:'ett',v:{i:{t:'note '+id+i,c:{}}}}))};S.cur=a[0][0];S.ui={begun:1,step:'plan'};dispatchEvent(new Event('pagehide'))}"""
CS="__map.S.days[__map.S.cur].cases"
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in(320,390,1280):
        pg=b.new_page(viewport={'width':W,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate
        fit=lambda:J("document.documentElement.scrollWidth<=innerWidth")
        def undo():
            pg.evaluate("document.querySelector('#undo').click()");pg.wait_for_timeout(100)
        def seed(a):J(SEED,a);pg.reload();pg.wait_for_timeout(400)
        pg.goto(U+'#new');pg.wait_for_timeout(300);ok('hidden with a blank case',not pg.locator('#clrall').is_visible())
        seed([['a',1,3],['b',2,2]]);ok('visible on every step, whole button on screen',pg.locator('#clrall').is_visible() and J("(()=>{const r=document.querySelector('#clrall').getBoundingClientRect(),q=document.querySelector('#cases').getBoundingClientRect();return r.right<=innerWidth&&r.left>=q.right&&r.height>=44})()"));ok('fits',fit());pg.screenshot(path=f'/tmp/s18-{W}-top.png')
        pg.click('#clrall');t=pg.inner_text('#dbody');ok('asks and lists the cases','Clear all 3 cases?' in t and 'TURP' in t and 'Cancel' in t and J(CS+'.length')==3,t);pg.screenshot(path=f'/tmp/s18-{W}-ask.png');pg.click('#dbody [data-a=close]');ok('cancel keeps them',J(CS+'.length')==3)
        pg.click('#clrall');pg.click('[data-a=clearcase2]');ok('only this case',J(CS+'.length')==3 and not J(CS+'[0].f.proc') and J(CS+'[1].f.proc')=='TURP');pg.click('[data-a=putback]');ok('put back',J(CS+'[0].f.proc')=='Total hip arthroplasty')
        pg.click('#clrall');pg.click('[data-a^=clrall2]');ok('all cleared, day kept',J(CS+'.length')==1 and not J(CS+'[0].f.proc') and J("__map.S.days.a.f.staff")=='Rivera' and J("document.body.dataset.step")=='case' and not pg.locator('#clrall').is_visible());ok('other day untouched',J("__map.S.days.b.cases.length")==2)
        undo();ok('undo brings back all',J(CS+'.length')==3 and J(CS+'[2].v.i.t')=='note a2')
        J("document.querySelector('#clrall').click()");pg.click('[data-a^=clrall2]');pg.reload();pg.wait_for_timeout(400);ok('stays cleared after reload','note a' not in J("JSON.stringify(localStorage)") and J("__map.S.days.b.cases.length")==2)
        # one case
        seed([['a',1,1]]);J("document.querySelector('[data-a=\"step:case\"]').click()");pg.wait_for_timeout(100);ok('one clear button for one case',pg.locator('.caseh [data-a=clrall]').inner_text()=='Clear' and pg.locator('[data-a=clearcase]').count()==0 and not pg.locator('#casebar').is_visible());pg.click('.caseh [data-a=clrall]');ok('asks for one','Clear this case?' in pg.inner_text('#dbody') and pg.locator('[data-a=clearcase2]').count()==0);pg.click('[data-a^=clrall2]');ok('one cleared',not J(CS+'[0].f.proc'))
        # a past day still open at the top
        seed([['old',-1,2]]);J("document.querySelector('#clrall').click()");pg.click('[data-a^=clrall2]');ok('past day replaced by a new one',J("!__map.S.days.old") and J(CS+'.length')==1);undo();ok('and undo',J("__map.S.days.old.cases.length")==2)
        # home
        seed([['a',1,3],['b',2,2]]);pg.click('#homeb');pg.wait_for_timeout(150);ok('home fits',fit());pg.screenshot(path=f'/tmp/s18-{W}-home.png');pg.click('[data-a="clrall:b"]');t=pg.inner_text('#dbody');ok('home asks','Clear all 2 cases?' in t and 'Clear only' not in t,t);pg.click('[data-a="clrall2:b"]');ok('that day gone, still home',J("!__map.S.days.b") and J("__map.S.days.a.cases.length")==3 and J("document.body.dataset.step")=='home' and pg.locator('.ipw').count()==1)
        # the example, twice, with own work underneath
        for _ in(1,2):J("document.querySelector('[data-a=example]').click()");pg.wait_for_timeout(200);pg.click('#homeb') if _==1 else 0
        ok('example: one clear button',pg.locator('#exnote [data-a=clrall]').is_visible() and not pg.locator('#clrall').is_visible());ok('example fits',fit());pg.screenshot(path=f'/tmp/s18-{W}-ex.png');pg.click('#exnote [data-a=clrall]');ok('example asks','Clear the example?' in pg.inner_text('#dbody') and J("__map.S.days[__map.S.cur].ex")==1);pg.click('[data-a^=clrall2]')
        ok('example gone, own cases kept',J("Object.values(__map.S.days).filter(d=>d.ex).length")==0 and J("__map.S.days.a.cases.length")==3 and not J(CS+'[0].f.proc'));pg.reload();pg.wait_for_timeout(400);ok('still gone after reload',J("Object.values(__map.S.days).filter(d=>d.ex).length")==0)
        ok('no errors',not er,er);pg.close()
    b.close()
print('fails',n[0])
