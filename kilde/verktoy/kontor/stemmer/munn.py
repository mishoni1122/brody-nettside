"""Gjør råstemmene klare for siden: klipper stillhet, jevner styrken, lager mp3 og regner ut munnbevegelsene fra teksten og lyden.
bruk: munn.py <lyder.json> <raa-mappe> <ut-mappe>  ->  <ut>/<navn>.mp3 og <ut>/munn.json"""
import json,sys,re,wave,subprocess,os
import numpy as np
from num2words import num2words
L,R,U=sys.argv[1:]; os.makedirs(U,exist_ok=True); FPS=25; SR=24000
M={**dict.fromkeys("pbm","B"),**dict.fromkeys("fvw","C"),**dict.fromkeys("td","E"),**dict.fromkeys("kgqx","F"),**dict.fromkeys("sczj","H"),**dict.fromkeys("nl","I"),"r":"J","h":"A",
   "a":"K","æ":"K","e":"L","i":"M","y":"M","o":"N","å":"N","ø":"N","u":"O"}  # A = lukket, B-O = v1-v14
def lyder(t):
    t=re.sub(r"\d[\d ]*\d|\d",lambda m:" "+num2words(int(m[0].replace(" ","")),lang="no")+" ",t.replace("901 47 078","ni null en førtisju null syttiåtte").replace("GDPR","ge de pe er")).lower()
    ut=[]
    for i,c in enumerate(t):
        if t[i:i+2] in("sj","kj") or t[i:i+3]=="skj": ut.append(("G",1.2)); continue
        if c in M:
            if i and t[i-1]==c: ut[-1]=(ut[-1][0],ut[-1][1]+.25); continue
            ut.append((M[c],1.5 if c in"aeiouyæøå" else (.4 if c=="h" else .95)))
        elif c in".,!?:": ut.append((c,0))
    return ut
def ett(navn,tekst):
    w=wave.open(f"{R}/{navn}.wav"); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    h=SR//100; e=np.sqrt(np.add.reduceat(x[:len(x)//h*h]**2,np.arange(0,len(x)//h*h,h))/h); th=max(np.percentile(e,95)*.06,.002); on=np.where(e>th)[0]
    a,b=max(0,on[0]-6),min(len(e),on[-1]+16); x=x[a*h:b*h]; e=e[a:b]
    x*=min(.95/abs(x).max(),.105/np.sqrt((x[np.repeat(e>th,h)[:len(x)]]**2).mean())); x=np.tanh(x*1.05)/1.02; n=len(x); f=np.ones(n); k=240; f[:k]=np.linspace(0,1,k); f[-1200:]=np.linspace(1,0,1200); x*=f
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-b:a","56k",f"{U}/{navn}.mp3"],input=x.astype(np.float32).tobytes(),check=True)
    tale=e>th; hull=[]; i=0
    while i<len(tale):
        if not tale[i]:
            j=i
            while j<len(tale) and not tale[j]: j+=1
            if j-i>=14 and i>5 and j<len(tale)-5: hull.append((i,j))
            else: tale[i:j]=(i>5 and j<len(tale)-5)
            i=j
        else: i+=1
    cum=np.concatenate([[0],np.cumsum(tale)]); tot=cum[-1]; ly=lyder(tekst); vekt=np.cumsum([0]+[v for _,v in ly]); W=vekt[-1]
    tegn=[(vekt[i]/W*tot,i) for i,(c,_) in enumerate(ly) if c in".,!?:" and i<len(ly)-1]; H=[cum[a] for a,_ in hull]
    # beste paring av skilletegn og pauser, i rekkefølge
    D=np.full((len(tegn)+1,len(H)+1),0.); V={}
    for p in range(len(tegn)+1):
        for q in range(len(H)+1):
            if p==q==0: continue
            c=[]
            if p: c.append((D[p-1,q]+(35 if ly[tegn[p-1][1]][0]=="," else 70),0))
            if q: c.append((D[p,q-1]+(hull[q-1][1]-hull[q-1][0])*.8,1))
            if p and q: c.append((D[p-1,q-1]+abs(tegn[p-1][0]-H[q-1])*.8,2))
            D[p,q],V[p,q]=min(c)
    p,q=len(tegn),len(H); fest=[(W,len(e))]; 
    while p or q:
        v=V[p,q]
        if v==2: p-=1;q-=1; fest.append((vekt[tegn[p][1]],hull[q]))
        elif v==0:p-=1
        else:q-=1
    fest=[(0,0)]+[(w,h) for w,h in fest[::-1]]; tid=np.zeros(len(ly)+1)
    for (w0,h0),(w1,h1) in zip(fest,fest[1:]):
        s=h0 if isinstance(h0,int) else h0[1]; t=h1 if isinstance(h1,int) else h1[0]
        led=np.where(tale[s:t])[0]+s; 
        for i in np.where((vekt>=w0-1e-6)&(vekt<=w1+1e-6))[0]: 
            fr=(vekt[i]-w0)/max(w1-w0,1e-6); tid[i]=led[min(len(led)-1,int(fr*len(led)))] if len(led) else s
    N=int(np.ceil(len(e)*FPS/100)); vis=["A"]*N; amp=np.array([e[int(i*100/FPS):int((i+1)*100/FPS)+1].max() for i in range(N)]); amp=np.clip(amp/np.percentile(amp,92),0,1)**.6
    for i,(c,v) in enumerate(ly):
        if v: 
            for k in range(int(round(tid[i]*FPS/100)),max(int(round(tid[i]*FPS/100))+1,int(round(tid[i+1]*FPS/100)))):
                if k<N: vis[k]=c
    set_=[0]+[round(float(tid[i+1])/100,2) for i,(c,_) in enumerate(ly) if c in".!?" and i<len(ly)-1]
    return {"d":round(n/SR,2),"v":"".join(vis),"a":"".join(str(int(z*9.99) if z<1 else 9) for z in amp),"s":set_}, len(tekst)/(tot/100), len(fest)-2, len(tegn)
ut={}; 
for navn,vert,tekst in json.load(open(L)):
    if not os.path.exists(f"{R}/{navn}.ok"): print("mangler",navn); continue
    ut[navn],rate,par,tg=ett(navn,tekst); 
    ns=len(re.split(r"(?<=[.!?])\s+",tekst))
    if len(ut[navn]["s"])!=ns or not 10<rate<24: print("SJEKK",navn,ut[navn]["s"],ns,round(rate,1))
json.dump(ut,open(f"{U}/munn.json","w"),separators=(",",":")); print(len(ut),"klare",round(sum(x["d"] for x in ut.values())),"s",os.path.getsize(f"{U}/munn.json")//1024,"kB",sum(os.path.getsize(f"{U}/{f}") for f in os.listdir(U))//1024,"kB totalt")
