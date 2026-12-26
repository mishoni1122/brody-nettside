# Ferdigblandede farger til materialene (1024/2048 px), av Poly Haven (CC0) og egne steinmønstre.
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
import sys; R=sys.argv[1]
def lin(a): return np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
def srgb(a): a=np.clip(a,0,1); return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
def hexl(h): return lin(np.array([int(h[i:i+2],16) for i in (1,3,5)])/255.)
def load(n,s=1024): return lin(np.asarray(Image.open(f"{R}/t/{n}/diff.jpg").convert("RGB").resize((s,s),Image.LANCZOS)).astype(np.float32)/255)
def save(a,n): Image.fromarray((srgb(a)*255+.5).astype(np.uint8)).save(f"{R}/tex/{n}.jpg",quality=92)
# gjør middelfargen lik `to`, og skru kontrasten i mønsteret
def tint(n,to,k=1.0,mono=0.0,rot=False):
    a=load(n); m=a.mean((0,1)); r=a/m
    g=r.mean(2,keepdims=True); r=r*(1-mono)+g*mono
    a=hexl(to)*np.power(np.clip(r,1e-3,None),k)
    save(np.rot90(a) if rot else a, OUT)
for OUT,n,to,k,mono,rot in [("valnott","natural_walnut_veneer","#664b39",.55,.75,True),("valnott2","european_walnut_veneer_04","#624838",1.7,.3,True),
  ("eik","oak_veneer_01","#b08e69",1.0,.2,False),("ull","poly_wool_herringbone","#8f949c",1.2,1,False),("ullblaa","poly_wool_herringbone","#2b4a94",1.2,1,False),
  ("ulllys","poly_wool_herringbone","#c9c3b8",1.1,1,False),("puss","beige_wall_001","#e2dcd2",1.6,1,False),("teppe","rough_linen","#6b7280",1.6,1,False),
  ("parkett","laminate_floor_02","#9c7d5e",1.15,.2,False)]: tint(n,to,k,mono,rot)
rng=np.random.default_rng(4)
def noise(s,f,seed):  # sømløs støy via FFT
    r=np.random.default_rng(seed).normal(size=(s,s)); F=np.fft.rfft2(r)
    fy=np.fft.fftfreq(s)[:,None]*s; fx=np.fft.rfftfreq(s)[None]*s; q=np.hypot(fx,fy)
    w=np.where(q>0,1/np.maximum(q,1)**f,0)*np.exp(-(q/200)**2); a=np.fft.irfft2(F*w,(s,s)); return a/a.std()
S=2048
# Marmor: skjeve, tynne årer som følger en forskjøvet støy
a=noise(S,2.0,1); b=noise(S,1.7,2); c=noise(S,2.1,5)
v=np.exp(-np.abs(a+.25*b)/.05)*np.clip(.75+.45*c,0,1); v2=np.exp(-np.abs(c-.35*b)/.02)*.35*np.clip(.4+.4*a,0,1)
cloud=np.clip(.5+.22*b,0,1)[...,None]
m=hexl("#f0eeea")*(1-.16*cloud)
m=m*(1-np.clip(v*1.0+v2*1.6+.0,0,.9)[...,None])+hexl("#6c6a69")*np.clip(v*1.0+v2*1.6+.0,0,.9)[...,None]*.9
m+= (hexl("#b08f63")-m)*(np.exp(-np.abs(a+.25*b+.05)/.012)*np.clip(c-.4,0,1)*.4)[...,None]
save(m,"marmor")
# Terrazzo: 2,4 m rute med fire plater
im=Image.new("RGB",(S*2,S*2),"#d3cdc4"); d=ImageDraw.Draw(im)
cols=["#e9e5de"]*8+["#b9b1a6"]*6+["#9a9289"]*3+["#f4f1ec"]*6+["#7c756e"]*2+["#c4a98a"]*2+["#5f7fbf"]
for i in range(15000):
    x,y=rng.uniform(0,S*2,2); r=rng.gamma(2.2,4.2)+2; n=rng.integers(5,8); t=np.sort(rng.uniform(0,2*np.pi,n)); rr=r*rng.uniform(.7,1.15,n); q=rng.uniform(.6,1)
    p=[(x+rr[k]*np.cos(t[k]),y+rr[k]*q*np.sin(t[k])) for k in range(n)]; col=cols[rng.integers(len(cols))]
    for ox in (-S*2,0,S*2):
        for oy in (-S*2,0,S*2):
            if -60<x+ox<S*2+60 and -60<y+oy<S*2+60: d.polygon([(u+ox,w+oy) for u,w in p],fill=col)
im=im.resize((S,S),Image.LANCZOS); t=lin(np.asarray(im).astype(np.float32)/255)*(1+.03*noise(S,1.8,9))[...,None]
for k in (0,S//2):
    t[max(0,k-1):k+2]*=.62; t[:,max(0,k-1):k+2]*=.62
save(t,"terrazzo")
