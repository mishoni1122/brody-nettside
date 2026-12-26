import json,sys,os,urllib.request as u
from concurrent.futures import ThreadPoolExecutor as P
def get(url): return u.urlopen(u.Request(url,headers={"User-Agent":"curl/8"}),timeout=60).read()
def model(m):
    try:
        g=json.loads(get(f"https://api.polyhaven.com/files/{m}"))["gltf"]["1k"]["gltf"]
        d=f"m/{m}"; os.makedirs(d,exist_ok=True)
        open(f"{d}/{m}.gltf","wb").write(get(g["url"]))
        for p,i in g["include"].items():
            os.makedirs(os.path.dirname(f"{d}/{p}") or ".",exist_ok=True); open(f"{d}/{p}","wb").write(get(i["url"]))
        j=json.load(open(f"{d}/{m}.gltf")); tri=sum(j["accessors"][p["indices"]]["count"]//3 for me in j["meshes"] for p in me["primitives"])
        lo=[min(a["min"][k] for a in j["accessors"] if "min" in a and len(a["min"])==3 and a["type"]=="VEC3") for k in range(3)]; hi=[max(a["max"][k] for a in j["accessors"] if "max" in a and len(a["max"])==3 and a["type"]=="VEC3") for k in range(3)]
        return f"{m}: {tri} tri, {[round(b-a,2) for a,b in zip(lo,hi)]}, {len(j['meshes'])} mesh"
    except Exception as e: return f"{m} FEIL {e}"
def tex(t):
    try:
        f=json.loads(get(f"https://api.polyhaven.com/files/{t}")); os.makedirs(f"t/{t}",exist_ok=True)
        for k,n in (("Diffuse","diff"),("Rough","rough"),("nor_gl","nor")):
            if k in f: open(f"t/{t}/{n}.jpg","wb").write(get(f[k]["2k" if k=="Diffuse" else "1k"]["jpg"]["url"]))
        return t+" ok "+str(list(f)[:12])
    except Exception as e: return f"{t} FEIL {e}"
a=sys.argv[2:]
with P(8) as p:
    for r in p.map(model if sys.argv[1]=="m" else tex,a): print(r)
