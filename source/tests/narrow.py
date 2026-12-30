# 320 and 360 px phones, normal and large text: nothing scrolls sideways, no word runs out of its button
from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
M="""()=>{const o=[];for(const e of document.querySelectorAll('#form button')){const q=e.getBoundingClientRect();if(!q.width||e.dataset.a?.startsWith('open:'))continue;const g=document.createRange();g.selectNodeContents(e);if([...g.getClientRects()].some(r=>r.width>1&&(r.right>q.right+1||r.left<q.left-1)))o.push([e.dataset.a,e.textContent.slice(0,30)])}
for(const b of document.querySelectorAll('.bf')){const k=[...b.children].map(e=>e.getBoundingClientRect()).filter(r=>r.width);for(let i=1;i<k.length;i++)if(k[i].top-k[i-1].bottom<6&&k[i].left-k[i-1].right<6)o.push(['buttons touch',b.textContent.slice(0,30)])}
return [document.documentElement.scrollWidth-innerWidth,o]}"""
with sync_playwright() as p:
    for eng in('webkit','chromium'):
        b=p.webkit.launch() if eng=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w in(320,360):
            for z in(0,1):
                cx=b.new_context(viewport={'width':w,'height':640});cx.add_init_script(f"localStorage.setItem('map-look','{{\"t\":\"navy\",\"m\":\"auto\",\"z\":{z}}}')");pg=cx.new_page();J=pg.evaluate
                pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);pg.click('.hl [data-a=example]');pg.wait_for_timeout(200)
                for s in('case','patient','plan','wrap','sheets'):
                    pg.click(f'#steps [data-a="step:{s}"]');pg.wait_for_timeout(150);J("document.querySelectorAll('#form details').forEach(d=>d.open=true)")
                    if s=='case': pg.locator('[data-a^=addproc]:visible').first.click();pg.fill('#cf-add','shoulder arthroscopy, labral');pg.wait_for_timeout(250);pg.locator('.plist button:visible').first.click();pg.wait_for_timeout(150);J("document.querySelectorAll('#form details').forEach(d=>d.open=true)")
                    elif s!='sheets' and pg.locator('#form [data-a=all]').count(): pg.click('#form [data-a=all]');pg.wait_for_timeout(150)
                    r=J(M);ok(f'{eng} {w} px large={z} {s}',r[0]<=0 and not r[1],r)
                cx.close()
        b.close()
