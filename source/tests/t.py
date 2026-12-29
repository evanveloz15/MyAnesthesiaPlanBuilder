import sys,json,asyncio
from playwright.sync_api import sync_playwright
OUT='/home/claude/map/test/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,vp in(('phone',{'width':390,'height':844}),('desk',{'width':1400,'height':900})):
        pg=b.new_page(viewport=vp,accept_downloads=True); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
        pg.goto('file:///home/claude/map/dist/site/index.html#new'); pg.wait_for_timeout(500)
        pg.screenshot(path=OUT+name+'-blank.png')
        pg.click('#menu');pg.click('#dbody [data-a=example]'); pg.wait_for_timeout(500); pg.screenshot(path=OUT+name+'-case.png')
        for s in('patient','plan','wrap','sheets'):
            pg.click(f'#steps [data-a="step:{s}"]'); pg.wait_for_timeout(450)
            if s=='plan': pg.click('[data-a="open:i"]'); pg.wait_for_timeout(300)
            pg.screenshot(path=OUT+f'{name}-{s}.png')
            print(name,s,'overflow',pg.evaluate('document.documentElement.scrollWidth-innerWidth'))
        for f in('day','case'):
            pg.click(f'[data-a="fmt:{f}"]')
            for m in(1,0):
                with pg.expect_download() as d: pg.click(f'.outs [data-a="save:{m}"]')
                d.value.save_as(OUT+d.value.suggested_filename); print(d.value.suggested_filename)
        print('checks',pg.evaluate('__map.checks().map(x=>x.c+": "+x.m)')); print(name,'errors',errs)
        if name=='phone': print(pg.evaluate('__map.asText(true)')[:1500])
        pg.close()
    b.close()
