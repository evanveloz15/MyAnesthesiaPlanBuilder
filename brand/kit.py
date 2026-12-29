import sys,re,os,shutil;sys.path.insert(0,'/tmp/logo');os.chdir('/home/claude/map')
from mark import mark
from playwright.sync_api import sync_playwright
NAVY,GOLD,W='#13284f','#ffc526','#ffffff';C=mark(W,GOLD,NAVY)
def tile(k=1.0,r=0): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="{r}" fill="{NAVY}"/><g transform="translate(256 256) scale({k}) translate(-256 -262)">{C}</g></svg>'
bare=lambda m:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="66 92 380 340">{m}</svg>'
F=open('src/fonts.js').read();FT={w:b for w,b in re.findall(r'[\'"]?(\d00)[\'"]?\s*:\s*[\'"]([A-Za-z0-9+/=]{500,})[\'"]',F)};css=''.join(f"@font-face{{font-family:A;font-weight:{w};src:url(data:font/woff2;base64,{b})}}" for w,b in FT.items())
S={'logo-app-icon.svg':tile(1,112),'logo-mark-on-dark.svg':bare(C),'logo-mark-on-light.svg':bare(mark(NAVY,GOLD,W)),'logo-mark-one-color.svg':bare(mark('#000','#000','#fff',' fill-opacity=".62"'))}
for n,s in S.items(): open('brand/'+n,'w').write(s)
open('site/favicon.svg','w').write(tile(1.12,96))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def shot(html,w,h,out,clear=False,scale=1):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=scale);pg.set_content(f'<style>{css}html,body{{margin:0;{"background:transparent" if clear else ""}}}svg{{display:block}}</style>{html}');pg.wait_for_timeout(200);pg.screenshot(path=out,omit_background=clear);pg.close()
    for n,s,k in(('site/icon-180.png',180,1.08),('site/icon-192.png',192,1.08),('site/icon-512.png',512,1.08),('site/icon-maskable-512.png',512,.84),('brand/app-store-icon-1024.png',1024,1.08),('brand/google-play-icon-512.png',512,1.08)): shot(f'<div style="width:{s}px">{tile(k)}</div>',s,s,n)
    for n,m,col in(('on-dark',C,W),('on-light',mark(NAVY,GOLD,W),'#0e1a30')):
        shot(f'<div style="display:flex;align-items:center;gap:34px;padding:30px;font:700 96px A;letter-spacing:-.01em;color:{col};white-space:nowrap"><div style="width:180px">{bare(m)}</div>My Anesthesia Plan</div>',1180,222,f'brand/logo-with-name-{n}.png',True,2)
    pg=b.new_page();pg.add_init_script("localStorage.setItem('map-terms','2026-12-28')");pg.goto('file:///home/claude/map/dist/site/index.html');pg.wait_for_timeout(300);pg.click('.hl [data-a=example]');img=pg.evaluate("document.fonts.load('10px SheetC').then(()=>document.fonts.load('10px SheetCB')).then(()=>SHEETS.canvas(__map.build(true).pages[0],2).toDataURL())");pg.close()
    shot(f'<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:{NAVY};color:#fff;font-family:A"><div style="position:absolute;left:64px;top:74px;width:124px">{bare(C)}</div><h1 style="font-size:70px;line-height:1.04;margin:0;position:absolute;left:64px;top:214px;width:440px;letter-spacing:-.01em">My Anesthesia Plan Builder</h1><p style="position:absolute;left:64px;top:470px;width:400px;font-size:29px;line-height:1.28;margin:0;color:{GOLD}">Pocket Day Sheets and full detailed Case Plans.</p><img src="{img}" style="position:absolute;left:560px;top:70px;width:860px;box-shadow:0 20px 50px #0007"></div>',1200,630,'site/preview.png')
    b.close()
