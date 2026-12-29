from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
import json,subprocess,random,re,collections
U='file:///home/claude/map/dist/site/index.html#new';axe=open('/home/claude/map/vendor/axe/package/axe.min.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    iss=collections.OrderedDict()
    for sch in('light','dark'):
        for w,h in((320,568),(360,740),(390,844),(768,1024),(1100,800),(1500,950)):
            pg=b.new_page(viewport={'width':w,'height':h},color_scheme=sch);pg.goto(U);pg.wait_for_timeout(250);pg.click('#menu');pg.click('#dbody [data-a=example]')
            for s in('case','patient','plan','wrap','sheets','edit','lib','tpls'):
                if s in('lib','tpls'): (pg.click('#menu'),pg.click(f'#dbody [data-a={s}]'))
                elif s=='edit': (pg.click('#menu'),pg.click('#dbody [data-a=editmode]'))
                else: pg.click(f'#steps [data-a="step:{s}"]')
                pg.wait_for_timeout(120)
                o=pg.evaluate('document.documentElement.scrollWidth-innerWidth')
                if o>0: iss[f'{w} {s} hscroll {o}']=1
                small=pg.evaluate("""[...document.querySelectorAll('button,input:not([type=file]),select,summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<40||r.width<28)&&!e.disabled&&e.id!=='tname'}).map(e=>(e.dataset.a||e.id||e.textContent).slice(0,30)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height))""")
                for x in small: iss['small '+s+' '+x]=1
                clip=pg.evaluate("""[...document.querySelectorAll('#bar button,.st,header button:not(#tname),.seg,.mini,.go,.solid')].filter(e=>e.offsetWidth&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)).map(e=>e.textContent.slice(0,30))""")
                for x in clip: iss[f'clipped {w} {s} {x}']=1
                if w in(390,1500):
                    pg.evaluate(axe);r=pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','best-practice']}).then(r=>r.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes[0].html.slice(0,130),(v.nodes[0].any[0]||{}).message||'']))")
                    for v in r: iss[f'axe {sch} {w} {s} '+' | '.join(map(str,v))]=1
                if s=='edit': pg.click('#edit')
                if s in('lib','tpls'): pg.click('#dclose')
            pg.close()
    print('\n'.join(iss));
    pg=b.new_page();pg.goto(U);print('timing',pg.evaluate("(()=>{const n=performance.getEntriesByType('navigation')[0];return [n.domInteractive,n.loadEventEnd].map(Math.round)})()"));pg.click('#menu');pg.click('#dbody [data-a=example]')
    print('build+pdf ms',pg.evaluate("(()=>{const t=performance.now();const r=__map.build(true);const u=performance.now();SHEETS.pdf(r.pages,'x');return [u-t,performance.now()-u].map(Math.round)})()"))
    b.close()
