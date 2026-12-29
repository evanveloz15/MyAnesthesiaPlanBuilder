# Tests start as a user who has already accepted the terms. test/v6.py checks the agreement itself.
from playwright.sync_api import Browser, BrowserContext
_c=Browser.new_context
def new_context(self,**k):
    x=_c(self,**k);x.add_init_script("try{localStorage.setItem('map-terms','2026-12-28')}catch(e){}");return x
Browser.new_context=new_context
def new_page(self,**k): return new_context(self,**k).new_page()
Browser.new_page=new_page
