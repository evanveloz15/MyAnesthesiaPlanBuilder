# 6.11: approved wording is on the site and on the printed sheets
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _open
from playwright.sync_api import sync_playwright
n=0
def ok(l,c,x=''):
    global n;n+=0 if c else 1;print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:400])
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('http://localhost:8123/dist/site/index.html');pg.wait_for_timeout(500)
    d=pg.evaluate("()=>({l:window.LEARN,t:JSON.stringify(window.SHARED_DEFAULT),c:JSON.stringify(window.CSRC)})");L=d['l'];T=d['t']
    ok('copd','lower I:E ratio' in L['pulm:copd'][0] and 'longer I:E' not in str(L));ok('c-spine','in-line stabilization' in L['neuro:c-spine-disease'][0]);ok('adhd','Evidence at prescribed doses is limited' in L['neuro:adhd'][0]);ok('pfo','30 days after surgery' in L['cardiac:pfo-or-shunt'][0])
    for k in ['max 300 mg · 500 with epi','max 175 mg','max 200 mg for infiltration','≤100 mg/min unless in cardiac arrest','amiodarone 300 mg, then 150 mg','24 h of sildenafil or 48 h of tadalafil','nebulized epinephrine, IV steroid','stop N2O, 100% O2, flood field; head down if not improving']:ok(k,k in T)
    ok('no page errors',not er,er);b.close()
print('fails',n)
