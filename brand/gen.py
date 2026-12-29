from playwright.sync_api import sync_playwright
import base64,re
F=open('/home/claude/map/src/fonts.js').read()
NAVY,GOLD,W='#13284f','#ffc526','#ffffff'
# 1: two capnogram breaths that read as a lowercase m
def cap(c,w=46): return f'<path d="M66 356H112C124 356 126 350 128 338L144 206C147 184 156 174 178 171L222 165C240 163 246 170 247 188L256 338C257 350 259 356 266 356C273 356 275 350 276 338L290 206C293 184 302 174 324 171L368 165C386 163 392 170 393 188L402 338C403 350 406 356 418 356H446" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def m1(bg,a,b): return cap(a)
# 2: pocket-fold sheet with one breath across it
def m2(bg,a,b): return f'<path d="M142 92H318L390 164V400a22 22 0 0 1-22 22H142a22 22 0 0 1-22-22V114a22 22 0 0 1 22-22Z" fill="{b}"/><path d="M318 92L390 164H340a22 22 0 0 1-22-22Z" fill="{bg}" opacity=".35"/><path d="M160 340H196C206 340 208 335 209 326L218 250C220 234 226 228 242 226L276 222C290 220 294 226 295 240L302 326C303 335 305 340 314 340H350" fill="none" stroke="{bg}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>'
# 3: plan checklist, last line is the breath
def m3(bg,a,b): 
    r=''.join(f'<path d="M104 {y}l20 20 38-42" fill="none" stroke="{a}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><path d="M224 {y}H408" stroke="{b}" stroke-width="32" stroke-linecap="round"/>' for y in(150,248))
    return r+f'<path d="M100 382H196C208 382 209 376 210 368L216 336C218 326 222 322 232 322H296C306 322 310 326 312 336L318 368C319 376 320 382 332 382H410" fill="none" stroke="{a}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>'
# 4: vaporizer dial
def m4(bg,a,b):
    import math;t=''
    for i in range(9):
        an=math.radians(-210+i*30);R1,R2=150,(192 if i%2==0 else 178);t+=f'<path d="M{256+R1*math.cos(an):.1f} {266+R1*math.sin(an):.1f}L{256+R2*math.cos(an):.1f} {266+R2*math.sin(an):.1f}" stroke="{b}" stroke-width="22" stroke-linecap="round"/>'
    an=math.radians(-60);return t+f'<circle cx="256" cy="266" r="104" fill="{a}"/><path d="M256 266L{256+72*math.cos(an):.1f} {266+72*math.sin(an):.1f}" stroke="{bg}" stroke-width="28" stroke-linecap="round"/>'
M=[('Capnogram m',m1),('Pocket sheet',m2),('Checklist',m3),('Vaporizer dial',m4)]
def tile(f,s,bg=NAVY,a=GOLD,b=W,r=112): return f'<svg width="{s}" height="{s}" viewBox="0 0 512 512"><rect width="512" height="512" rx="{r}" fill="{bg}"/>{f(bg,a,b)}</svg>'
def bare(f,s,bg,a,b): return f'<svg width="{s}" height="{s}" viewBox="0 0 512 512">{f(bg,a,b)}</svg>'
if __name__=='__main__':
    import json
    fonts=re.search(r'UIFONTS\s*=\s*(\{.*?\})\s*;',F,re.S)
    css=''.join(f"@font-face{{font-family:A;font-weight:{w};src:url(data:font/woff2;base64,{b})}}" for w,b in re.findall(r'[\'"]?(\d00)[\'"]?\s*:\s*[\'"]([A-Za-z0-9+/=]{500,})[\'"]',F))
    rows=''.join(f'''<div class=c><h2>{i+1}. {n}{' (my pick)' if i==0 else ''}</h2><div class=r>{tile(f,230)}<div>{tile(f,72)} {tile(f,36)} {tile(f,20)}<br><br>{tile(f,72,W,NAVY,NAVY) if i!=1 else tile(f,72,W,NAVY,NAVY)}</div></div><div class=h>{bare(f,48,NAVY,GOLD,W)}<b>My Anesthesia Plan</b></div></div>''' for i,(n,f) in enumerate(M))
    html=f'<style>{css}body{{margin:0;padding:36px;background:#e6eaef;font-family:A;width:1080px;display:grid;grid-template-columns:1fr 1fr;gap:36px 40px}}h2{{margin:0 0 14px;font-size:26px;color:#0e1a30}}.r{{display:flex;gap:24px;align-items:center}}.h{{margin-top:18px;background:{NAVY};color:#fff;border-radius:10px;padding:12px 18px;display:flex;gap:12px;align-items:center;font-size:25px}}</style>{rows}'
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1152,'height':1000},device_scale_factor=1.5);pg.set_content(html);pg.wait_for_timeout(300);pg.screenshot(path='board.png',full_page=True);b.close()
