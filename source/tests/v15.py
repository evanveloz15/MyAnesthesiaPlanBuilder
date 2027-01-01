# 6.12: details last 3 days, reprint, erase now, print a past case, one save button that follows the choice
import sys,os,subprocess;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _open,_agree
from playwright.sync_api import sync_playwright
n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:500])
U='http://127.0.0.1:8123/dist/site/index.html'
SEED="""()=>{const S=__map.S,D=864e5,f=n=>{const t=new Date(Date.now()+n*D);return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};S.days={};for(const [id,n,ed] of [['up',1,0],['y1',-1,-1],['y3',-3,-4],['y5',-5,-5],['e5',-5,0]])S.days[id]={id,ts:Date.now()+ed*D,f:{date:f(n),staff:'Rivera',room:'8',senior:'',intern:'',goal:''},cases:[{id:id+'c',f:{proc:'Total hip arthroplasty',age:'76',sex:'F',wt:'60',ht:'160',start:'07:30',cat:'Orthopedics'},wb:'u',st:'ett',v:{cardiac:{t:'typed '+id,c:{htn:{l:'HTN',d:'',k:[]}}},i:{t:'',c:{propofol:{l:'Propofol',d:'',k:[]}}}}}]};S.cur='up';S.ui={begun:1};dispatchEvent(new Event('pagehide'))}"""
def text(pg,sel):
    with pg.expect_download() as d:pg.click(sel)
    f='/tmp/s15.pdf';d.value.save_as(f);return d.value.suggested_filename,subprocess.run(['pdftotext','-raw',f,'-'],capture_output=True,text=True).stdout
with sync_playwright() as p:
    b=p.chromium.launch()
    # default date: before 9 AM means today, later means the next weekday
    for h,want in((6,'2026-12-29'),(10,'2026-12-30'),(17,'2026-12-30')):
        cx=b.new_context(timezone_id='America/New_York');pg=cx.new_page();pg.clock.install(time=f'2026-12-29T{h:02d}:05:00-05:00');pg.goto(U+'#new');pg.wait_for_timeout(200);v=pg.evaluate("__map.S.days[__map.S.cur].f.date");ok(f'date default at {h}:05',v==want,v);cx.close()
    for W in(390,1280):
        pg=b.new_page(viewport={'width':W,'height':844},accept_downloads=True);er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate
        pg.goto(U+'#new');pg.wait_for_timeout(300);J(SEED);pg.reload();pg.wait_for_timeout(500)
        d=J("Object.fromEntries(Object.entries(__map.S.days).map(([k,d])=>[k,!!d.done]))");ok('erased only after 3 days',d=={'up':False,'y1':False,'y3':False,'y5':True,'e5':False},d)
        pg.click('#homeb');t=pg.inner_text('.hx');ok('home splits upcoming and recent','Upcoming' in t and 'Recent, ready to reprint' in t and 'erase after' in t and pg.locator('.rcl .lr').count()==3,t)
        pg.click('[data-a="reprint:y1"]');pg.wait_for_timeout(300);ok('lands on the sheets',J("document.body.dataset.step")=='sheets' and J("__map.S.cur")=='y1');fn,tx=text(pg,'.outs [data-a^="save:"]');ok('reprint has everything','with Quick Reference' in fn and 'yped y1' in tx and 'NEUROMUSCULAR' in tx and '76F' in tx,(fn,tx[:300]))
        ok('says what is in each',"Quick Reference" in pg.inner_text('.ver [data-a="pv:1"]') and 'No Quick Reference' in pg.inner_text('.ver [data-a="pv:0"]') and pg.locator('.th img').count()==3)
        pg.click('.ver [data-a="pv:0"]');fn,tx=text(pg,'.outs [data-a^="save:"]');ok('plan only has no drugs','Plan Only' in fn and 'NEUROMUSCULAR' not in tx,fn);ok('bottom button agrees','plan only' in pg.inner_text('#bar'));pg.click('.wp summary >> nth=0');ok('explains the missing reference','Not in Plan only' in pg.inner_text('.wp'));pg.click('.wp [data-a="pv:1"]');ok('switch back',J('__map.S.ui.pv')==1)
        J("()=>{window.open=()=>{window.__o=(window.__o||0)+1;return {}}}");pg.click('[data-a=openpdf]');ok('open to print',J('window.__o')==1)
        pg.click('#homeb');pg.click('[data-a="erasenow:y1"]');pg.click('[data-a="erasenow2:y1"]');ok('erase now',J("__map.S.days.y1.done")==1 and 'typed y1' not in J("JSON.stringify(localStorage)"))
        J("document.querySelector('[data-a=lib]').click()");pg.wait_for_timeout(150);J("document.querySelector('[data-a^=\"seecase:y1\"]').click()");pg.wait_for_timeout(150);fn,tx=text(pg,'[data-a^=printpast]');ok('past case prints, with drugs, no patient','hip arthroplasty' in tx.lower() and 'NEUROMUSCULAR' in tx and '76' not in tx.split('NEUROMUSCULAR')[0][:400],tx[:500])
        ok('fits',J("document.documentElement.scrollWidth<=innerWidth"));ok('no errors',not er,er)
    h=open('/home/claude/map/dist/site/index.html').read(300000);ok('search engine tags',all(x in h for x in('rel="canonical"','application/ld+json','index,follow','VPMIAME')) and 'noindex' not in h)
    b.close()
print('fails',n[0])
