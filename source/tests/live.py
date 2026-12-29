from playwright.sync_api import sync_playwright
import os
px=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'],proxy={'server':px} if px else None);cx=b.new_context(ignore_https_errors=True,viewport={'width':390,'height':844},accept_downloads=True);pg=cx.new_page();er=[];bad=[]
    pg.on('pageerror',lambda e:er.append(str(e)));pg.on('response',lambda r:r.status>=400 and bad.append(r.url));U='https://evanveloz15.github.io/MyAnesthesiaPlanBuilder/'
    pg.goto(U);pg.wait_for_timeout(2500);print('worker',pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>!!(r&&r.active))"));pg.reload();pg.wait_for_timeout(1500)
    cx.set_offline(True);pg.reload();pg.wait_for_timeout(1500);print('offline title:',pg.title());pg.click('#menu');pg.click('#dbody [data-a=example]');pg.click('#bar [data-a=create]')
    with pg.expect_download() as d: pg.click('.outs [data-a="save:1"]')
    print('offline pdf:',d.value.suggested_filename);cx.set_offline(False);print('errors',er,'missing files',bad)
    pg.click('#menu');pg.click('#dbody [data-a=tpls]')
    for f in('preview.png','icon-180.png','manifest.webmanifest'): print(f,pg.evaluate("u=>fetch(u).then(r=>r.status)",U+f))
    b.close()
