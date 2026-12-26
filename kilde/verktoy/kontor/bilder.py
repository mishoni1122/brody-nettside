import sys,glob,os,json,numpy as np
from PIL import Image
D,U=sys.argv[1:3]; R=os.path.dirname(os.path.abspath(__file__)); os.makedirs(U,exist_ok=True); m={}
def enc(a,name,q):
    a=np.maximum(a,0)[::-1]; r=float(np.percentile(a,99.9)); r=max(r,.5); Image.fromarray((np.sqrt(np.clip(a/r,0,1))*255+.5).astype(np.uint8)).save(f"{U}/{name}.webp",quality=q,method=6); return round(r,4)
def glatt(f):
    """Siste rest av støv: snitt av naboer som er nesten like lyse, og bare av punkter som er i bruk."""
    a=np.load(f); m=(np.load(f.replace("/R-","/L-")).sum(2)>0).astype(np.float32); K=5
    for _ in range(2):
        l=np.log(a.mean(2)+.02); s=np.zeros_like(a); w=np.zeros_like(m)
        for y in range(-K,K+1):
            for x in range(-K,K+1):
                if x*x+y*y>K*K+1: continue
                g=np.roll(l,(y,x),(0,1)); v=np.roll(m,(y,x),(0,1))*np.exp(-((g-l)/.4)**2-(x*x+y*y)/24); s+=np.roll(a,(y,x),(0,1))*v[...,None]; w+=v
        a=np.where((m>0)[...,None],s/np.maximum(w,1e-6)[...,None],a).astype(np.float32)
    return a
lys={os.path.basename(f)[2:-4]:enc(glatt(f),"lys-"+os.path.basename(f)[2:-4],90) for f in glob.glob(D+"/R-*.npy")}
pano={}
for n in("hall","rom"):
    a=np.load(f"{D}/pano-{n}.npy"); a=np.minimum(a.reshape(256,2,512,2,3).mean((1,3)),14); r=14.; Image.fromarray((np.sqrt(a[::-1]/r)*255+.5).astype(np.uint8)).save(f"{U}/pano-{n}.webp",quality=88); pano[n]=r
mats=json.load(open(D+"/materialer.json")); out={}
def tex(src,s,q=82): 
    n=os.path.basename(src).rsplit(".",1)[0].replace("_1k",""); Image.open(src).convert("RGB").resize((s,s),Image.LANCZOS).save(f"{U}/{n}.webp",quality=q,method=6); return n
for k,v in mats.items():
    if k in("glass",): continue
    e=dict(c=[round(x,4) for x in v["color"]],r=round(v["rough"],3))
    if v["metal"]: e["m"]=1
    if v.get("glow"): e["g"]=v["glow"]
    if "bilde" in v:
        big=k in("gulv","marmor"); e["t"]=tex(v["bilde"],2048 if k=="gulv" else 1024 if big or k in("valnott","parkett","mid_century_lounge_chair-mid_century_lounge_chair") else 512,96 if k in("puss","marmor") or "vase" in k else 82)
    if "normal" in v and ("lounge" in k): e["n"]=tex(v["normal"],512)
    out[k]=e
json.dump(dict(lys=lys,pano=pano,mat=out),open(U+"/kontor.json","w"),separators=(",",":"))
