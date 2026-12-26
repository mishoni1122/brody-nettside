import sys
from kontor import *
import kontor as K
a=dict(x.split("=") for x in sys.argv[1:])
build(); doors(); glazing()
n=sum(len(o.data.loop_triangles) or (o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in bpy.data.objects if o.type=="MESH"); print("trekanter",n)
cams=dict(hall=((.6,1.75,12.4),(.6,2.35,0),46,1600,900),tall=((.35,1.8,12.4),(.3,1.9,0),62,780,1688))
def stand(id):
    p,t,w,d,_=ROOMS[id]; x=-.75 if id=="moterom" else -.12
    q=lambda l:(p[0]+l[0]*math.cos(t)+l[2]*math.sin(t),l[1],p[1]-l[0]*math.sin(t)+l[2]*math.cos(t))
    return (q((x,1.6,-.12)),q((x+w*.36,1.12,-d)),58,1600,900)
for c in a["cam"].split(","):
    camera(*(cams[c] if c in cams else stand(c))); render(f"{R}/look-{c}.jpg",int(a.get("s",32)),int(a.get("p",60)),exp=float(a.get("e",0)))
