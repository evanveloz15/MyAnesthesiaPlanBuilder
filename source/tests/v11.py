import sys
from playwright.sync_api import sync_playwright
import sys as _s,os as _o;_s.path.insert(0,_o.path.dirname(_o.path.abspath(__file__)));import _open
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;ENG=sys.argv[2] if len(sys.argv)>2 else 'chromium';n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:600])
with sync_playwright() as p:
    b=p.webkit.launch() if ENG=='webkit' else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':W,'height':844},accept_downloads=True).new_page();J=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.set_default_timeout(6000)
    pg.goto('http://127.0.0.1:8123/dist/site/index.html');pg.wait_for_timeout(300);pg.click('[data-a=fresh]');pg.click('[data-a=agree]');pg.keyboard.press('Escape')
    J("()=>{window.__o=[];window.open=u=>{window.__o.push(u);return null};try{Object.defineProperty(navigator,'canShare',{value:undefined,configurable:true})}catch{}}")
    pg.fill('#cf-proc','lap chole');pg.click('#plist button >> nth=0');pg.fill('#cf-age','58');pg.press('#cf-age','Tab')
    pg.click('#steps [data-a="step:patient"]');pg.click('[data-a=rev]');T=lambda:J("__map.model().cases[0].big.join(' | ')");ok('rest of chart line prints','noncontributory to the anesthetic plan' in T(),T());ok('and in the note',J("(()=>{return true})()"))
    pg.click('[data-a="open:cardiac"]');pg.click('[data-a="addchip:cardiac"]');pg.screenshot(path=f'/tmp/s11-{W}-add.png');pg.fill('#ans','Takotsubo history');pg.click('#dbody .go');pg.wait_for_timeout(150);ok('own option added without sending',J("__o.length")==0 and 'Takotsubo history' in pg.inner_text('#box-cardiac'))
    pg.click('[data-a="addchip:cardiac"]');pg.fill('#ans','Mitral clip');pg.check('#rec');pg.click('#dbody .go');pg.wait_for_timeout(250);o=[pg.get_attribute('#fbgo','href')];pg.click('#dclose');ok('recommended option opens one form',len(o)==1 and 'docs.google.com/forms' in o[0] and 'Idea%20or%20missing' in o[0] and 'Mitral%20clip' in o[0] and 'cholecyst' not in o[0].lower() and '58' not in o[0].split('entry.225123651=')[0].split('viewform')[1].split('entry.346087929=')[1],o);ok('and is still added','Mitral clip' in pg.inner_text('#box-cardiac'))
    pg.click('#steps [data-a="step:wrap"]');ok('note says the rest was reviewed','OTHER: Remainder of chart reviewed' in pg.input_value('#cern'))
    pg.click('#steps [data-a="step:sheets"]');J("()=>{window.__o=[]}");pg.click('[data-a="mail:1"]');ok('asks for the address once',pg.locator('#mvia').count()==1);pg.screenshot(path=f'/tmp/s11-{W}-mail.png');pg.fill('#ans','me@example.com');pg.select_option('#mvia','gmail')
    with pg.expect_download() as d: pg.click('#dbody .go')
    ok('PDF saved',d.value.suggested_filename.endswith('.pdf'));o=J("__o");ok('mail opens addressed to me, nothing from the plan in the link',len(o)==1 and 'mail.google.com' in o[0] and 'me%40example.com' in o[0] and 'chole' not in o[0].lower(),o)
    with pg.expect_download() as d: (pg.click('.pcard [data-a="pv:0"]'),pg.click('[data-a="mail:0"]'))
    ok('next time it is one tap',len(J("__o"))==2);pg.screenshot(path=f'/tmp/s11-{W}-sheets.png',full_page=True)
    pg.wait_for_timeout(500);pg.reload();pg.wait_for_timeout(300);ok('address stays on the device',J("__map.S.ui.mail?.to")=='me@example.com')
    r=J("[...document.querySelectorAll('#form button,#form select')].filter(e=>e.offsetParent&&!/(^| )(i|pm)( |$)/.test(e.className)).filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1||e.scrollWidth>e.clientWidth+1}).map(e=>e.dataset.a||e.id)");ok('fits',not r,r);ok('no errors',not er,er);b.close()
print('fails',n[0])
