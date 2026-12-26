"""Hører gjennom de ferdige klippene med en egen lyttemodell, og sammenligner med teksten. bruk: hor.py <lyder.json> <mp3-mappe>"""
import sys,os,json,base64,re,difflib,urllib.request,concurrent.futures as cf
from num2words import num2words
L=json.load(open(sys.argv[1])); D=sys.argv[2]
def rens(t):
    t=t.lower().replace("901 47 078","nitti en førtisju null syttiåtte").replace("claude","klod"); t=re.sub(r"\d[\d ]*\d|\d",lambda m:" "+num2words(int(m[0].replace(" ","")),lang="no")+" ",t); return re.sub(r"[^a-zæøå]","",t)
def bolk(b):
    parts=[]
    for i,(n,_,_) in enumerate(b): parts+=[{"text":f"KLIPP {i}:"},{"inlineData":{"mimeType":"audio/mp3","data":base64.b64encode(open(f"{D}/{n}.mp3","rb").read()).decode()}}]
    parts.append({"text":"Skriv av hvert klipp nøyaktig slik det blir sagt på norsk bokmål, ord for ord. Ikke rett på noe. Svar som JSON-liste med strenger, én per klipp, i rekkefølge."})
    r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent",json.dumps({"contents":[{"parts":parts}],"generationConfig":{"temperature":0,"responseMimeType":"application/json"}}).encode(),{"Content-Type":"application/json","x-goog-api-key":os.environ["GEMINI_API_KEY"]})
    for _ in range(3):
        try: return json.loads(json.load(urllib.request.urlopen(r,timeout=100))["candidates"][0]["content"]["parts"][-1]["text"])
        except Exception as e: f=e; import time; time.sleep(12)
    return [str(f)]*len(b)
B=[L[i:i+7] for i in range(0,len(L),7)]
with cf.ThreadPoolExecutor(4) as x:
    for b,s in zip(B,x.map(bolk,B)):
        for (n,_,t),h in zip(b,s):
            lik=difflib.SequenceMatcher(None,rens(t),rens(str(h)),autojunk=False).ratio()
            if lik<.93: print(f"{lik:.2f} {n}\n   {t}\n   {h}")
print("ferdig")
