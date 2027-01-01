# 6.18: pediatric doses and dose offers inside the plan. The expected table is typed here on purpose, apart from the site's own
import sys,os,re,json,random;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import _open,_agree
from playwright.sync_api import sync_playwright
n=[0]
def ok(l,c,x=''):
    n[0]+=not c;print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:900])
# name: [from age, below age, low, high, unit, cap]
E=[('Midazolam by mouth',1,16,.25,.5,'mg',20),('Propofol',1,17,2.5,3,'mg',0),('Propofol',17,18,2,2.5,'mg',0),('Etomidate',11,18,.2,.3,'mg',0),('Ketamine',1,18,1,2,'mg',0),('Fentanyl',1,18,1,3,'mcg',100),('Lidocaine',1,18,1,1.5,'mg',0),('Rocuronium',1,18,.6,.6,'mg',0),('Rocuronium, RSI',1,18,.9,1.2,'mg',0),('Rocuronium, redose',1,18,.1,.15,'mg',0),('Succinylcholine IV',1,18,1,2,'mg',0),('Succinylcholine IM',1,18,3,4,'mg',150),('Vecuronium',1,18,.1,.1,'mg',0),('Cisatracurium',2,13,.1,.15,'mg',0),('Acetaminophen IV',2,18,15,15,'mg',750),('Ketorolac',2,18,.5,.5,'mg',15),('Fentanyl, during the case',1,18,.5,1,'mcg',50),('Morphine',1,18,.05,.1,'mg',4),('Hydromorphone',1,18,.01,.015,'mg',.5),('Dexmedetomidine, emergence agitation',1,18,.25,.5,'mcg',0),('Sugammadex, 2 or more twitches',1,18,2,2,'mg',0),('Sugammadex, deep block',1,18,4,4,'mg',0),('Neostigmine',1,18,.03,.07,'mg',5),('Glycopyrrolate, with neostigmine',1,18,.01,.01,'mg',1),('Ondansetron',1,18,.1,.1,'mg',4),('Dexamethasone',1,18,.15,.15,'mg',4),('Cefazolin',1,18,30,30,'mg',2000)]
# infusions: low, high, unit per hour factor to mL/h or mcg/h
I=[('Propofol, first 30 min',1,17,200*60/1e4,300*60/1e4,'mL/h'),('Propofol, after 30 min',1,17,125*60/1e4,180*60/1e4,'mL/h'),('Propofol, TIVA',17,18,.6,1.2,'mL/h'),('Remifentanil',1,18,3,15,'mcg/h'),('Dexmedetomidine, sedation',2,18,.125,.375,'mL/h'),('Rocuronium infusion',1,18,.42,.6,'mg/h')]
U='http://127.0.0.1:8123/dist/site/index.html';nums=lambda s:[float(x) for x in re.findall(r'[\d.]+',s.replace(',',''))]
near=lambda a,b:abs(a-b)<=max(.051*b,.0051) # shown to two or three figures
SET="""a=>{const S=__map.S,c=S.days[S.cur].cases[0];S.ui.begun=1;S.ui.home=0;S.ui.step=a.s||'plan';S.ui.open=a.o||'i';c.wb='u';c.v=a.v||{};c.f={proc:'Laparoscopic appendectomy',start:'07:30',sex:'F',...a.f};dispatchEvent(new Event('pagehide'))}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':900});er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate;pg.goto(U+'#new');pg.wait_for_timeout(300)
    def go(f,o='i',v={},s='plan'):J(SET,{'f':f,'o':o,'v':v,'s':s});pg.reload();pg.wait_for_timeout(200)
    bad=[];cnt=0;random.seed(7)
    for y,w in[(1,8),(1,10.4),(2,12),(3,14.5),(5,18),(8,25),(10,32),(11,40),(12,49.9),(12,50),(13,49),(13,50),(15,80),(16,63),(17,49),(17,70),(17,130)]+[(random.randint(1,17),round(random.uniform(8,110),1)) for _ in range(14)]:
        go({'age':str(y),'wt':str(w)});pg.click('[data-a=casedoses] >> nth=0');pg.wait_for_timeout(60)
        R=J("()=>[...document.querySelectorAll('.cd')].map(e=>[e.querySelector('b').textContent,e.querySelector('output').textContent])");got={};[got.setdefault(a,[]).append(t) for a,t in R]
        want=[x for x in E if x[1]<=y<x[2]];wi=[x for x in I if x[1]<=y<x[2]]
        if sorted(a for a,_ in R)!=sorted([x[0] for x in want]+[x[0] for x in wi]):bad.append((y,w,'rows',set(got)^{x[0] for x in want+wi}))
        for nm,_,_,lo,hi,u,cap in want:
            cnt+=1;t=got.get(nm,['?'])[0];c=3000 if nm=='Cefazolin' and w>=120 else cap;e=[min(c,w*z) if c else w*z for z in(lo,hi)]
            if nm=='Acetaminophen IV' and y>=13 and w>=50:e=[1000]*2
            if nm=='Ketorolac' and y==17 and w>=50:e=[30]*2
            g=nums(t)
            if not t.endswith(' '+u) or not near(g[0],e[0]) or not near(g[-1],e[1]) or c and g[-1]>max(c,e[1])+1e-9:bad.append((y,w,nm,t,e))
        for nm,_,_,lo,hi,u in wi:
            cnt+=1;t=got.get(nm,['?'])[0];g=nums(t);e=[lo*w,hi*w]
            if not t.endswith(' '+u) or not(abs(g[0]-e[0])<=max(.051*e[0],.51) and abs(g[-1]-e[1])<=max(.051*e[1],.51)):bad.append((y,w,nm,t,e))
    ok(f'{cnt} pediatric amounts match a separate calculation',not bad,bad[:8])
    go({'age':'8 mo','wt':'8'});pg.click('[data-a=casedoses] >> nth=0');ok('under 1 year: nothing calculated',pg.locator('.cd').count()==0 and 'Under 1 year' in pg.inner_text('#dbody'));pg.keyboard.press('Escape')
    # offers inside the plan
    T=lambda:J("JSON.stringify(__map.model().cases[0].secs)");tap=lambda bx,i:J("s=>document.querySelector(s).click()",f'[data-a="chip:{bx}:{i}"]');use=lambda bx,i,k:J("s=>document.querySelector(s).click()",f'[data-a="opt:{bx}:{i}:={k}"]')
    go({'age':'5','wt':'18'});tap('i','propofol');pg.wait_for_timeout(80);ok('child: option asks for a dose and offers one','45–54 mg' in pg.inner_text('#box-i') and 'Choose a dose' in pg.inner_text('#box-i'));ok('child: adult mg/kg choices are gone',pg.locator('[data-a="opt:i:propofol:#1"]').count()==0);use('i','propofol','propofol');pg.wait_for_timeout(80);ok('one tap puts it on the plan','Propofol 45–54 mg (2.5–3 mg/kg)' in T(),T()[-900:])
    J("()=>{__map.S.days[__map.S.cur].cases[0].f.wt='25';dispatchEvent(new Event('pagehide'))}");pg.reload();pg.wait_for_timeout(250);ok('new weight, new amount','63–75 mg (2.5–3 mg/kg)' in T() and '45–54' not in T(),T()[-900:])
    J("()=>{__map.S.days[__map.S.cur].cases[0].f.age='8 mo';dispatchEvent(new Event('pagehide'))}");pg.reload();pg.wait_for_timeout(250);ok('no longer valid: amount disappears','mg (' not in T() and '=propofol' not in T(),T()[-900:])
    go({'age':'9','wt':'30'},v={'i':{'t':'','c':{k:{'l':k.title(),'d':'','k':[]} for k in('fentanyl','propofol','rocuronium','rsi')}}});J("document.querySelector('[data-a=usual]').click()");pg.wait_for_timeout(80);t=T();ok('fill standard doses, RSI',all(x in t for x in('75–90 mg','30–90 mcg','RSI 27–36 mg')),t[-900:])
    go({'age':'9','wt':'30'},'m2');tap('m2','tiva');pg.wait_for_timeout(80);x=pg.inner_text('#box-m2');ok('child TIVA',all(q in x for q in('36–54 mL/h','23–32 mL/h','90–450 mcg/h')) and '100–150 mcg' not in x,x[-900:])
    go({'age':'45','wt':'70','ht':'175','sex':'M'},'m2');tap('m2','tiva');pg.wait_for_timeout(80);x=pg.inner_text('#box-m2');ok('adult TIVA shows the pump rate','42–63 mL/h' in x and '210–840 mcg/h' in x,x[-700:]);J("document.querySelector('[data-a^=\"opt:m2:tiva:propofol\"]').click()");pg.wait_for_timeout(80);ok('and prints it','42–63 mL/h at 10 mg/mL' in T(),T()[-700:])
    for bx,i,k,w in(('m2','remifentanil','remifentanil-general-anesthesia','210–840 mcg/h'),('m2','dexmedetomidine','dexmedetomidine','3.5–12 mL/h'),('e','neostigmine-glycopyrrolate','neostigmine','2–5 mg'),('post','acetaminophen','acetaminophen-iv','1,000 mg'),('m2','ketamine-infusion','ketamine-infusion','7–21 mg/h')):
        go({'age':'45','wt':'70','ht':'175','sex':'M'},bx)
        if not pg.locator(f'[data-a="chip:{bx}:{i}"]').count():pg.click(f'[data-a="morechips:{bx}"]')
        tap(bx,i);pg.wait_for_timeout(80);use(bx,i,k);pg.wait_for_timeout(80);ok(f'adult {i}',w in T(),T()[-600:])
    go({'age':'45'},'m2');tap('m2','dexmedetomidine');pg.wait_for_timeout(80);ok('no weight: says what to enter','Enter a weight' in pg.inner_text('#box-m2'));pg.click('#box-m2 [data-a=cdgo]');pg.wait_for_timeout(120);ok('and goes there',pg.locator('#cf-wt').is_visible())
    go({'age':'7','wt':'22'},v={'pulm':{'t':'','c':{'osa':{'l':'OSA','d':'','k':[]}}}});pg.click('[data-a=casedoses] >> nth=0');t=pg.inner_text('#dbody');ok('sleep apnea opioid caution','50 to 67% lower opioid' in t and 'Not yet reviewed by an attending' in t);pg.keyboard.press('Escape')
    # layout, every offering option selected, three widths
    for W in(320,390,1280):
        pg.set_viewport_size({'width':W,'height':900})
        for f in({'age':'6','wt':'20.5'},{'age':'44','wt':'104','ht':'168','sex':'M'}):
            v=J("()=>{const o={};for(const k in CDUSE){const [b,i]=k.split(':'),c=SHARED_DEFAULT.boxes.find(x=>x.id===b).chips.find(x=>x.id===i);(o[b]??={t:'',c:{}}).c[i]={l:c.l,d:'',k:[]}}return o}")
            for o in('p','i','m2','e','post'):
                go(f,o,v);q=J("""()=>{const o=[];if(document.documentElement.scrollWidth>innerWidth)o.push('page scrolls');for(const e of document.querySelectorAll('.cdo .opt')){if(e.scrollWidth>e.clientWidth+1)o.push(e.innerText);const r=e.getBoundingClientRect(),z=e.nextElementSibling?.getBoundingClientRect();if(z&&z.top<r.bottom-3)o.push('overlap '+e.innerText)}return o}""");ok(f'{W} {f["age"]}y {o} fits',not q,q[:4])
            for k in v:
                for i in v[k]['c']:v[k]['c'][i]['k']=['='+x for x in J("([b,i,w])=>{const u=CDUSE[b+':'+i][w].split('|').filter(Boolean);return u.map(n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-'))}",[k,i,1 if f['age']=='6' else 0])]
            go(f,'i',v,'sheets');r=J("""()=>{const o=[];for(const fmt of['day','case']){__map.S.ui.fmt=fmt;for(const pg of __map.build(true).pages){const d=document.createElement('div');d.style.cssText='position:absolute;left:0;top:0;width:'+pg.w+'px';d.innerHTML=SHEETS.svg(pg);document.body.append(d);const t=[...d.querySelectorAll('text')].map(e=>{const r=e.getBBox();return{s:e.textContent,x:r.x,y:r.y,r:r.x+r.width,b:r.y+r.height}}).filter(q=>q.s.trim());for(const q of t)if(q.x<-1||q.r>pg.w+1||q.b>pg.h+2)o.push(['off',fmt,q.s.slice(0,50)]);for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){const a=t[i],b=t[j],w=Math.min(a.r,b.r)-Math.max(a.x,b.x),h=Math.min(a.b,b.b)-Math.max(a.y,b.y);if(w>1.2&&h>Math.min(a.b-a.y,b.b-b.y)*.45)o.push(['on',fmt,a.s.slice(0,40),b.s.slice(0,40)])}d.remove()}}return o}""");ok(f'{W} {f["age"]}y every dose printed, nothing overlaps',not r,r[:4]);ok('no raw codes printed','"=' not in T() and ' =' not in T(),T()[:300])
    pg.set_viewport_size({'width':390,'height':900});pg.goto(U+'#doses');pg.reload();pg.wait_for_timeout(300);t=J("document.querySelector('#dbody').textContent");ok('sources window lists them','Ages 1 to 17, checked January 1, 2027' in t and 'Paediatr Anaesth, 2002' in t and 'undefined' not in t,t[:500])
    ok('no errors',not er,er);b.close()
print('fails',n[0])
