from gen import *
# refined: sheet with gold turned corner, one crisp breath: sharp upstroke, slow-rising plateau, sharp downstroke
def wave(c,x0,x1,yb,yt,w,rise=14):
    s=x1-x0;a=x0+s*.26;b=x0+s*.74;r=s*.055
    return f'<path d="M{x0} {yb}H{a-r:.0f}Q{a:.0f} {yb} {a+r*.25:.0f} {yb-r:.0f}L{a+s*.055-r*.1:.0f} {yt+rise+r*1.2:.0f}Q{a+s*.06:.0f} {yt+rise:.0f} {a+s*.06+r*1.2:.0f} {yt+rise-r*.2:.0f}L{b-s*.04-r*1.2:.0f} {yt+r*.2:.0f}Q{b-s*.03:.0f} {yt:.0f} {b-s*.03+r*.2:.0f} {yt+r*1.2:.0f}L{b-r*.25:.0f} {yb-r:.0f}Q{b:.0f} {yb} {b+r:.0f} {yb}H{x1}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def a(bg,g,b): return f'<path d="M146 76H312L402 166V408a28 28 0 0 1-28 28H146a28 28 0 0 1-28-28V104a28 28 0 0 1 28-28Z" fill="{b}"/><path d="M312 76L402 166H336a24 24 0 0 1-24-24Z" fill="{g if g!=b else bg}"{"" if g!=b else " opacity=.45"}/>'+wave(bg,160,360,350,226,32)
# open fold: two panels, the breath crosses the fold
def bb(bg,g,b): return f'<path d="M78 128a24 24 0 0 1 30-23L256 142V420L96 380a24 24 0 0 1-18-23Z" fill="{b}"/><path d="M434 128a24 24 0 0 0-30-23L256 142V420L416 380a24 24 0 0 0 18-23Z" fill="{g if g!=b else b}"{"" if g!=b else " opacity=.55"}/>'+wave(bg,122,390,326,214,32,12)
# single sheet, breath in a gold band across the page and off both edges
def cc(bg,g,b): return f'<rect x="118" y="76" width="276" height="360" rx="28" fill="{b}"/><path d="M166 140H292M166 190H246" stroke="{bg}" stroke-width="24" stroke-linecap="round" opacity="{1 if g==b else .28}"/>'+wave(bg if g==b else g,60,452,366,250,62,12).replace(f'stroke="{bg if g==b else g}"',f'stroke="{bg}"')+wave(g if g!=b else b,60,452,366,250,32,12)
V=[('2A. Turned corner',a),('2B. Open fold',bb),('2C. Trace across the page',cc)]
if __name__=='__main__':
    css=''.join(f"@font-face{{font-family:A;font-weight:{w};src:url(data:font/woff2;base64,{b})}}" for w,b in re.findall(r'[\'"]?(\d00)[\'"]?\s*:\s*[\'"]([A-Za-z0-9+/=]{500,})[\'"]',F))
    rows=''.join(f'''<div><h2>{n}</h2>{tile(f,270)}<div class=r>{tile(f,80)}{tile(f,40)}{tile(f,24)}{tile(f,80,W,NAVY,NAVY)}</div><div class=h>{bare(f,44,NAVY,GOLD,W)}<b>My Anesthesia Plan</b></div></div>''' for n,f in V)
    html=f'<style>{css}body{{margin:0;padding:36px;background:#e6eaef;font-family:A;width:1080px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:30px}}h2{{margin:0 0 14px;font-size:23px;color:#0e1a30}}.r{{display:flex;gap:16px;align-items:end;margin-top:18px}}.h{{margin-top:18px;background:{NAVY};color:#fff;border-radius:10px;padding:11px 14px;display:flex;gap:10px;align-items:center;font-size:22px}}</style>{rows}'
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1152,'height':560},device_scale_factor=1.6);pg.set_content(html);pg.wait_for_timeout(300);pg.screenshot(path='board2.png',full_page=True);b.close()
