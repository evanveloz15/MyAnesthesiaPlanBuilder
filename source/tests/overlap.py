# printed text must never sit on other text: every sheet, both formats, awkward values
import sys,json
from playwright.sync_api import sync_playwright
CHK="""()=>{const out=[];const {pages}=__map.build(true);pages.forEach((p,pi)=>{const d=document.createElement('div');d.style.cssText='position:absolute;left:0;top:0;width:'+p.w+'px';d.innerHTML=SHEETS.svg(p);document.body.append(d);const t=[...d.querySelectorAll('text')].map(e=>{const r=e.getBBox();return{s:e.textContent,x:r.x,y:r.y,r:r.x+r.width,b:r.y+r.height}}).filter(q=>q.s.trim());
for(const q of t)if(q.x<-1||q.r>p.w+1||q.b>p.h+2)out.push(['off page',pi,q.s.slice(0,60)]);
for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){const a=t[i],b=t[j],w=Math.min(a.r,b.r)-Math.max(a.x,b.x),h=Math.min(a.b,b.b)-Math.max(a.y,b.y);if(w>1.2&&h>Math.min(a.b-a.y,b.b-b.y)*.45)out.push(['on top',pi,a.s.slice(0,50),b.s.slice(0,50)])}d.remove()});return out}"""
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':1200,'height':900}).new_page();J=pg.evaluate
    pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);pg.click('[data-a=fresh]');pg.click('[data-a=agree]');pg.keyboard.press('Escape')
    pg.fill('#cf-proc','lap chole');pg.click('#plist button >> nth=0');pg.fill('#cf-age','8 mo');pg.press('#cf-age','Tab')
    base=J("JSON.stringify(__map.S.days[__map.S.cur].cases[0])")
    NP=J("window.NPOS")+['','solids 2100, clears 0500 with black coffee'];PO=J("Object.values(window.POSNS).flatMap(x=>Array.isArray(x)?x:x.split('|'))")
    n=0
    for cases in (1,3,4,7):
        for k in range(0,max(len(NP),len(PO)),1 if cases==3 else 5):
            J("""([base,cases,np,po,k])=>{const S=__map.S,d=S.days[S.cur];Object.assign(d.f,{room:'12',staff:'Attendingname',senior:'Longseniorname',intern:'Residentname'});d.cases=Array.from({length:cases},(_,i)=>{const c=JSON.parse(base);c.id='c'+k+'x'+i;Object.assign(c.f,{npo:np[(k+i)%np.length],pos:po[(k+i*7)%po.length],posq:i%2?'1':'',asa:['III','IVE','II'][i%3],age:['58','90+','8 mo'][i%3],sex:'F',wt:'122.5',ht:'178',wtn:'11 months ago',surg:'Verylongsurgeonname',start:'1'+i+':30',side:'R',hgb:'12.8 / 210',cr:'0.9 / 4.1',ivs:'L',ivp:'Forearm',rb:'y',bk:'R|Interscalene|Single shot|ropivacaine 0.5% 20 mL'});c.v.cardiac={t:'',c:{'gt-4-mets':{l:'>4 METs',d:'',k:['excellent, over 10']}}};if(c.v.a?.c?.ett)c.v.a.c.ett.pm=1;return c})}""",[base,cases,NP,PO,k])
            for f in ('day','case'):
                J(f"()=>{{__map.S.ui.fmt='{f}'}}");r=J(CHK);n+=1
                if r:bad+=len(r);print('FAIL',f,cases,k,json.dumps(r[:4],ensure_ascii=False))
    print('checked',n,'bad',bad);b.close()
