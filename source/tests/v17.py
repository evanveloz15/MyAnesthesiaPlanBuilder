# 6.14: dose sources page, protective wording, ages 12 to 17, old standard references refreshed
import sys,os,subprocess;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import _open,_agree
from playwright.sync_api import sync_playwright
n=[0]
def ok(l,c,x=''):
    if not c:n[0]+=1
    print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:700])
TEEN='const TEENON = true' in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../src/app.js'),encoding='utf8').read() # teen amounts are switched off in 6.16 until reviewed
U='http://127.0.0.1:8123/dist/site/index.html'
SET="""a=>{const S=__map.S,d=S.days[S.cur],c=d.cases[0];S.ui.begun=1;c.wb='u';c.f={proc:'Left wrist ligament repair',sex:'M',start:'07:30',...a.f};const k=(l,q)=>({l,d:'',k:q||[]});c.v={i:{t:'',c:Object.fromEntries(Object.entries(a.i).map(([x,q])=>[x,k(x,q)]))},e:{t:'',c:{dexmedetomidine:k('Dexmedetomidine',[.25]),...(a.e||{})}},a:{t:'',c:{ett:k('ETT')}},m:{t:'',c:{'twitch-monitor':k('Twitch monitor')}}};S.ui.step=a.s||'plan';S.ui.open='i';S.ui.home=0;dispatchEvent(new Event('pagehide'))}"""
I={'propofol':[2.5],'fentanyl':[2],'rocuronium':[.6],'succinylcholine':[1.5],'ketamine':[1],'esmolol':[.5]}
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in(320,390,1280):
        pg=b.new_page(viewport={'width':W,'height':844},accept_downloads=True);er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate
        pg.goto(U+'#new');pg.wait_for_timeout(300)
        def case(f,s='plan',i=I,e=None):
            J(SET,{'f':f,'i':i,'s':s,'e':e or {}});pg.reload();pg.wait_for_timeout(350);return J("JSON.stringify(__map.model().cases[0].secs)")
        if TEEN:
            t=case({'age':'16','wt':'63','ht':'175'})
            ok('16 y, 63 kg: amounts',all(x in t for x in('160 mg (2.5 mg/kg)','100 mcg (2 mcg/kg, capped at 100 mcg)','40 mg (0.6 mg/kg)','60 mg (1 mg/kg)','16 mcg (0.25 mcg/kg)')),t[-1800:])
            ok('sux above label dose and esmolol stay mg/kg','1.5 mg/kg' in t and '90 mg (1.5' not in t and '100 mg (1.5' not in t and 'mg (0.5 mg/kg)' not in t,t[-1500:])
            x=pg.inner_text('#form');ok('cautions and source line','Age 12 to 17' in x and 'hyperkalemic' in x and 'Dose sources' in x and 'Not orders' in x,x[:900]);ok('fits',J("document.documentElement.scrollWidth<=innerWidth"));pg.screenshot(path=f'/tmp/s17-{W}-plan.png',full_page=True)
            t=case({'age':'13','wt':'50','ht':'160'});ok('13 y: ketamine mg/kg only','50 mg (1 mg/kg)' not in t and '1 mg/kg' in t)
            for f in({'age':'11','wt':'50'},{'age':'14','wt':'38'},{'age':'8','wt':'25'}):
                t=case(f);ok(f'{f}: no amounts',' mg (' not in t and ' mcg (' not in t,t[-900:])
        t=case({'age':'40','wt':'63','ht':'175'});ok('adult unchanged','130 mcg (2 mcg/kg)' in t and '90 mg (1.5' in t or '100 mg (1.5' in t,t[-1500:]);ok('no teen note for an adult','Age 12 to 17' not in pg.inner_text('#form') and 'Dose sources' in pg.inner_text('#form'))
        t=case({'age':'16','wt':'63'},'sheets',e={'dexamethasone':{'l':'Dexamethasone','d':'','k':['10 mg']},'ondansetron':{'l':'Ondansetron','d':'','k':['4 mg']}});c=pg.inner_text('.chk');ok('adult antiemetic doses flagged under 18','Dexamethasone above' in c and 'Adult antiemetic' not in c if TEEN else 'Adult antiemetic' in c,c)
        # printed page
        ops=J("()=>__map.build(true).pages.map(p=>p.ops.filter(o=>o.k==='t').map(o=>o.s).join('|'))");ok('printed reference is dated and disclaimed',any('checked December 30, 2026' in o and 'Attending and pharmacist review pending' in o and 'not an order' in o for o in ops),ops[-1][:300])
        J("document.querySelector('[data-a=\"fmt:case\"]').click()");ops=J("()=>__map.build(true).pages.map(p=>p.ops.filter(o=>o.k==='t').map(o=>o.s).join('|'))");ok('case plan reference dated',any('checked December 30, 2026' in o for o in ops))
        # window
        pg.goto(U+'#doses');pg.reload();pg.wait_for_timeout(400);t=pg.inner_text('#dbody');ok('page has the limits',all(x in t for x in('Not medical advice','Last checked','December 30, 2026','pharmacist','DailyMed','without warranty','Reference pending','not updated continuously')),t[:800]);ok('window fits',J("(()=>{const e=document.querySelector('#dbody');return e.scrollWidth<=e.clientWidth+1})()"));pg.screenshot(path=f'/tmp/s17-{W}-doses.png')
        pg.fill('#dsq','rocuronium');pg.wait_for_timeout(100);t=pg.inner_text('#dbody');ok('search opens the group','FDA label, rev.' in t and ('off label' in t or not TEEN));pg.locator('#dsq').scroll_into_view_if_needed();pg.screenshot(path=f'/tmp/s17-{W}-find.png')
        pg.click('[data-a=doserr]');ok('error report opens',pg.locator('#fbt').count()==1);pg.click('#dclose')
        for a in('calc','crisis'):
            J(f"document.querySelector('[data-a=toolbox]')?.click();document.querySelector('[data-a={a}]').click()");pg.wait_for_timeout(100);ok(a+' links to sources',pg.locator('#dbody [data-a=doses]').count()>=1);pg.click('#dclose')
        ok('no errors',not er,er)
        if W==390:
            # edited reference never claims the check; an old untouched one is refreshed
            J("""()=>{const t=JSON.parse(JSON.stringify(__map.tpl()));t.id='tx';t.name='Mine';t.ref[0][1][0]='Propofol 9 mg/kg';__map.S.tpls.tx=t;__map.S.active='tx';dispatchEvent(new Event('pagehide'))}""");pg.reload();pg.wait_for_timeout(300);ok('edited reference says not checked','not checked' in J("__map.model().rn[0]") and '9 mg/kg' in J("JSON.stringify(__map.tpl().ref)"))
            old=subprocess.run(['node','-e',"global.window={};eval(require('child_process').execSync('git -C /home/claude/myanesthesiaplanbuilder show 0ea869b:source/src/data.js',{maxBuffer:1e8}).toString());console.log(JSON.stringify(window.SHARED_DEFAULT.ref))"],capture_output=True,text=True).stdout
            J("r=>{__map.S.tpls.tx.ref=JSON.parse(r).map(x=>[x[0],x[1].map(y=>y.slice(0,200))]);dispatchEvent(new Event('pagehide'))}",old);pg.reload();pg.wait_for_timeout(300);ok('old untouched reference refreshed',J("__map.model().rn[0]").startswith('Typical adult values, checked') and J("__map.S.active")=='tx')
    b.close()
print('fails',n[0])
