# 6.17: Doses for this case. Recomputes every adult amount here, separately from the site's own arithmetic
import sys,os,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import _open,_agree
from playwright.sync_api import sync_playwright
PEDON='const PEDON = true' in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../src/app.js'),encoding='utf8').read()
bad=[0]
def ok(l,c,x=''):
    bad[0]+=not c;print(('PASS ' if c else 'FAIL ')+l,'' if c else str(x)[:900])
U='http://127.0.0.1:8123/dist/site/index.html'
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in(320,390,1280):
        pg=b.new_page(viewport={'width':W,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)));J=pg.evaluate;pg.goto(U+'#new');pg.wait_for_timeout(300)
        def case(f,v={},wb='u',step='plan'):
            J("""a=>{const S=__map.S,c=S.days[S.cur].cases[0];S.ui.begun=1;S.ui.home=0;S.ui.step=a.step;c.wb=a.wb;c.v=a.v;c.f={proc:'Laparoscopic cholecystectomy',start:'07:30',...a.f};dispatchEvent(new Event('pagehide'))}""",{'f':f,'v':v,'wb':wb,'step':step});pg.reload();pg.wait_for_timeout(300);pg.click('[data-a=casedoses] >> nth=0');pg.wait_for_timeout(120)
            return {x.split('\n')[0]:x for x in pg.locator('.cd').all_inner_texts()}
        def val(n,g=None):
            s=pg.locator('#dbody .cs').filter(has=pg.locator('h3',has_text=g)) if g else pg.locator('#dbody');return s.locator('.cd').filter(has=pg.locator('b',has_text=re.compile('^'+re.escape(n)+'$'))).locator('output').inner_text()
        r=case({'age':'45','sex':'M','wt':'70','ht':'175'});want={('Propofol','Induction'):'110–180 mg',('Etomidate',None):'14–22 mg',('Ketamine','Induction'):'70–140 mg',('Fentanyl',None):'70–210 mcg',('Lidocaine','Induction'):'70–110 mg',('Rocuronium','Paralysis'):'40 mg',('Rocuronium, RSI',None):'70–85 mg',('Rocuronium, redose',None):'5–15 mg',('Succinylcholine',None):'70–110 mg',('Vecuronium',None):'7 mg',('Ketamine, analgesic',None):'5–20 mg',('Ketorolac',None):'30 mg',('Propofol, TIVA',None):'42–84 mL/h',('Propofol, sedation',None):'11–32 mL/h',('Remifentanil, general anesthesia',None):'210–840 mcg/h',('Dexmedetomidine',None):'3.5–12 mL/h',('Ketamine','Maintenance'):'7–21 mg/h',('Sugammadex, 2 or more twitches',None):'140 mg',('Sugammadex, immediate',None):'1,120 mg',('Neostigmine',None):'2–5 mg'}
        for (n,g),v in want.items():
            g2=val(n,g);ok(f'{W} 70 kg {n} {g or ""}',g2==v,(g2,v))
        pg.locator('[data-cd]').first.fill('50');ok('remifentanil rate at 50 mcg/mL',val('Remifentanil, general anesthesia')=='4.2–17 mL/h',val('Remifentanil, general anesthesia'))
        ok('window fits',J("(()=>{const e=document.querySelector('#dbody');return e.scrollWidth<=e.clientWidth+1})()"));pg.screenshot(path=f'/tmp/s20-{W}-a.png')
        over=J("()=>{const o=[];for(const r of document.querySelectorAll('.cd')){const [a,b]=[...r.children].map(e=>e.getBoundingClientRect());if(a.right>b.left+1&&a.bottom>b.top+1&&b.bottom>a.top+1)o.push(r.innerText)}return o}");ok('name and amount never overlap',not over,over)
        pg.locator('.cs h3',has_text='Maintenance').scroll_into_view_if_needed();pg.screenshot(path=f'/tmp/s20-{W}-b.png')
        # obese: ideal 61.9? 165 cm F = 57.0 kg ideal; 120 kg, BMI 44; adjusted 82.2
        r=case({'age':'45','sex':'F','wt':'120','ht':'165','asa':'III'});ok('obese: roc ideal, sux and sugammadex actual',(val('Rocuronium','Paralysis'),val('Succinylcholine'),val('Sugammadex, deep block'))==('35 mg','120–180 mg','480 mg'),r);ok('ASA III: lower propofol, adjusted weight',val('Propofol','Induction')=='80–120 mg' and 'ASA III' in r['Propofol'] or 'ASA III' in pg.inner_text('#dbody'),r);ok('remifentanil ideal',val('Remifentanil, general anesthesia')=='171–683 mcg/h',val('Remifentanil, general anesthesia'));ok('neostigmine capped',val('Neostigmine').endswith('5 mg') and '8' not in val('Neostigmine'),val('Neostigmine'))
        r=case({'age':'78','sex':'F','wt':'48','ht':'160'});ok('78 y, 48 kg',val('Propofol','Induction')=='50–70 mg' and val('Ketorolac')=='15 mg' and '65 or older, under 50 kg' in r['Ketorolac'],r)
        r=case({'age':'50','sex':'M','wt':'80','ht':'180'},{'endo':{'t':'','c':{'ckd':{'l':'CKD','d':'','k':[]}}}});ok('CKD lowers ketorolac',val('Ketorolac')=='15 mg')
        case({'wt':'80'});ok('no age: no amounts',pg.locator('.cd').count()==0 and 'Enter an age' in pg.inner_text('#dbody'));pg.click('[data-a=cdgo]');pg.wait_for_timeout(150);ok('goes to the Case step',pg.locator('#cf-age').is_visible())
        case({'age':'40'});ok('no weight: no amounts',pg.locator('.cd').count()==0 and 'a weight' in pg.inner_text('#dbody'))
        for a,w in(('5','18'),('16','63'),('17','90'),('8 mo','8')):
            case({'age':a,'wt':w,'sex':'F'});t=pg.inner_text('#dbody')
            if PEDON:ok(f'{a}: pediatric rows',(pg.locator('.cd').count()>0)==('mo' not in a),t[:300])
            else:ok(f'{a}: pediatric amounts stay off',pg.locator('.cd').count()==0 and 'waiting for review' in t and ('Atropine' in t)==('mo' not in a) and 'FDA label, rev' not in t,t[:600])
        if PEDON:
            case({'age':'5','wt':'18','sex':'F'});g={n:val(n,x) for n,x in(('Propofol','Induction'),('Fentanyl',None),('Ondansetron',None),('Dexamethasone',None),('Acetaminophen IV',None),('Ketorolac IV, one dose',None),('Propofol, first 30 min',None))};ok('5 y 18 kg',g=={'Propofol':'45–63 mg','Fentanyl':'36–54 mcg','Ondansetron':'1.8 mg','Dexamethasone':'2.7 mg','Acetaminophen IV':'270 mg','Ketorolac IV, one dose':'9 mg','Propofol, first 30 min':'22–32 mL/h'},g);pg.screenshot(path=f'/tmp/s20-{W}-ped.png')
            case({'age':'15','wt':'80','sex':'M'});g=[val(n) for n in('Ondansetron','Dexamethasone','Ketorolac IV, one dose','Acetaminophen IV')];ok('15 y 80 kg caps',g==['4 mg','4 mg','15 mg','1,000 mg'],g)
        pg.keyboard.press('Escape');J("document.querySelector('[data-a=calc]').click()");pg.wait_for_timeout(100);ok('calculators link to it',pg.locator('#dbody [data-a=casedoses]').count()==1);ok('page fits',J("document.documentElement.scrollWidth<=innerWidth"));ok('no errors',not er,er);pg.close()
    b.close()
print('fails',bad[0])
