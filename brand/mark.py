import sys;sys.path.insert(0,'/tmp/logo')
from gen2 import wave
# breath matched to the middle 90% of 437 real intubated cases (Dec 29, 2026)
TR='<path d="M122 326L150 326Q165 326 169 311L184 247Q189 227 210 223L300 216Q324 214 329 238L337 288Q343 326 372 326L390 326" fill="none" stroke="TRACE" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>'
L='M78 128a24 24 0 0 1 30-23L256 142V420L96 380a24 24 0 0 1-18-23Z';Rr='M434 128a24 24 0 0 0-30-23L256 142V420L416 380a24 24 0 0 0 18-23Z'
def mark(l,r,t,op=''): return f'<path d="{L}" fill="{l}"/><path d="{Rr}" fill="{r}"{op}/>'+TR.replace('TRACE',t)
