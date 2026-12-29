# Presses every button in every screen and window, from every state it can reach, and checks the page after each one.
# usage: crawl.py WIDTH HEIGHT [webkit|chromium] [large] [theme] [dark]
from playwright.sync_api import sync_playwright
import sys,os,json,collections,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
W,H=int(sys.argv[1]),int(sys.argv[2]);ENG=sys.argv[3] if len(sys.argv)>3 else 'chromium';OPT=sys.argv[4:]
BASE=os.environ.get('BASE','http://127.0.0.1:8123/dist/site/index.html');T0=time.time();LIM=int(os.environ.get('LIM','540'));START=os.environ.get('START','new,blank,full').split(',')
LAY=r"""()=>{const out=[],dl=document.querySelector('#dlg'),root=dl.open?dl:document.body,R=e=>e.getBoundingClientRect(),nm=e=>(e.dataset?.a||e.id||e.className||e.tagName)+' "'+(e.textContent||e.placeholder||'').trim().slice(0,28)+'"';
const shut=e=>{for(let d=e.closest('details:not([open])');d;d=d.parentElement&&d.parentElement.closest('details:not([open])')){const s=d.querySelector(':scope>summary');if(!(s&&s.contains(e)))return true}return false};const vis=e=>{const r=R(e);if(r.width<1||r.height<1||shut(e))return false;for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const s=getComputedStyle(p);if(s.visibility==='hidden'||+s.opacity<.05)return false}return !e.closest('svg,.lkp,.vh,[aria-hidden=true]')};
const layer=e=>{const p=e.closest('.plist,#toast,#tipbox,#stick,#bar,#dclose,header');return p?p.id||p.className||p.tagName:'main'};
if(document.documentElement.scrollWidth>innerWidth+1)out.push('page scrolls sideways '+(document.documentElement.scrollWidth-innerWidth));
if(dl.open){const b=document.querySelector('#dbody');if(b.scrollWidth>b.clientWidth+1&&!document.querySelector('.zoom'))out.push('window scrolls sideways '+(b.scrollWidth-b.clientWidth))}
const inside=(e,r)=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(s.overflowY+s.overflowX)){const q=R(p);if(r.bottom<=q.top+1||r.top>=q.bottom-1||r.right<=q.left+1||r.left>=q.right-1)return false}}return true};
const clipc=e=>{const r=R(e);let q={left:r.left,right:r.right,top:r.top,bottom:r.bottom};for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p),z=R(p);if(s.overflowX!=='visible'){q.left=Math.max(q.left,z.left);q.right=Math.min(q.right,z.right)}if(s.overflowY!=='visible'){q.top=Math.max(q.top,z.top);q.bottom=Math.min(q.bottom,z.bottom)}}q.width=q.right-q.left;q.height=q.bottom-q.top;return q};const ctl=[...root.querySelectorAll('button,input,select,textarea,summary,a[href]')].filter(e=>vis(e)&&(root===dl||!e.closest('#dlg'))&&!(e.type==='file')).map(e=>({e,r:clipc(e),full:R(e),l:layer(e)})).filter(o=>o.r.width>1&&o.r.height>1);
const ov=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1.5&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1.5;
for(let i=0;i<ctl.length;i++)for(let j=i+1;j<ctl.length;j++){const a=ctl[i],b=ctl[j];if(a.l!==b.l||a.e.contains(b.e)||b.e.contains(a.e)||!ov(a.r,b.r))continue;if(a.e.closest('.px')&&a.e.closest('.px')===b.e.closest('.px'))continue;out.push('overlap: '+nm(a.e)+' / '+nm(b.e))}
const tx=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const e=n.parentElement;if(!n.nodeValue.trim()||!e||/SCRIPT|STYLE|OPTION/.test(e.tagName)||!vis(e)||root!==dl&&e.closest('#dlg'))continue;const g=document.createRange();g.selectNodeContents(n);const rs=[...g.getClientRects()].filter(r=>r.width>1);if(!rs.length)continue;const bx=e.closest('button,summary,.chip,label,p,h2,h3,dd,dt,li,td,th')||e;tx.push({n,e,rs,bx,l:layer(e)});
 const c=e.closest('button,summary');if(c&&!c.closest('.hs')){const q=R(c),s=getComputedStyle(e),ell=s.textOverflow==='ellipsis'||[...function*(){for(let p=e;p&&p!==c;p=p.parentElement)yield p}()].some(p=>getComputedStyle(p).textOverflow==='ellipsis');if(!ell&&rs.some(r=>r.right>q.right+1.5||r.left<q.left-1.5||r.bottom>q.bottom+3||r.top<q.top-3))out.push('text outside its button: '+nm(c))}}
const clip=(e,r)=>{let q={left:r.left,right:r.right,top:r.top,bottom:r.bottom};for(let p=e;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p),z=R(p);if(s.display==='inline')continue;if(s.overflowX!=='visible'){q.left=Math.max(q.left,z.left);q.right=Math.min(q.right,z.right)}if(s.overflowY!=='visible'){q.top=Math.max(q.top,z.top);q.bottom=Math.min(q.bottom,z.bottom)}}q.width=q.right-q.left;q.height=q.bottom-q.top;return q};const strip=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll/.test(s.overflowX)&&p.scrollWidth>p.clientWidth)return true}return false};for(const o of tx)o.rs=o.rs.map(r=>clip(o.e,r)).filter(r=>r.width>1&&r.height>1);
const cells=[];for(const o of tx)for(const r of o.rs)cells.push({o,r});cells.sort((a,b)=>a.r.top-b.r.top);
for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length&&cells[j].r.top<cells[i].r.bottom-3;j++){const a=cells[i],b=cells[j];if(a.o===b.o||a.o.l!==b.o.l)continue;const x=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left),y=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);if(x>2&&y>5){const hid=[a,b].some(q=>{for(let p=q.o.e;p;p=p.parentElement){const s=getComputedStyle(p);if(/hidden|clip/.test(s.overflowX)){const z=R(p);if(q.r.left>=z.right-1)return true}}return false});if(!hid)out.push('text over text: "'+a.o.n.nodeValue.trim().slice(0,24)+'" / "'+b.o.n.nodeValue.trim().slice(0,24)+'"')}}
for(const {o,r} of cells)for(const c of ctl){if(c.l!==o.l||c.e.contains(o.e)||o.e.contains(c.e)||o.e.closest('.px'))continue;if(Math.min(r.right,c.r.right)-Math.max(r.left,c.r.left)>2&&Math.min(r.bottom,c.r.bottom)-Math.max(r.top,c.r.top)>4){let cut=false;for(let p=o.e;p;p=p.parentElement){const s=getComputedStyle(p),z=R(p);if(/hidden|clip/.test(s.overflowX)&&c.r.left>=z.right-2)cut=true}if(!cut)out.push('text under a control: "'+o.n.nodeValue.trim().slice(0,24)+'" / '+nm(c.e))}}
for(const e of root.querySelectorAll('.grid>*,.f>*,.unit>*,.segs>*,.par>*,.tools>*,.ce>*,.lr>*,.chips>*')){if(!vis(e))continue;const r=R(e),q=R(e.parentElement);if(r.right>q.right+1.5||r.left<q.left-1.5)out.push('sticks out of its column: '+nm(e))}
const cv=document.createElement('canvas').getContext('2d');for(const {e,full:r} of ctl){if(/INPUT|TEXTAREA/.test(e.tagName)&&e.placeholder&&!e.value){const s=getComputedStyle(e);cv.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;const av=e.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight);if(e.tagName==='INPUT'&&!/^Prints: /.test(e.placeholder)&&cv.measureText(e.placeholder).width>av+1)out.push('hint text cut off: "'+e.placeholder+'"')}
 if((r.right>innerWidth+1||r.left<-1)&&!strip(e))out.push('off the screen: '+nm(e));
 if((r.height<40||r.width<28)&&!e.disabled&&e.type!=='checkbox'&&e.id!=='tname'&&!e.classList.contains('i')&&!e.closest('footer')&&!e.closest('.zoom'))out.push('small target '+Math.round(r.width)+'x'+Math.round(r.height)+': '+nm(e));
 if(/^(date|time|search)$/.test(e.type)){const s=getComputedStyle(e);if(s.minWidth!=='0px'||!/none|textfield/.test(s.appearance||s.webkitAppearance)&&e.type!=='search')out.push('native control not contained: '+(e.id||e.type)+' '+s.appearance+' '+s.minWidth)}
 if(!(e.getAttribute('aria-label')||e.textContent.trim()||e.labels?.length||e.getAttribute('aria-labelledby')||e.title||e.type==='submit'))out.push('no name: '+nm(e))}
const t=root.innerText||'';const m=t.match(/.{0,20}(undefined|NaN|\[object|Infinity|null).{0,20}/);if(m)out.push('bad text: '+m[0]);
try{__map.model();__map.checks();__map.build(true);__map.build(false)}catch(x){out.push('sheet fails: '+x.message)}
return [...new Set(out)]}"""
KEY="my-anesthesia-plan.v1"
with sync_playwright() as p:
    b=p.webkit.launch() if ENG=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    look={'t':next((o for o in OPT if o in('navy','sea','land','air','teal','white','slate','plum','monitor')),'navy'),'m':'dark' if 'dark' in OPT else 'auto','z':1 if 'large' in OPT else 0}
    cx=b.new_context(viewport={'width':W,'height':H},accept_downloads=True,**({'user_agent':p.devices['iPhone 15']['user_agent'],'is_mobile':True,'has_touch':True} if ENG=='webkit' and W<600 else {}))
    cx.add_init_script("localStorage.setItem('map-look',%s);window.__fx=[];navigator.clipboard&&(navigator.clipboard.writeText=async t=>{__fx.push('copy')});window.open=(...a)=>{__fx.push('open '+a[0]);return null};navigator.share=async()=>{__fx.push('share')};"%json.dumps(json.dumps(look)))
    pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.on('download',lambda d:er.append('__dl'));pg.on('console',lambda m:er.append('console: '+m.text) if m.type=='error' and 'favicon' not in m.text and 'manifest' not in m.text else None)
    issues=collections.OrderedDict();J=pg.evaluate
    def note(where,l):
        for x in l:
            if x not in issues: issues[x]=[where,0]
            issues[x][1]+=1
    # starting points
    pg.goto(BASE);pg.wait_for_timeout(300);blank=J(f"localStorage.getItem('{KEY}')")
    pg.goto(BASE+'#new');pg.reload();pg.wait_for_timeout(200);pg.click('#menu');pg.click('#dbody [data-a=example]');pg.wait_for_timeout(500)
    J("""()=>{const S=__map.S;const d=S.days[S.cur];delete d.ex;d.f.date=new Date(Date.now()+864e5).toISOString().slice(0,10);S.ui.procs=[{n:'Custom test procedure',k:'Urology',p:'Prone',t:'lma',s:1}];const o=JSON.parse(JSON.stringify(d));o.id='past1';o.done=1;o.f={staff:'Rivera'};o.cases.forEach((c,i)=>{c.id='pp'+i;c.f={proc:c.f.proc,cat:c.f.cat,pos:c.f.pos}});S.days.past1=o}""")
    pg.click('#steps [data-a="step:case"]');pg.fill('#cf-surg','Haddad B');pg.wait_for_timeout(500);full=J(f"localStorage.getItem('{KEY}')")
    lo=json.loads(full);lo['ui']['learn']=1;learn=json.dumps(lo)
    def load(kind):
        if pg.url.startswith('http'): J("([k,s])=>{window.onbeforeunload=null;Object.defineProperty(window,'__stop',{value:1});if(s)Storage.prototype.setItem.call(localStorage,k,s);else localStorage.removeItem(k);const f=Storage.prototype.setItem;Storage.prototype.setItem=function(a,b){if(a!==k)f.call(this,a,b)}}",[KEY,full if kind=='full' else learn if kind=='learn' else blank])
        pg.goto(BASE+('?n#new' if kind=='new' else '?'+kind) if not pg.url.endswith('?n#new' if kind=='new' else '?'+kind) else pg.url) if not pg.url.endswith('?n#new' if kind=='new' else '?'+kind) else pg.reload();pg.wait_for_function("window.__map&&document.querySelector('#form').children.length>0")
        if kind=='full' and not J("!!document.querySelector('.home')"): pass
    ACT="""()=>{const d=document.querySelector('#dlg'),r=d.open?d:document;return [...new Set([...r.querySelectorAll('[data-a],summary')].filter(e=>{const q=e.getBoundingClientRect(),dd=e.closest('details:not([open])');return q.width&&q.height&&!e.disabled&&!(dd&&!(e.tagName==='SUMMARY'&&e.parentElement===dd))&&(d.open||!e.closest('#dlg'))}).map(e=>e.dataset.a?('A|'+e.dataset.a+(e.dataset.p?'|'+e.dataset.p:'')):('S|'+(e.parentElement.dataset.ed||e.textContent.slice(0,20)))))]}"""
    def press(a):
        k,v=a.split('|',1);v,_,q=v.partition('|')
        return J("""([k,v,q])=>{const d=document.querySelector('#dlg'),r=d.open?d:document;const e=k==='A'?[...r.querySelectorAll('[data-a]')].find(e=>e.dataset.a===v&&(!q||e.dataset.p===q)&&e.getBoundingClientRect().width):[...r.querySelectorAll('summary')].find(e=>(e.parentElement.dataset.ed||e.textContent.slice(0,20))===v);if(!e)return 0;e.scrollIntoView({block:'center'});const c=e.getBoundingClientRect(),x=c.left+c.width/2,y=c.top+c.height/2,t=document.elementFromPoint(x,y);window.__cov=t&&(t.closest('.plist')&&!e.closest('.plist')||t===e||e.contains(t)||t.contains(e))?'':(t?(t.dataset?.a||t.id||t.className||t.tagName):'nothing');e.focus({preventScroll:true});e.click();return 1}""",[k,v,q])
    HASH="()=>{const d=document.querySelector('#dlg');return [document.body.innerHTML.length,d.open,document.querySelector('#dbody').innerHTML,document.querySelector('#form').innerHTML,document.querySelector('#stick').innerHTML,document.querySelector('header').innerHTML,JSON.stringify(__map.S),JSON.stringify(document.documentElement.dataset),(window.__fx||[]).length,document.activeElement?.id,[...document.querySelectorAll('details')].map(d=>d.open).join(),Math.round(scrollY/50),document.querySelector('.guide')?.innerHTML].join('~')}"
    SIG="()=>{const d=document.querySelector('#dlg'),r=d.open?d:document;return [d.open?document.querySelector('#dbody h2')?.textContent.replace(/[\\d“\"].*/,''):'',__map.S.ui.step||'case',!!document.querySelector('.home'),document.body.dataset.edit||!!document.querySelector('.ce'),[...new Set([...r.querySelectorAll('[data-a]')].filter(e=>e.getBoundingClientRect().width).map(e=>e.dataset.a.split(':')[0]))].sort().join()].join('|')}"
    fam=lambda a:a.split('|')[1].split(':')[0]
    BIG={'bk','chip','opt','psv','proc','fa','goto','seecase','reuse'}
    seen=set();done=set();fc=collections.Counter();q=collections.deque([('new',[]),('blank',[]),('full',[]),('full',['A|resume'])]+[('new',['A|step:'+s]) for s in('patient','plan','wrap','sheets')]);
    # a full plan, each step, all boxes open
    J0=J("()=>1");dead=collections.OrderedDict();count=0;states=0
    def go(kind,path):
        load(kind)
        for a in path:
            if a=='A|resume': a=next((x for x in J(ACT) if x.startswith('A|resume:')),a)
            if not press(a): return False
            pg.wait_for_timeout(15)
        return True
    for s in('patient','plan','wrap','sheets'): q.append(('full',['A|resume','A|step:'+s]))
    for s in('patient','plan','wrap'): q.append(('learn',['A|resume','A|step:'+s]))
    if os.environ.get('PATHS'): q=collections.deque((k,p) for k,p in json.loads(os.environ['PATHS']))
    q=collections.deque(x for x in q if x[0] in START)
    while q and time.time()-T0<LIM:
        kind,path=q.popleft();er.clear()
        if not go(kind,path): continue
        sig=J(SIG)
        if sig in seen: continue
        seen.add(sig);states+=1;where=kind+' > '+' > '.join(x[2:] for x in path);pg.wait_for_timeout(60);note(where,J(LAY));note(where,['error: '+e for e in er if e!='__dl']);er.clear()
        acts=J(ACT);fresh=True
        for a in acts:
            f=fam(a);key=(sig if f not in BIG else '')+a
            if f in('chip','opt') and (a in done): continue
            if a in done and f in BIG: continue
            if time.time()-T0>LIM: break
            if a in done and fc[f]>=4: continue
            if not fresh:
                if not go(kind,path): break
            er.clear();h=J(HASH);h0=J('JSON.stringify(__map.S.days)+JSON.stringify(__map.S.ui)')
            if not press(a): continue
            cov=J('window.__cov');count+=1;fc[f]+=1;done.add(a);pg.wait_for_timeout(25);e2=[e for e in er if e!='__dl'];dl='__dl' in er
            w=where+' > '+a[2:]
            if cov and not a.endswith('close'): note(w,['covered button: '+f+' by '+str(cov)])
            note(w,['error: '+e for e in e2])
            try: same=J(HASH)==h
            except Exception as x: note(w,['left the page']);fresh=False;continue
            if same and not dl:
                pg.wait_for_timeout(500)
                if J(HASH)==h and '__dl' not in er: dead.setdefault(f,w)
            note(w,J(LAY));s2=J(SIG)
            if s2 not in seen and len(path)<5: q.append((kind,path+[a]))
            fresh=False
            if f in('chip','opt','psv','sec','rbox','side','asa','sex','ref','prdate','fmt','pv','look','bk') and not dl and press(a):
                pg.wait_for_timeout(10);fresh=J('JSON.stringify(__map.S.days)+JSON.stringify(__map.S.ui)')==h0
    print(f'== {W}x{H} {ENG} {OPT}: {states} screens, {count} presses, {len(done)} different buttons, {round(time.time()-T0)} s, {len(q)} left')
    for k,(w,n) in issues.items(): print(f'  {n:4}x {k}   [{w}]')
    for k,w in dead.items(): print('  no visible effect:',k,'  [',w,']')
    b.close()
