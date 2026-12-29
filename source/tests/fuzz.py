from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
import random,re,subprocess,base64,math
U='file:///home/claude/map/dist/site/index.html#new'
norm=lambda s:re.sub(r'[\s•☐★]+','',s)
JS_SET="""([seed,n])=>{let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647,S=__map.S,d=S.days[S.cur],T=__map.SHARED;S.ui.room=false;d.f.date='2026-12-30';
d.cases=Array.from({length:n},(_,i)=>{const c={id:'z'+i,wb:'aij'[Math.floor(r()*3)],st:'',f:{proc:'Procedure '+i+' with a longer name',cat:'ENT',start:(r()<.8?String(7+Math.floor(r()*9)).padStart(2,'0')+':'+(r()<.5?'00':'30'):''),age:String(Math.floor(r()*90)+1),sex:r()<.5?'M':'F',wt:String(Math.floor(r()*130)+12),ht:String(Math.floor(r()*70)+120),pos:'Supine',surg:'Dr. Test'},v:{big:{t:'Summary words '+i,c:{}}}};
for(const b of T.boxes){const v={t:r()<.15?'typed line A'+i+b.id+'\\nsecond ≥5 → ok '+b.id:'',c:{}};for(const k of b.chips)if(r()<.16){const ks=[];if(k.dose)k.dose.m.forEach(m=>r()<.5&&ks.push(m));k.o.forEach(o=>r()<.3&&ks.push(o));v.c[k.id]={l:k.l,d:r()<.1?'note'+i:'',k:ks}}c.v[b.id]=v}return c});return 1}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto(U);bad=0;mins={}
    for seed in range(1,41):
        n=1+seed%8;pg.evaluate(JS_SET,[seed*7919,n])
        for fmt in('day','case'):
            pg.evaluate("f=>{__map.S.ui.fmt=f}",fmt)
            for mine in(True,False):
                r=pg.evaluate("""async m=>{const r=__map.build(m),bl=SHEETS.pdf(r.pages,'t'),a=new Uint8Array(await bl.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));const M=__map.model();
                const out=[];for(const p of r.pages)for(const o of p.ops){if(o.k=='t'&&(o.y>p.h-4||o.y<4||o.x<2||o.x>p.w-2))out.push(['off page',o.s]);if(p.w==792&&o.k=='t'&&o.s&&o.y-o.z*.75<306&&o.y+o.z*.2>306)out.push(['on fold',o.s])}
                return {b:btoa(s),sz:[...r.sizes],pg:r.pages.length,out,t:M.cases.map(c=>[c.proc,...c.secs.filter(x=>m||!x.mine).flatMap(x=>x.rows.flatMap(y=>y.l)),...(c.boxes.flatMap(x=>x.side?x.l:[]).map(x=>'CASE:'+x))])}}""",mine)
                open('/tmp/f.pdf','wb').write(base64.b64decode(r['b']))
                tx=norm(subprocess.run(['pdftotext','-raw','/tmp/f.pdf','-'],capture_output=True,text=True).stdout)
                want=[t for c in r['t'] for t in c];want=[t[5:] for t in want if t.startswith('CASE:')] if fmt=='case' else [t for t in want if not t.startswith('CASE:')]
                miss=[t for t in want if norm(t) not in tx]
                # wrapped lines can interleave between columns: check word by word
                miss=[t for t in miss if not all(re.sub(r'[,:·]','',norm(w)) in re.sub(r'[,:·]','',tx) for w in t.split())]
                k=(fmt,n);mins[k]=min(mins.get(k,99),min(r['sz']))
                if miss or r['out']: bad+=1;print('BAD',seed,fmt,mine,miss[:3],r['out'][:3])
    print('runs 160, bad',bad,'errors',er);print({f'{k[0]} {k[1]}':round(v,1) for k,v in sorted(mins.items())})
    # independent dose math
    bad=0;cnt=0
    for sex in 'MF':
      for ht in(150,165,180,195):
        for wt in(45,70,99,123,160):
          for wb in 'aiju':
            for cid,m,u,rd,aw in(('propofol',2,'mg',10,0),('fentanyl',1,'mcg',10,0),('rocuronium',1.2,'mg',5,0),('succinylcholine',1.5,'mg',10,1),('etomidate',.3,'mg',2,0),('ketamine',1,'mg',10,0),('lidocaine',1.5,'mg',10,0),('esmolol',.5,'mg',10,0)):
              t=pg.evaluate("""([sex,ht,wt,wb,cid,m])=>{const S=__map.S,d=S.days[S.cur];d.cases=[{id:'q',wb,st:'',f:{age:'40',sex,wt:String(wt),ht:String(ht)},v:{i:{t:'',c:{[cid]:{l:'x',d:'',k:[m]}}}}}];return __map.model().cases[0].boxes.find(b=>b.title.startsWith('I ')).l[0]}""",[sex,ht,wt,wb,cid,m])
              ib=(50 if sex=='M' else 45.5)+2.3*(ht/2.54-60);w=wt
              if not aw and wb!='a' and ht>152 and wt>ib: bm=wt/(ht/100)**2;ad=ib+.4*(wt-ib);w=ib if wb=='i' else ad if wb=='j' else (wt if bm<30 else (wt if cid=='rocuronium' else ad) if bm<35 else (ib if cid=='rocuronium' else ad))
              got=float(re.search(r' ([\d.]+) (mg|mcg) \(',t)[1]);cnt+=1
              if abs(got-w*m)>rd/2+1e-6: bad+=1;print('DOSE',t,w*m)
    print('dose checks',cnt,'wrong',bad)
    b.close()
