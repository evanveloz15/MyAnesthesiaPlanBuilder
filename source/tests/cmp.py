import pdfplumber,json,re
from playwright.sync_api import sync_playwright
heads={'BIG PICTURE':'big','PATIENT':'P','PLAN · VPMIAME':'L','IF → THEN':'ifthen','RECHECK AT BEDSIDE':'recheck','ASK AT TEAM STEPPS / ATTENDING':'ask','MY LEARNING GOALS':'goals'}
PK=dict(zip(['Airway','Cardiac','Pulm','GI','Endo','Neuro','Meds','Prior','Labs'],['airway','cardiac','pulm','gi','endo','neuro','meds','prior','labs']))
cases=[]
with pdfplumber.open('ref.pdf') as pdf:
  for pg in pdf.pages[:2]:
    for j in range(3):
      x=16+j*258; w=pg.crop((x-1,28,x+245,597)).extract_words(use_text_flow=False,keep_blank_chars=False,extra_attrs=['fontname','size'])
      rows={}
      for q in w: rows.setdefault(round(q['bottom']/2.2),[]).append(q)
      ls=[];last=None
      for q in sorted(w,key=lambda q:(q['bottom'],q['x0'])):
        if last is None or q['bottom']-last>3.2: ls.append([]); last=q['bottom']
        ls[-1].append(q)
      box={};cur=None;hdr=[];lab=None;planN=0;PL=['v','p','m','i','a','m2','e','post']
      for l in ls:
        l.sort(key=lambda q:q['x0']); t=' '.join(q['text'] for q in l)
        if t in heads: cur=heads[t];lab=None;continue
        if cur is None: hdr.append(t);continue
        if cur in('P','L'):
          f=l[0]
          if 'Bold' in f['fontname'] or f['x0']<x+6:
            k=f['text']; l=l[1:]; t=' '.join(q['text'] for q in l)
            order=['V','P','M','I','A','M','E','Post-op']
            if cur=='P': lab=PK[k]
            else:
              i=[n for n,z in enumerate(order) if z==k and n>=planN][0]; lab=PL[i]; planN=i+1
        else: lab=cur
        a=box.setdefault(lab,[])
        if lab=='big': a[:]=[(a[0]+' '+t) if a else t]
        elif re.match('[•☐★]',t): a.append(t[1:].strip())
        elif a: a[-1]+=' '+t
      cases.append((hdr,box))
json.dump(cases,open('ref.json','w'),ensure_ascii=False,indent=1)
for h,b in cases: print(h[:4])
out=[]
for h,b in cases:
  t=' '.join(h); m=re.search(r'(\d\d:\d\d)\s+(.*?)\s+(\d+)([MF]) · (.*?) kg(?: \(([^)]*)\))?(?: / (\d+) cm)?.*? · (\w+) ·(?: \d)? Dr\. (\w+)',t); 
  g=m.groups(); out.append({'f':{'cat':'Urology','start':g[0],'proc':re.sub(r'^\d ','',g[1]),'age':g[2],'sex':g[3],'wt':g[4],'wtn':g[5] or '','ht':g[6] or '','pos':g[7],'surg':g[8]},'v':{k:{'t':'\n'.join(v),'c':{}} for k,v in b.items()}})
day={'id':'d1','ts':1,'f':{'date':'2026-12-28','room':'4','staff':'Benjamin','senior':'Gibbons','intern':'Veloz','goal':'present each patient in under 1 min, ending with my plan + biggest worry'},'cases':out}
json.dump({'days':{'d1':day},'cur':'d1','tpls':{},'active':'shared','ui':{'step':'sheets'}},open('state.json','w'),ensure_ascii=False)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(accept_downloads=True);pg=c.new_page();U='file:///home/claude/map/dist/site/index.html#new';pg.goto(U)
  st=open('state.json').read(); pg.evaluate("s=>{document.body.innerHTML='';localStorage.setItem('my-anesthesia-plan.v1',s)}",st)
  pg.add_init_script("if(!sessionStorage.k){sessionStorage.k=1;localStorage.setItem('my-anesthesia-plan.v1',"+json.dumps(st)+")}");pg.goto(U);pg.wait_for_timeout(400)
  print('sizes',pg.evaluate('Object.entries(__map.build(true).sizes).map(x=>x.join(":"))'))
  with pg.expect_download() as d: pg.click('.outs [data-a="save:1"]')
  d.value.save_as('mine.pdf'); print(pg.evaluate('__map.checks().map(x=>x.c+": "+x.m)'))
