# Options and notes sit behind one-line rows. A person taps the row first; this does the same for older tests.
from playwright.sync_api import Page
J="""s=>{try{if(/data-a=(medlist|calc|crisis|refview|casedoses)\\]/.test(s)&&!document.querySelector(s.split('>>')[0])&&document.querySelector('[data-a=toolbox]'))document.querySelector('[data-a=toolbox]').click();const m=/chip:([\\w-]+):([\\w-]+)/.exec(s);if(m&&!document.querySelector(s.split('>>')[0].replace(':visible',''))){for(const k of[m[1],'fallergy','fflags']){const b=document.querySelector(`[data-a="morechips:${k}"][aria-expanded="false"]`);if(b)b.click()}}if(/>>|:visible|:has|text=/.test(s))s=s.split('>>')[0].replace(':visible','');for(const e of document.querySelectorAll(s)){let d=e.closest('details:not([open])'),n=0;while(d&&n++<6){if(!d.matches('.dx,.dxm,.nt,.sec,.dayc,.fx')||d.querySelector(':scope>summary')?.contains(e))break;(d.matches('.sec,.dayc')?d.querySelector(':scope>summary').click():d.open=true);d=d.parentElement.closest('details:not([open])')}}}catch(x){}}"""
for m in('click','tap','fill','check','select_option','press','type','focus'):
    f=getattr(Page,m)
    def w(self,s,*a,_f=f,**k):
        try:self.evaluate(J,s)
        except Exception:pass
        return _f(self,s,*a,**k)
    setattr(Page,m,w)
