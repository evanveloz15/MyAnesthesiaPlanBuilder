# The black-ink logo on printed sheets: there on every page with the website line, gone when that is off, black or white only, never on text, inside the page
import json
from playwright.sync_api import sync_playwright
CHK="""()=>{const out=[],{pages}=__map.build(true);pages.forEach((p,pi)=>{const L=p.ops.filter(o=>o.k==='p');if(!L.length){out.push(['none',pi]);return}
for(const o of L)for(const c of [o.fill,o.c])if(c&&!['#000000','#ffffff'].includes(c))out.push(['ink',pi,c]);
for(let k=0;k<L.length;k+=5){const q=L.slice(k,k+5).flatMap(o=>o.p.map(a=>[a[0],a[1],o.lw/2])),x0=Math.min(...q.map(a=>a[0]-a[2])),x1=Math.max(...q.map(a=>a[0]+a[2])),y0=Math.min(...q.map(a=>a[1]-a[2])),y1=Math.max(...q.map(a=>a[1]+a[2]));
if(x0<8||y0<8||x1>p.w-8||y1>p.h-3)out.push(['edge',pi,x0,y0,x1,y1]);
const d=document.createElement('div');d.style.cssText='position:absolute;left:0;top:0;width:'+p.w+'px';d.innerHTML=SHEETS.svg(p);document.body.append(d);
for(const e of d.querySelectorAll('text')){if(!e.textContent.trim())continue;const r=e.getBBox();if(Math.min(x1,r.x+r.width)-Math.max(x0,r.x)>.3&&Math.min(y1,r.y+r.height*.82)-Math.max(y0,r.y+r.height*.2)>.3)out.push(['on text',pi,e.textContent.slice(0,40)])}
for(const o of p.ops)if(o.k==='r'&&(o.fill||o.stroke)&&o.w>30&&Math.min(x1,o.x+o.w)-Math.max(x0,o.x)>.3&&Math.min(y1,o.y+o.h)-Math.max(y0,o.y)>.3&&o.h<400)out.push(['on box',pi,o.x,o.y,o.w,o.h]);
for(const o of p.ops)if(o.k==='l'&&Math.min(x1,Math.max(o.x1,o.x2))-Math.max(x0,Math.min(o.x1,o.x2))>=0&&Math.min(y1,Math.max(o.y1,o.y2))-Math.max(y0,Math.min(o.y1,o.y2))>=0)out.push(['on line',pi,o.x1,o.y1,o.x2,o.y2]);d.remove()}});return out}"""
bad=n=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':1200,'height':900}).new_page();J=pg.evaluate
    pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);pg.click('[data-a=fresh]');pg.click('[data-a=agree]');pg.keyboard.press('Escape')
    pg.fill('#cf-proc','lap chole');pg.click('#plist button >> nth=0');pg.fill('#cf-age','58');pg.press('#cf-age','Tab');base=J("JSON.stringify(__map.S.days[__map.S.cur].cases[0])")
    for cases in (1,2,3,4,6,7):
        for extra in (0,6,14):
            for goal in ('','Practice fiberoptic skills and a smooth wake-up, then review the airway algorithm with staff before the first case'):
                J("""([base,n,x,g])=>{const S=__map.S,d=S.days[S.cur];S.ui.pr={...(S.ui.pr||{}),web:true};Object.assign(d.f,{room:'12',staff:'Attendingname',senior:'Longseniorname',intern:'Residentname',goal:g});d.cases=Array.from({length:n},(_,i)=>{const c=JSON.parse(base);c.id='c'+i+'x'+x;for(const k of ['cardiac','pulm','endo','ask'])if(x)c.v[k]={...(c.v[k]||{c:{}}),t:Array.from({length:x},(_,j)=>'Extra finding number '+j+' with some detail').join('\\n')};return c})}""",[base,cases,extra,goal])
                for f in ('day','case'):
                    J(f"()=>{{__map.S.ui.fmt='{f}'}}");r=J(CHK);n+=1
                    if r:bad+=len(r);print('FAIL',f,cases,extra,bool(goal),json.dumps(r[:4]))
    for f in ('day','case'):
        k=J("f=>{const S=__map.S;S.ui.fmt=f;S.ui.pr.web=false;const n=__map.build(true).pages.reduce((a,p)=>a+p.ops.filter(o=>o.k==='p').length,0);S.ui.pr.web=true;return n}",f);n+=1
        if k:bad+=1;print('FAIL still printed when off',f,k)
    print('checked',n,'bad',bad);b.close()
