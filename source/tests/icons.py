from playwright.sync_api import sync_playwright
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _agree
import base64
fb=lambda w:base64.b64encode(open('/home/claude/map/vendor/x_'+w,'rb').read()).decode()
import glob
f=glob.glob('/home/claude/map/vendor/x_font*/package/files/*-latin-700-normal.woff2')[0];F=base64.b64encode(open(f,'rb').read()).decode()
ICON='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%%"><rect width="512" height="512" fill="#13284f"/><g transform="translate(256 262)"><rect x="-112" y="-140" width="224" height="284" rx="16" fill="#fff"/><rect x="-52" y="-164" width="104" height="46" rx="12" fill="#ffc526"/>%s</g></svg>'''%''.join(f'<path d="M-82 {y}l14 14 26-30" fill="none" stroke="#13284f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><rect x="-22" y="{y-8}" width="{w}" height="16" rx="8" fill="#13284f"/>' for y,w in((-66,104),(0,82),(66,104)))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for s in(180,192,512):
        pg=b.new_page(viewport={'width':s,'height':s});pg.set_content(f'<body style="margin:0">{ICON}');pg.screenshot(path=f'/home/claude/map/site/icon-{s}.png');pg.close()
    pg=b.new_page();pg.goto('file:///home/claude/map/dist/site/index.html#new');pg.click('#menu');pg.click('#dbody [data-a=example]');img=pg.evaluate("document.fonts.load('10px SheetC').then(()=>document.fonts.load('10px SheetCB')).then(()=>SHEETS.canvas(__map.build(true).pages[0],2).toDataURL())");pg.close()
    pg=b.new_page(viewport={'width':1200,'height':630});pg.set_content(f'''<style>@font-face{{font-family:A;src:url(data:font/woff2;base64,{F})}}body{{margin:0;background:#13284f;color:#fff;font-family:A;width:1200px;height:630px;overflow:hidden;position:relative}}h1{{font-size:82px;line-height:1.02;margin:0;position:absolute;left:64px;top:92px;width:450px}}p{{position:absolute;left:64px;top:452px;width:400px;font-size:31px;line-height:1.25;margin:0;color:#ffc526}}img{{position:absolute;left:540px;top:64px;width:820px;transform:rotate(-4deg);box-shadow:0 30px 60px #0008}}</style><h1>My Anesthesia Plan Builder</h1><p>Structured anesthetic plans. One pocket Day Sheet.</p><img src="{img}">''');pg.wait_for_timeout(400);pg.screenshot(path='/home/claude/map/site/preview.png')
    b.close()
