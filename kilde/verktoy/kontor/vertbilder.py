"""bruk: vertbilder.py <rocketbox-mappe> <utmappe>"""
import sys,glob,os
from PIL import Image
R,U=sys.argv[1:]
for k,f in(("sara","Business_Female_01"),("ingrid","Business_Female_02"),("jonas","Business_Male_06")):
    for t in glob.glob(f"{R}/Assets/Avatars/Professions/{f}/Textures/*.tga"):
        n=os.path.basename(t)[:-4].split("_",1)[1]
        if n.endswith("specular"): continue
        i=Image.open(t); print(k,n,i.size,i.mode); a=i.mode=="RGBA" and "opacity" in n; i=i.convert("RGBA" if a else "RGB")
        st=1024 if n in("head_color","body_color") else 512
        if n=="opacity_color": st=1024
        i.resize((st,st),Image.LANCZOS).save(f"{U}/{k}-{n.replace('_color','').replace('_','-')}.webp",quality=88 if "normal" not in n else 90,alpha_quality=55,method=5)
