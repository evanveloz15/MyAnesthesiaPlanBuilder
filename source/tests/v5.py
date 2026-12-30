# version 5: new wording keeps every old plan, ASA, technique, STOP-BANG, Apfel, TIVA rule, references
import sys
from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
U='http://127.0.0.1:8123/dist/site/index.html#new';OLD=sys.argv[1] if len(sys.argv)>1 else ''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    # a plan and a customized template made in version 4, opened in version 5
    if OLD:
        cx=b.new_context();g=cx.new_page();g.goto('file://'+OLD);g.wait_for_timeout(300)
        g.evaluate("""()=>{const D=window.SHARED_DEFAULT,cs=[];const v={};for(const x of D.boxes){v[x.id]={t:'',c:{}};for(const c of x.chips)v[x.id].c[c.id]={l:c.l,d:c.d||'',k:(c.o||[]).slice(0,20)}}
          const t=JSON.parse(JSON.stringify(D));t.name='Mine';const bx=t.boxes.find(x=>x.id==='cardiac');bx.chips[0].l='My own wording';
          const S={days:{o:{ts:5,f:{date:'2030-01-07'},cases:[{id:'c1',f:{proc:'X',age:'50',sex:'M',wt:'80',asa:'III',npo:'MN'},wb:'a',st:'',v}]}},cur:'o',tpls:{m:{...t,ts:4}},tpl:'m',active:'m'};localStorage.setItem('zz',JSON.stringify(S))}""")
        z=g.evaluate("JSON.parse(localStorage.getItem('zz'))");g.close()
        q=cx.new_page();er=[];q.on('pageerror',lambda e:er.append(str(e)));q.goto(U);q.evaluate("z=>localStorage.setItem('my-anesthesia-plan.v1',JSON.stringify(z))",z);q=cx.new_page();q.on('pageerror',lambda e:er.append(str(e)));q.goto(U);q.wait_for_timeout(400)
        r=q.evaluate("""z=>{const S=__map.S,d=Object.values(S.days).find(d=>d.f.date==='2030-01-07');if(!d)return 'day lost';const a=z.days.o.cases[0].v,n=d.cases[0].v,miss=[],stale=[];let k=0;for(const x in a)for(const c in a[x].c){k++;const m=Object.values(n).find(y=>y.c[c]);if(!m)miss.push(x+':'+c);else for(const o of m.c[c].k)if(window.REPICK[o])stale.push(c+':'+o)}return {k,miss,stale,own:Object.values(S.tpls).flatMap(t=>t.boxes).filter(x=>x.id==='cardiac').map(x=>x.chips[0].l),heads:Object.values(S.tpls).map(t=>Object.values(t.heads))}}""",z)
        ok('every v4 option survives',isinstance(r,dict) and not r['miss'] and r['k']>250,r);ok('old quick picks reworded',not r['stale'],r['stale']);ok('renamed option kept','My own wording' in r['own'],r['own']);ok('old headings updated',all('BIG PICTURE' not in h and 'ONE-LINER' not in h for h in r['heads']),r['heads']);ok('no errors on old data',not er,er);cx.close()
    cx=b.new_context(viewport={'width':393,'height':852});pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto(U);pg.wait_for_timeout(300);J=pg.evaluate;st=lambda s:pg.click(f'#steps [data-a="step:{s}"]');C='__map.S.days[__map.S.cur].cases[0]'
    op=lambda i:pg.click(f'[data-a="open:{i}"]') if pg.get_attribute(f'[data-a="open:{i}"]','aria-expanded')!='true' else None
    pg.fill('#cf-proc','Mastectomy');pg.click('#plist button >> nth=0')
    asa=lambda x:(pg.click(f'[data-a="asa:{x}"]'),J(C+".f.asa"))[1]
    ok('ASA picks',[asa('III'),asa('E'),asa('II'),asa('E'),asa('II')]==['III','IIIE','IIE','II',''],J(C+".f"));asa('III')
    pg.fill('#cf-age','55');pg.click('[data-a="sex:M"]');pg.fill('#cf-wt','120');pg.fill('#cf-ht','175')
    st('patient');op('cardiac');pg.click('[data-a="chip:cardiac:htn"]');op('pulm');t=pg.inner_text('#box-pulm');ok('STOP-BANG counted','at least 4/8' in t and 'intermediate' in t,t[:500])
    pg.click('[data-a="chip:pulm:osa"]');ok('STOP-BANG hidden once OSA is listed','STOP-BANG at least' not in pg.inner_text('#box-pulm'))
    # four Apfel factors must never bring in TIVA by themselves
    st('case');pg.click('[data-a="sex:F"]');st('patient');op('prior');pg.click('[data-a="chip:prior:ponv-motion-sickness"]');st('plan');n=pg.locator('[data-a="all"]');n.click() if n.count() else None
    t=pg.inner_text('body');ok('Apfel shown','Apfel score' in t);ok('no TIVA from score alone',pg.locator('[data-a^="sug:"][data-a*="tiva"]').count()==0)
    ok('technique',J("__map.model().cases[0].tech")!='',J("__map.model().cases[0].tech"));print('  technique:',J("__map.model().cases[0].tech"))
    ops=[o for o in J("__map.build(true).pages.flatMap(p=>p.ops.filter(o=>o.k==='t').map(o=>o.t||o.s||''))")];ok('ASA + technique on the sheet','III' in ops and J("__map.model().cases[0].tech") in ops,[o for o in ops if 'ASA' in o or 'GA' in o])
    pg.evaluate("document.querySelector('[data-a=about]').click()");pg.wait_for_timeout(100);t=pg.inner_text('dialog[open]');ok('about states intended use and review status','Who it is for' in t and 'Attending and pharmacist review' in t and 'Pending' in t);pg.click('dialog[open] [data-a=refs]');ok('references open',pg.locator('dialog[open] .rl li').count()>15)
    ok('fits a phone',J('document.documentElement.scrollWidth<=innerWidth'));ok('errors',not er,er);b.close()
