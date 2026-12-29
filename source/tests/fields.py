# Every field with awkward input, every menu choice, every procedure, every default plan, every blank sheet
from playwright.sync_api import sync_playwright
import sys,os,re,collections;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree,_open
LAY=re.search(r'LAY=r"""(.*?)"""',open(os.path.dirname(os.path.abspath(__file__))+'/crawl.py').read(),re.S).group(1)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;ENG=sys.argv[2] if len(sys.argv)>2 else 'webkit'
LONG='Pneumonoultramicroscopicsilicovolcanoconiosis with a very long description that keeps going well past what fits '*3
STR=[LONG,'A'*180,'<b>x</b><img src=x onerror=alert(1)>',"O'Brien & \"quotes\" / \\ ; : | ~","😀 ünïcödé 中文 العربية",'-5','0','99999','1e9','   ','\t']
bad=collections.OrderedDict()
def note(w,l):
    for x in l: bad.setdefault(x,w)
with sync_playwright() as p:
    b=p.webkit.launch() if ENG=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':W,'height':844});pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));al=[];pg.on('dialog',lambda d:(al.append(d.message),d.dismiss()));J=pg.evaluate
    U='http://127.0.0.1:8123/dist/site/index.html#new';pg.goto(U);pg.wait_for_timeout(300);n=0
    def flds(): return J("()=>{const d=document.querySelector('#dlg'),r=d.open?d:document.querySelector('#form');return [...r.querySelectorAll('input:not([type=file]):not([type=checkbox]),textarea,select')].filter(e=>{const c=e.closest('details:not([open])');return e.getBoundingClientRect().width&&!e.disabled&&!c}).map(e=>e.id)}")
    def sweep(where):
        global n
        for i in flds():
            s='#'+re.sub(r'([:.])',r'\\\1',i)
            if not i or not pg.locator(s).count(): continue
            tag=J("i=>{const e=document.getElementById(i);return e.tagName+':'+(e.type||'')}",i)
            if J("i=>document.getElementById(i).readOnly===true",i): continue
            if tag.startswith('SELECT'):
                for v in J("i=>[...document.getElementById(i).options].map(o=>o.value)",i):
                    if pg.locator(s).count(): pg.select_option(s,v);n+=1
                note(f'{where} {i}',J(LAY));continue
            if 'date' in tag or 'time' in tag:
                pg.fill(s,'2027-01-04' if 'date' in tag else '07:45');n+=1;note(f'{where} {i}',J(LAY));continue
            for v in STR:
                if not pg.locator(s).count(): break
                pg.fill(s,v);n+=1
                if v in STR[:3]: note(f'{where} {i} "{v[:12]}"',J(LAY))
            if pg.locator(s).count(): pg.fill(s,'');pg.evaluate('document.activeElement.blur()')
            J("()=>{const l=document.querySelector('.plist.on');if(l)document.body.click()}")
        note(where,['error: '+e for e in er]);er.clear()
    st=lambda s:pg.click(f'#steps [data-a="step:{s}"]')
    J("()=>{document.querySelectorAll('details').forEach(d=>d.open=true)}");sweep('case')
    for s in('patient','plan','wrap'):
        st(s);bx=J("()=>[...document.querySelectorAll('[data-a^=\"open:\"]')].map(e=>e.dataset.a)")
        for a in bx:
            if pg.locator(f'[data-a="{a}"]').count():
                if not J("a=>!!document.querySelector(`[data-a=\"${a}\"]`).closest('.box.open')",a): pg.click(f'[data-a="{a}"]')
                for c in J("()=>[...document.querySelectorAll('.box.open .chip[data-a^=\"chip:\"]')].slice(0,2).map(e=>e.dataset.a)"):
                    if pg.locator(f'[data-a="{c}"]').count(): pg.click(f'[data-a="{c}"]')
                sweep(s+' '+a)
    for a in('medlist','calc','feedback','myprocs','tpls','lib','blank'):
        pg.click('#menu');pg.click(f'#dbody [data-a={a}]')
        if a=='myprocs': pg.click('[data-a=mpnew]')
        if a=='blank': pg.click('[data-a="bk:s:plan"]')
        sweep(a);pg.click('#dclose')
    print('field entries',n)
    # script text typed anywhere must stay text
    print('PASS' if not al and not J("document.querySelectorAll('#form img,#dbody img').length") else 'FAIL','typed code stays text',al)
    r=J("""()=>{const S=__map.S,out=[];let n=0;const d0=S.days[S.cur];
      for(const o of Object.values(PROCX))for(const sd of o.s?['','L','R','B']:['']){d0.cases=[{id:'z1',wb:'a',st:'',v:{},f:{proc:o.n,cat:o.k,pos:o.p,side:sd,age:'44',sex:'F',wt:'80',ht:'165'}}];S.ui.c='z1';try{const m=__map.model(),a=__map.build(true),z=Math.min(...a.sizes);if(z<7)out.push('small text '+z+' '+o.n);const t=a.pages[0].ops.filter(q=>q.s).map(q=>q.s).join(' ');if(!m.cases[0].proc.toLowerCase().includes(o.n.slice(1,6).toLowerCase()))out.push('name '+o.n);for(const q of a.pages[0].ops)if(q.s&&(q.x<0||q.y<0||q.x>a.pages[0].w||q.y>a.pages[0].h))out.push('off page '+o.n);__map.checks();n++}catch(e){out.push(o.n+': '+e.message)}}return [n,out.slice(0,12)]}""");print('PASS' if not r[1] else 'FAIL','every procedure, every side: sheets',r)
    # pick each procedure that has a default plan through the page itself, once per plan
    pg.goto(U);pg.reload();pg.wait_for_timeout(300);st('case');seen=0
    for k in J("()=>[...new Set(Object.values(PROCX).map(o=>o.t).filter(Boolean))]"):
        nm=J("k=>Object.values(PROCX).find(o=>o.t===k).n",k)
        if pg.locator('[data-a=noproc]').count(): pg.click('[data-a=noproc]')
        pg.fill('#cf-proc',nm);pg.click(f'#plist [data-p="{nm}"]');ok=J("k=>{const c=__map.S.days[__map.S.cur].cases[0];return c.st===k&&Object.keys(c.v).length>4}",k);seen+=1
        if not ok: print('FAIL plan',k,nm)
    print('default plans applied through the page',seen)
    q=J("""()=>{const o=[];let n=0;const m=document.querySelector('#menu');m.click();document.querySelector('#dbody [data-a=blank]').click();const go=a=>document.querySelector(`#dbody [data-a="${a}"]`).click();
      for(const f of['day','case'])for(const s of['write','check','plan'])for(const c of f==='day'?[1,2,3]:[0])for(const r of[0,1]){go('bk:f:'+f);go('bk:s:'+s);if(c)go('bk:n:'+c);go('bk:r:'+r);const sel=document.querySelector('#bk-p'),ks=sel?[...sel.options].map(x=>x.value):[''];for(const k of ks){const e=document.querySelector('#bk-p');if(e){e.value=k;e.dispatchEvent(new Event('change',{bubbles:true}))}n++;const v=document.querySelectorAll('.bkv svg');if(v.length!==1+r)o.push([f,s,c,r,k,v.length]);for(const g of v){const b=g.viewBox.baseVal;for(const t of g.querySelectorAll('text'))if(+t.getAttribute('y')>b.height||+t.getAttribute('x')>b.width||+t.getAttribute('font-size')<4)o.push(['text',f,s,k,t.textContent])}if(f==='day'){const t=v[0].textContent;for(const w of['DISCUSS BEFORE','RECHECK','CONTINGENCY','ANESTHETIC PLAN','PRE-OP'])if(!t.includes(w))o.push([w,s,k])}}}return [n,o.slice(0,10)]}""");print('PASS' if not q[1] else 'FAIL','every blank sheet',q)
    note('end',['error: '+e for e in er]);print('issues',len(bad))
    for k,v in list(bad.items())[:60]: print('  ',k[:200],'  [',v,']')
    b.close()
