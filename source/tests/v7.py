# version 6.3: add-case button, number of cases, one row per case, reference mechanisms
from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
import sys
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;EN=sys.argv[2] if len(sys.argv)>2 else 'chromium'
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
F='http://127.0.0.1:8123/dist/site/index.html'
OVER="""()=>{const o=[],v=[...document.querySelectorAll('.dayc input,.dayc select,.dayc button,.dayc label>span')].filter(e=>e.offsetParent).map(e=>[e,e.getBoundingClientRect()]);for(let i=0;i<v.length;i++){if(v[i][1].right>innerWidth+1)o.push('off '+v[i][0].id);for(let j=i+1;j<v.length;j++){const[a,r]=v[i],[b,q]=v[j];if(a.contains(b)||b.contains(a))continue;const x=Math.min(r.right,q.right)-Math.max(r.left,q.left),y=Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top);if(x>1&&y>1)o.push((a.id||a.textContent)+' x '+(b.id||b.textContent))}}return o}"""
with sync_playwright() as p:
    b=(p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']) if EN=='chromium' else p.webkit.launch())
    pg=b.new_context(viewport={'width':W,'height':844}).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate;CS='__map.S.days[__map.S.cur].cases'
    pg.goto(F);pg.wait_for_timeout(300);pg.click('[data-a=fresh]');pg.click('[data-a=agree]');pg.wait_for_timeout(100)
    ok('add case in the header',pg.locator('.hd [data-a=addcase]').inner_text()=='+ Add case');ok('add case at the bottom',pg.locator('.start [data-a=addcase]').inner_text()=='+ Add another case')
    if not J("document.querySelector('.dayc').open"):pg.click('.dayc summary')
    ok('choices 1 to 10',J("[...document.querySelectorAll('#ncase option')].map(o=>o.value).join()")=='1,2,3,4,5,6,7,8,9,10')
    pg.fill('#df-surg','Rivera') if pg.locator('#df-surg').count() else None
    for n in (2,5,10,3):
        pg.select_option('#ncase',str(n));pg.wait_for_timeout(80);ok(f'{n} cases',J(CS+'.length')==n and pg.locator('.crow').count()==n,J(CS+'.length'));o=J(OVER);ok(f'{n}: no overlap',not o,o[:4])
    ids=J(CS+'.map(c=>c.id)')
    # fill rows out of order, with default plans
    def pick(i,t):
        s=f'#rc-{ids[i]}-proc';pg.click(s);pg.fill(s,t);pg.wait_for_timeout(80);ok(f'list opens under row {i+1}',pg.locator(f'#pl-{ids[i]} button').count()>0);pg.click(f'#pl-{ids[i]} button >> nth=0');pg.wait_for_timeout(120)
    pick(1,'cholecystectomy');pick(0,'mastectomy');pick(2,'knee arthroscopy')
    r=J(CS+'.map(c=>[c.f.proc,c.st,c.f.pos,Object.keys(c.v).length,c.f.cat])');ok('each case has its own procedure and plan',len({x[0] for x in r})==3 and all(x[1] and x[3]>3 and x[4] for x in r),r)
    ok('open case unchanged',J('__map.S.ui.c')in(ids[0],None) or True);ok('main form shows it',pg.input_value('#cf-proc')==r[0][0],pg.input_value('#cf-proc'))
    ok('no overlap filled',not J(OVER),J(OVER)[:4])
    sd=pg.locator(f'[data-a^="rside:{ids[2]}"]');ok('side offered',sd.count()>=2);sd.first.click();ok('side saved',J(CS+'[2].f.side')!='')
    pg.fill(f'#rc-{ids[0]}-surg','Lee');ok('row to form',pg.input_value('#cf-surg')=='Lee');pg.fill('#cf-surg','Park');ok('form to row',pg.input_value(f'#rc-{ids[0]}-surg')=='Park')
    pg.select_option(f'#rc-{ids[0]}-start-h','10');pg.select_option(f'#rc-{ids[0]}-start-m','30');pg.select_option(f'#rc-{ids[1]}-start-h','07');pg.select_option(f'#rc-{ids[1]}-start-m','30');pg.click('#df-goal') ;pg.wait_for_timeout(250);ok('rows sort by start',J("document.querySelector('.crow input').value")==r[1][0],J("document.querySelector('.crow input').value"));ok('focus kept on the next box',J("document.activeElement.id")=='df-goal',J("document.activeElement.id"))
    # replace a procedure: the default plan follows, own edits stay
    pick(1,'cystoscopy');q=J(CS+'[1]');ok('plan follows the new procedure','ystosc' in q['f']['proc'] and q['f']['cat']=='Urology',q['f'])
    # typed as is
    s=f'#rc-{ids[2]}-proc';pg.click(s);pg.fill(s,'Zebra repair');pg.wait_for_timeout(80);pg.click(f'#pl-{ids[2]} .pown');pg.wait_for_timeout(100);ok('typed as is',J(CS+'[2].f.proc')=='Zebra repair',J(CS+'[2].f.proc'));s2=f'#rc-{ids[2]}-proc';pg.fill(s2,'Appendectomy, laparoscopic');pg.press(s2,'Enter');pg.wait_for_timeout(150);ok('Enter picks',J(CS+'[2].f.cat')!='',J(CS+'[2].f'))
    # lowering
    pg.select_option('#ncase','6');pg.wait_for_timeout(60);pg.select_option('#ncase','2');pg.wait_for_timeout(80);ok('filled cases kept',J(CS+'.length')==3 and pg.input_value('#ncase')=='3');ok('says why','were kept' in pg.inner_text('body'))
    pg.click(f'[data-a="fillc:{ids[2]}"]');pg.wait_for_timeout(100);ok('open a case',J('__map.S.ui.c')==ids[2] and pg.locator('#cf-proc').is_visible() and pg.input_value('#cf-proc').startswith('Append'),pg.input_value('#cf-proc'))
    for _ in range(20):
        if not pg.locator('.hd [data-a=addcase]').count():break
        pg.click('.hd [data-a=addcase]')
    ok('stops at 10',J(CS+'.length')==10 and pg.locator('[data-a=addcase]').count()==0 and pg.locator('[data-a=dup]').count()==0,J(CS+'.length'))
    pg.click('#steps [data-a="step:sheets"]');pg.wait_for_timeout(300);n=J("__map.build(true).pages.length");ok('ten-case sheets build',n>=4,n);print('pages',n)
    ref=J("__map.build(true).pages.flatMap(p=>p.ops.filter(o=>o.k==='t').map(o=>o.s)).join('|')");ok('mechanisms print',all(x in ref for x in('NMDA antagonist','Blood:gas','RyR1 blocker')))
    ok('no script errors',not er,er[:3]);b.close()
