from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
import base64,subprocess,re
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
O='/home/claude/map/test/'
with sync_playwright() as p:
    for eng in('webkit','chromium'):
        b=p.webkit.launch() if eng=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':390,'height':844},accept_downloads=True);er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate;print(eng)
        pg.goto('http://127.0.0.1:8123/dist/site/index.html#new');pg.wait_for_timeout(300);pg.click('#menu');pg.click('#dbody [data-a=example]');pg.click('#bar [data-a=create]');pg.wait_for_timeout(300)
        def save(m,n):
            with pg.expect_download() as d: (pg.click(f'.pcard [data-a="pv:{m}"]'),pg.click(f'.outs [data-a="save:{m}"]'))
            d.value.save_as(O+n);return subprocess.run(['pdftotext','-raw',O+n,'-'],capture_output=True,text=True).stdout
        pages=lambda:J('__map.build(true).pages.length')
        ok('closed by default, no extra taps',not J("document.querySelector('.wp').open") and pages()==2);pg.screenshot(path=O+eng+'-wp0.png')
        pg.click('.wp summary');pg.wait_for_timeout(100);pg.screenshot(path=O+eng+'-wp1.png',full_page=True)
        pg.click('[data-a="ref:auto"]');pg.wait_for_timeout(150);on=J("[...document.querySelectorAll('[data-a^=rbox][aria-pressed=true]')].map(e=>e.textContent.toUpperCase())");print('  auto:',on);ok('auto picks the right boxes','REVERSAL' in on and 'SHOULDER / BEACH CHAIR' in on and 'EMERGENCIES' in on and 'KEY' not in on)
        pg.click('[data-a="ref:none"]');t=save(1,'w-none.pdf');ok('none = one page',pages()==1 and 'NEUROMUSCULAR' not in t)
        pg.click('.rbx summary')
        for h in('Push-dose pressors','Emergencies'): pg.click(f'.wpb .chip.sm:text-is("{h}")')
        t=save(1,'w-two.pdf');ok('two boxes go on the front',pages()==1 and 'PUSH-DOSE PRESSORS' in t and 'dantrolene' in t and 'REVERSAL' not in t);ok('says so','on the front' in pg.inner_text('.ver'),pg.inner_text('.ver'))
        ok('senior copy has no drugs','PUSH-DOSE PRESSORS' not in save(0,'w-sen.pdf'))
        pg.click('[data-a="sec:recheck"]');pg.click('[data-a="sec:big"]');t=save(1,'w-sec.pdf');ok('sections off','RECHECK' not in t and 'PATIENT SUMMARY' not in t and 'SUMMARY' not in t and 'CONTINGENCY PLAN' in t);ok('text copy follows','RECHECK' not in J('__map.asText(true)'));ok('typed data kept',J("Object.keys(__map.S.days[__map.S.cur].cases[0].v.recheck.c).length")>0)
        ok('panel stays open',J("document.querySelector('.wp').open"));pg.wait_for_timeout(400);pg.reload();pg.wait_for_timeout(300);ok('remembered after reload',J("__map.S.ui.pr.sec.join()")=='recheck,big' and pages()==1);pg.click('#steps [data-a="step:sheets"]')
        pg.click('#menu');pg.click('#dbody [data-a=lib]');pg.click('#dlg [data-a=newday]');pg.click('#steps [data-a="step:sheets"]');ok('carries to a new day','Leaving out' in pg.inner_text('.wp summary') or J("__map.S.ui.pr.sec.length")==2)
        pg.click('#menu');pg.click('#dbody [data-a=example]');pg.click('#steps [data-a="step:sheets"]');pg.click('[data-a="fmt:case"]');pg.click('[data-a="ref:auto"]');t=save(1,'w-case.pdf');ok('case plan per-case match',t.count('SHOULDER / BEACH')==1 and pages()==4,t.count('SHOULDER / BEACH'));ok('case plan no summary box','PATIENT SUMMARY' not in t)
        pg.click('[data-a="sec:patient"]');pg.click('[data-a="sec:room"]');t=save(1,'w-wide.pdf');ok('one side off','AIRWAY\n' not in t.split('ANESTHETIC')[0] and 'ROOM SETUP' not in t)
        pg.click('[data-a=undo]');ok('undo works',J("__map.S.ui.pr.sec.includes('room')")==False);pg.click('[data-a=prall]');ok('everything again',J("__map.S.ui.pr.sec.length")==0 and pages()==4)
        # child with reference off keeps the child box
        pg.click('[data-a="fmt:day"]');pg.click('[data-a="ref:none"]');J("()=>{const c=__map.S.days[__map.S.cur].cases[0];c.f.age='8';c.f.wt='25'}");pg.click('[data-a="pv:1"]');pg.wait_for_timeout(150);t=save(1,'w-kid.pdf');ok('child doses still print','EMERGENCY DOSES' in t);ok('child chip shown',pg.locator('[data-a="sec:peds"]').count()==1);pg.click('[data-a="sec:peds"]');ok('child box can be off',J('__map.build(true).pages.length')==1 and J('__map.model().peds.length')==0)
        ok('errors',not er,er);b.close()
