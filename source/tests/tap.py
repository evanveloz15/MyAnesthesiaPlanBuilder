# The small "i" buttons: small to look at, easy to tap (at least 40 px wide and 36 px tall), opening and closing on touch, and covering no more than a 5% sliver at the edge of the control beside them
from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
M="""()=>{const small=[],steal=[],vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&!e.closest('details:not([open])')};const I=[...document.querySelectorAll('#form .i')].filter(vis);
for(const e of I){e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2,hit=(x,y)=>{const t=document.elementFromPoint(x,y);return t&&(t===e||e.contains(t))};let a=0,b=0,c=0,d=0;while(a<40&&hit(cx-a-1,cy))a++;while(b<40&&hit(cx+b+1,cy))b++;while(c<40&&hit(cx,cy-c-1))c++;while(d<40&&hit(cx,cy+d+1))d++;if(a+b+1<40||c+d+1<36)small.push([e.dataset.a,a+b+1,c+d+1]);
for(const o of document.querySelectorAll('#form button:not(.i),#form input,#form select,#form textarea,#form summary')){if(!vis(o))continue;const q=o.getBoundingClientRect();if(q.bottom<r.top-40||q.top>r.bottom+40||q.right<r.left-40||q.left>r.right+40)continue;
let bad=0,n=0;for(let i=1;i<20;i++)for(let j=1;j<10;j++){const t=document.elementFromPoint(q.x+q.width*i/20,q.y+q.height*j/10);n++;if(t===e)bad++}if(bad/n>.05)steal.push([e.dataset.a,o.dataset.a||o.id,Math.round(100*bad/n)+'%'])}}return{n:I.length,small,steal}}"""
with sync_playwright() as p:
    b=p.webkit.launch()
    for w,z in((320,0),(390,0),(390,1),(820,0)):
        cx=b.new_context(viewport={'width':w,'height':844},has_touch=True);cx.add_init_script(f"localStorage.setItem('map-look','{{\"t\":\"navy\",\"z\":{z}}}')");pg=cx.new_page();pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);pg.click('.hl [data-a=example]')
        for s in('case','patient','plan','wrap','sheets'):
            pg.click(f'#steps [data-a="step:{s}"]');pg.wait_for_timeout(150)
            if pg.locator('#form [data-a=all]').count():pg.click('#form [data-a=all]');pg.wait_for_timeout(150)
            if s in('patient','plan','wrap') and pg.locator('#form .i').count()<4:pg.click('#form [data-a=all]');pg.wait_for_timeout(150)
            r=pg.evaluate(M);ok(f'{w}px large={z} {s}: {r["n"]} tap areas big enough',not r['small'],r['small'][:6]);ok(f'{w}px large={z} {s}: no tap taken from a neighbor',not r['steal'],r['steal'][:6])
        cx.close()
    cx=b.new_context(viewport={'width':390,'height':844},has_touch=True);pg=cx.new_page();pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);pg.click('.hl [data-a=example]');i=pg.locator('#form .i').first;i.scroll_into_view_if_needed();pg.wait_for_timeout(200)
    k=i.get_attribute('data-a');q=pg.locator(f'#form [data-a="{k}"]').first
    # tap beside the circle, not on it
    r=q.bounding_box();pg.touchscreen.tap(r['x']+r['width']+9,r['y']+r['height']/2);pg.wait_for_timeout(200);ok('a near miss still opens it',q.get_attribute('aria-expanded')=='true');r=q.bounding_box();pg.touchscreen.tap(r['x']+r['width']/2,r['y']-9);pg.wait_for_timeout(200);ok('and closes it',q.get_attribute('aria-expanded')!='true');b.close()
