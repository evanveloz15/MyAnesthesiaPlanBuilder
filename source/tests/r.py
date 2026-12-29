from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
import json,sys
ok=lambda n,c,x='':print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
    b=p.webkit.launch();pg=b.new_page(viewport={'width':390,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file:///home/claude/map/dist/site/index.html#new');pg.wait_for_timeout(300)
    # every option in every box, with a note, must survive a reload exactly
    pg.evaluate("""()=>{const S=__map.S,c=S.days[S.cur].cases[0];c.f.proc='X';for(const b of __map.SHARED.boxes){c.v[b.id]={t:'typed '+b.id,c:Object.fromEntries(b.chips.map(k=>[k.id,{l:k.l,d:'n',k:k.o.slice(0,1)}]))}}}""")
    a=pg.evaluate("__map.asText(true)");pg.click('#steps [data-a="step:case"]');pg.fill('#cf-surg','Z');pg.fill('#cf-surg','');pg.wait_for_timeout(600);pg.reload();pg.wait_for_timeout(400);c=pg.evaluate("__map.asText(true)")
    ok('all '+str(pg.evaluate("__map.SHARED.boxes.length"))+' boxes survive reload',a==c,[x for x in a.split('\n') if x not in c][:3]);ok('errors',not er,er)
    # each box alone with one tick
    for i in pg.evaluate("__map.SHARED.boxes.map(b=>b.id)"):
        pg.evaluate("i=>{const S=__map.S,c=S.days[S.cur].cases[0],k=__map.SHARED.boxes.find(b=>b.id===i).chips[0];c.v={[i]:{t:'',c:{[k.id]:{l:k.l,d:'',k:[]}}}}}",i);pg.click('#steps [data-a="step:case"]');pg.fill('#cf-surg','Q');pg.wait_for_timeout(350);pg.reload();pg.wait_for_timeout(150)
        if not pg.evaluate("i=>{const v=__map.S.days[__map.S.cur].cases[0].v[i];return !!v&&Object.keys(v.c).length===1}",i): ok('box '+i,False)
    print('single-box check done');b.close()
