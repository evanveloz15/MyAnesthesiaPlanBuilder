import sys;sys.path.insert(0,'/tmp/logo')
from gen2 import wave
TR=wave('TRACE',122,390,326,214,34,12)
L='M78 128a24 24 0 0 1 30-23L256 142V420L96 380a24 24 0 0 1-18-23Z';Rr='M434 128a24 24 0 0 0-30-23L256 142V420L416 380a24 24 0 0 0 18-23Z'
def mark(l,r,t,op=''): return f'<path d="{L}" fill="{l}"/><path d="{Rr}" fill="{r}"{op}/>'+TR.replace('TRACE',t)
