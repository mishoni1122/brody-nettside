"""Lager stemmene til vertene. bruk: lag.py <lyder.json> <raa-mappe>. Hopper over det som er riktig fra før."""
import asyncio,json,os,sys,re,difflib,hashlib,array
L,U=sys.argv[1:]; ONE=os.environ.get("LIVE_ONE",os.path.join(os.path.dirname(os.path.abspath(__file__)),"live_one.py")); M="gemini-2.5-flash-native-audio-latest"
STEMME={"sara":"Aoede","jonas":"Charon","ingrid":"Sulafat"}
STIL="You are a friendly host in a modern Norwegian office. Speak standard Eastern Norwegian bokmål (Oslo area), never Swedish or Danish pronunciation. Warm, relaxed and conversational, like talking to one person standing next to you, at a natural pace. Dry studio sound."
def tale(t):
    t=t.replace("901 47 078","ni null en, førtisju, null syttiåtte"); t=re.sub(r"(\d) (?=\d{3}\b)",r"\1",t); return t
rens=lambda t:re.sub(r"[^a-zæøå0-9 ]"," ",re.sub(r"(\d)[ .,](?=\d{3}\b)",r"\1",t.lower())).split()
sem=asyncio.Semaphore(int(os.environ.get("SAMTIDIG","3"))); feil=[]
async def en(navn,vert,tekst):
    f=f"{U}/{navn}.wav"; merke=f"{U}/{navn}.ok"; h=hashlib.md5((STEMME[vert]+tekst).encode()).hexdigest()
    if os.path.exists(merke) and open(merke).read()==h: return
    async with sem:
        for _ in range(3):
            p=await asyncio.create_subprocess_exec(sys.executable,ONE,M,STEMME[vert],STIL,tale(tekst),f,stdout=-1,stderr=-1); o,e=await p.communicate()
            if p.returncode: siste=e[-160:]; await asyncio.sleep(4); continue
            fikk=open(f[:-4]+".txt").read(); lik=difflib.SequenceMatcher(None,rens(tale(tekst)),rens(fikk)).ratio(); sek=(os.path.getsize(f)-44)/48000; rate=len(tekst)/sek
            hale=array.array('h',open(f,'rb').read()[-4800:]); stille=max(map(abs,hale))<900 # klipp som slutter midt i et ord, er kuttet
            if lik>.9 and 8<rate<22 and stille: open(merke,"w").write(h); return
            siste=f"{lik:.2f} {rate:.1f} {fikk[:200]}"
        feil.append((navn,siste))
async def alt(): await asyncio.gather(*(en(*x) for x in json.load(open(L))))
asyncio.run(alt()); print("ferdig, feil:",len(feil)); [print(*x) for x in feil]
