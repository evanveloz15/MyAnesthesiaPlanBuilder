# markup typed into every field and carried in by a template never runs
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
from playwright.sync_api import sync_playwright
X='"><img src=x onerror=window.PWN=1>'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':390,'height':844});J=pg.evaluate
    pg.goto('http://127.0.0.1:8123/dist/site/index.html#new');pg.wait_for_timeout(300);pg.click('#menu');pg.click('#dbody [data-a=tpls]');pg.evaluate("document.querySelectorAll('#dbody details').forEach(d=>d.open=true)")
    pg.fill('#ans',J("""__map.pack({name:'<img src=x onerror=window.PWN=1>',boxes:[{id:'zz',g:'patient',label:'<img src=x onerror=window.PWN=1>',chips:[{l:'"><img src=x onerror=window.PWN=1>',o:['a:b']}]}],fields:[],day:[],ref:[['<img src=x onerror=window.PWN=1>',['<img src=x onerror=window.PWN=1> | y @ z']]],room:[['<img src=x onerror=window.PWN=1>','<img src=x onerror=window.PWN=1>']]})"""))
    pg.click('[data-f=import] button');pg.wait_for_timeout(300)
    for s in('case','patient','plan','wrap','sheets'):
        pg.click(f'#steps [data-a="step:{s}"]');pg.wait_for_timeout(250);J("document.querySelectorAll('details').forEach(d=>d.open=true)")
        for f in pg.locator('#form input[type=text]:visible,#form textarea:visible,#form input:not([type]):visible').all()[:40]:
            try: f.fill(X,timeout=400)
            except Exception: pass
        pg.wait_for_timeout(100)
    for a in('refview','lib','appearance'): 
        pg.click('#menu');q=pg.locator(f'#dbody [data-a={a}]');(q.first.click() if q.count() else None);pg.wait_for_timeout(200);pg.click('#dclose')
    print('PASS no script runs' if J("window.PWN") is None and J("document.querySelectorAll('img[src=x]').length")==0 and J("__map.S.active")!='shared' else 'FAIL injection')
