# 6.20: simple first. One place for each control, short pages, nothing stacked above the form
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import _open,_agree
from playwright.sync_api import sync_playwright
n=[0]
def ok(l,c,x=''):n[0]+=not c;print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:400])
CS="__map.S.days[__map.S.cur].cases"
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in(320,390,800,1280):
        pg=b.new_page(viewport={'width':W,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate;fit=lambda:J("document.documentElement.scrollWidth<=innerWidth")
        pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);ok(f'{W} home fits',fit());ok('home is short',W>=800 or J("document.documentElement.scrollHeight")<2700,J("document.documentElement.scrollHeight"));ok('home says the essentials',all(x in pg.inner_text('#form') for x in('You make every decision','not orders','Never enter names','No AI in your plan')))
        pg.goto('http://127.0.0.1:8123/dist/site/index.html#new');pg.reload();pg.wait_for_timeout(300);ok('one case: no case tabs',not pg.locator('#casebar').is_visible());ok('weight date waits for a weight',not pg.locator('#cf-wtn').is_visible())
        pg.fill('#cf-proc','lap chole');pg.wait_for_timeout(120);pg.click('#plist button >> nth=0');pg.wait_for_timeout(120);pg.fill('#cf-age','45');pg.fill('#cf-wt','70');pg.wait_for_timeout(60);ok('then shows',pg.locator('#cf-wtn').is_visible());ok('clear is on the case',pg.locator('.caseh [data-a=clrall]').is_visible())
        top=J("document.querySelector('#stick').getBoundingClientRect().height");ok('top bar is thin',top<75,top)
        for s in('patient','plan','wrap','sheets'):
            pg.click(f'#steps [data-a="step:{s}"]');pg.wait_for_timeout(120);ok(f'{s} fits',fit())
            if s=='plan':
                ok('a filled plan opens as an overview',pg.locator('.box.open').count()==0);ok('every row has its arrow',pg.locator('.box .chv').count()==pg.locator('.box').count());c=J("[...document.querySelectorAll('.bh')].filter(e=>{const a=[...e.children].map(x=>x.getBoundingClientRect());return a.some((r,i)=>i&&r.left<a[i-1].right-1)||e.scrollWidth>e.clientWidth+1}).length");ok('nothing collides in a row',c==0,c)
                pg.click('#box-i .bh');ok('opens',pg.locator('#box-i.open').count()==1);pg.click('#box-i .bh');ok('closes',pg.locator('.box.open').count()==0);pg.click('#box-post .bh');pg.click('#box-post .offb');ok('left off',pg.locator('#box-post.out').count()==1);pg.click('#box-post .pm');ok('back on',pg.locator('#box-post.out').count()==0)
                pg.click('.find [data-a=toolbox]');ok('five tools',pg.locator('#dbody .tl').count()==5);pg.keyboard.press('Escape')
            if s=='patient':ok('first blank section is open',pg.locator('.box.open').count()==1);ok('finish-the-chart buttons come last',J("document.querySelector('[data-a=rev]').getBoundingClientRect().top>document.querySelector('#box-labs').getBoundingClientRect().bottom"))
            if s=='wrap':ok('no search or tools on Review',pg.locator('.find').count()==0)
        m=[x for x in J("__map.checks().map(x=>x.m)") if 'no dose selected' in x];ok('doses not picked: one line per section',len(m)==len(set(m))<=2,m)
        pg.click('[data-ed=mw] > summary');ok('other exits',all(pg.locator(f'[data-ed=mw] [data-a={a}]').is_visible() for a in('copytext','pics','blank')));pg.click('[data-a=copytext]');pg.wait_for_timeout(100);pg.keyboard.press('Escape');pg.click('#steps [data-a="step:sheets"]');ok('stays open when used',pg.locator('[data-ed=mw][open]').count()==1)
        pg.click('#steps [data-a="step:case"]');pg.click('.caseh [data-a=addcase]');pg.wait_for_timeout(100);ok('two cases: tabs appear',pg.locator('#casebar').is_visible() and pg.locator('#cases button').count()==2);ok('fits with tabs',fit());ok('no errors',not er,er);pg.close()
    b.close()
print('fails',n[0])
