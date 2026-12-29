from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
import os
with sync_playwright() as p:
    b=p.webkit.launch();cx=b.new_context(**{k:v for k,v in p.devices['iPhone 15'].items() if k!='default_browser_type'},accept_downloads=True);pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.on('console',lambda m:m.type in('error','warning') and er.append(m.text))
    pg.goto('https://evanveloz15.github.io/MyAnesthesiaPlanBuilder/') if os.environ.get('LIVE') else pg.goto('file:///home/claude/map/dist/site/index.html#new');pg.wait_for_timeout(500);pg.tap('#menu');pg.tap('#dbody [data-a=example]');pg.tap('#steps [data-a="step:plan"]');pg.tap('[data-a="open:i"]');pg.wait_for_timeout(400);pg.screenshot(path='/home/claude/map/test/ios-plan.png');pg.tap('#bar [data-a=create]');pg.wait_for_timeout(500);pg.screenshot(path='/home/claude/map/test/ios-sheets.png')
    with pg.expect_download(timeout=8000) as d: pg.tap('.outs [data-a="save:1"]')
    d.value.save_as('/tmp/i.pdf');print('ios pdf',os.path.getsize('/tmp/i.pdf'),d.value.suggested_filename);pg.evaluate("document.querySelector('#mainprev').scrollIntoView()");pg.wait_for_timeout(200);pg.screenshot(path='/home/claude/map/test/ios-prev.png');print(er);b.close()
