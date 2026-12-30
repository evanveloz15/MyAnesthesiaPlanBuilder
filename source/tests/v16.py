# 6.13: plan review catches spelling, unfinished lines, impossible dates, tube without paralytic, conflicts
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _open,_agree
from playwright.sync_api import sync_playwright
n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:600])
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in(320,390,1280):
        pg=b.new_page(viewport={'width':W,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate
        pg.goto('http://127.0.0.1:8123/dist/site/index.html#new');pg.wait_for_timeout(300)
        J("""()=>{const S=__map.S,d=S.days[S.cur],c=d.cases[0];S.ui.begun=1;c.f={proc:'Left wrist ligament repair',age:'30',sex:'M',wt:'80',ht:'180',start:'07:30'};const k=(l,d='',k=[])=>({l,d,k});c.v={neuro:{t:'',c:{anxiety:k('Anxiety')}},airway:{t:'Malenpati 2',c:{}},meds:{t:'Albuterol 03/3036',c:{}},i:{t:'',c:{propofol:k('Propofol','',[2]),fentanyl:k('Fentanyl','',[1])}},a:{t:'',c:{ett:k('ETT','',['7.5'])}},e:{t:'Dexmedetomodine 20 mcg',c:{'deep-extubation':k('Deep'),'smooth-awake-extubation':k('Awake')}},consid:{t:'Block preop, considerations:',c:{}}};S.ui.step='sheets';dispatchEvent(new Event('pagehide'))}""");pg.reload();pg.wait_for_timeout(400)
        L=lambda:J("__map.checks?__map.checks().map(x=>x.m).join('|'):[...document.querySelectorAll('.chk button')].map(e=>e.textContent).join('|')")
        t=L();ok('all found',all(x in t for x in('ETT planned without a paralytic','Awake and deep','Unfinished line','03/3036','"Malenpati"','"Dexmedetomodine"')),t)
        ok('summary reads as a sentence','with anxiety' in J("__map.model().cases[0].big.join()"),J("__map.model().cases[0].big.join()"))
        ok('review sits before save',J("(()=>{const r=s=>document.querySelector(s).getBoundingClientRect().top;return r('.rvw')<r('.outs')})()"));ok('fits',J("document.documentElement.scrollWidth<=innerWidth"))
        pg.locator('.spx').first.scroll_into_view_if_needed();pg.screenshot(path=f'/tmp/s16-{W}.png')
        pg.locator('[data-a^="spfix:"]').first.click();pg.wait_for_timeout(100);ok('one corrected',J("document.querySelectorAll('.spx').length")==1);pg.click('#undo') if W>400 else J("document.querySelector('#undo').click()");pg.wait_for_timeout(100);ok('undo',J("document.querySelectorAll('.spx').length")==2);pg.click('[data-a=spall]');pg.wait_for_timeout(100);ok('all corrected','Mallampati 2' in J("JSON.stringify(__map.S.days[__map.S.cur].cases[0].v)") and 'Dexmedetomidine 20' in J("JSON.stringify(__map.S.days[__map.S.cur].cases[0].v)"))
        J("""()=>{const c=__map.S.days[__map.S.cur].cases[0];c.v.i.c.rocuronium={l:'Rocuronium',d:'',k:[0.6]};c.v.m={t:'Twitch monitor, only if requested',c:{}};document.querySelector('.ver [data-a="pv:1"]').click()}""");t=L();ok('paralytic clears it, conditional monitor flagged','without a paralytic' not in t and 'conditional' in t,t)
        J("""()=>{const c=__map.S.days[__map.S.cur].cases[0];c.f.age='8';delete c.v.i.c.rocuronium;document.querySelector('.ver [data-a="pv:1"]').click()}""");ok('not under 12','without a paralytic' not in L())
        ok('no errors',not er,er)
    ok('good words left alone',J("w=>spell(w)",'Hypotensive after extubation, cardiology follow-up, titrate propofol, atorvastatin, bradycardic, typical')==[],J("w=>spell(w)",'Hypotensive after extubation, cardiology follow-up, titrate propofol, atorvastatin, bradycardic, typical'))
    b.close()
print('fails',n[0])
