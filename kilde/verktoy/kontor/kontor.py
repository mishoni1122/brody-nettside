# Brodys kontor i Blender. Alle mål er i meter og i nettsidens akser (x til høyre, y opp, z mot den
# besøkende); `V` gjør dem om til Blenders. Rommene ligger der kontor/plan.js sier.
import bpy, bmesh, math, os, random, sys
from mathutils import Matrix, Vector
R = os.path.dirname(os.path.abspath(__file__))
HIGH, ROOM, HEAD = 4.2, 2.95, 2.62
DW, DH = 1.2, 2.35
turn_of = lambda a, b: -math.atan2(b[1]-a[1], b[0]-a[0])
LEFT, RIGHT = ((-6.95, 3.25), (-4.4, 0)), ((4.9, 0), (8.25, 3.75))
LT, RT = turn_of(*LEFT), turn_of(*RIGHT)
along = lambda s, t: (s[0][0]+(s[1][0]-s[0][0])*t, s[0][1]+(s[1][1]-s[0][1])*t)
# rom: sted, vridning, bredde, dybde, åpning (fra, til) i rommets eget mål
ROOMS = dict(
  kunder=(along(LEFT,.5), LT, 3.3, 3.9, (-1.5,1.5)), regnskap=((-3.25,0), 0, 2.9, 3.9, (-.98,.86)),
  moterom=((3.2,0), 0, 3.1, 4.6, (-1.45,1.45)), salg=(along(RIGHT,.255), RT, 2.35, 3.9, (-1.05,1.05)),
  oppsett=(along(RIGHT,.735), RT, 2.4, 3.9, (-1.08,1.08)))
SCREEN = ((-.35,2.12,.2),(3.5,1.97))
BOARDS = dict(kunder=(1.92,1.08,-.35,1.72), regnskap=(1.6,.9,-.45,1.8), moterom=(2.24,1.26,-.1,1.72), salg=(1.76,.99,-.18,1.72), oppsett=(1.6,.9,-.28,1.78))

def V(x,y,z): return Vector((x,-z,y))
stack=[Matrix.Identity(4)]
class at:   # et lokalt mål: with at((x,y,z), turn): ...
    def __init__(s,p,t=0): s.m=Matrix.Translation(V(*p))@Matrix.Rotation(t,4,'Z')
    def __enter__(s): stack.append(stack[-1]@s.m)
    def __exit__(s,*a): stack.pop()
class rom(at):
    def __init__(s,id): p,t,*_=ROOMS[id]; super().__init__((p[0],0,p[1]),t)
rnd=random.Random(5)

# ------------------------------------------------------------------ materialer
MATS={}
def mat(name,tex=None,color=(1,1,1),rough=.5,metal=0,glow=None,scale=1.0,coat=0,bump=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; p=n["Principled BSDF"]
    if isinstance(color,str): color=[(lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(color[i:i+2],16)/255) for i in (1,3,5)]
    p.inputs["Base Color"].default_value=(*color,1); p.inputs["Roughness"].default_value=rough; p.inputs["Metallic"].default_value=metal
    if coat: p.inputs["Coat Weight"].default_value=coat; p.inputs["Coat Roughness"].default_value=.08
    if glow: p.inputs["Emission Color"].default_value=(*color,1); p.inputs["Emission Strength"].default_value=glow
    if tex:
        i=n.new("ShaderNodeTexImage"); i.image=bpy.data.images.load(f"{R}/tex/{tex}.jpg",check_existing=True); l.new(i.outputs[0],p.inputs["Base Color"])
    m["scale"]=scale; MATS[name]=m; return m
def materials():
    mat("puss","puss",scale=1.6,rough=.9); mat("tak",color="#34363c",rough=.92); mat("taklys",color="#efeae2",rough=.92)
    mat("gulv","terrazzo",scale=2.4,rough=.16); mat("parkett","parkett",scale=2.2,rough=.42); mat("valnott","valnott",scale=1.3,rough=.42); mat("valnott2","valnott2",scale=1.0,rough=.42)
    mat("eik","eik",scale=1.4,rough=.5); mat("marmor","marmor",scale=2.6,rough=.14); mat("ull","ull",scale=.5,rough=.95); mat("ullblaa","ullblaa",scale=.5,rough=.95); mat("ulllys","ulllys",scale=.5,rough=.95); mat("teppe","teppe",scale=.7,rough=.97)
    mat("logo",color="#2b2f38",rough=.25,metal=1); mat("svart",color="#15171b",rough=.42); mat("krom",color="#c9ccd1",rough=.22,metal=1); mat("messing",color="#c39a5b",rough=.28,metal=1)
    mat("blaa",color="#1f4fd8",rough=.34); mat("hvit",color="#f1efeb",rough=.45); mat("papir",color="#f6f5f2",rough=.9); mat("skinn",color="#2a2523",rough=.42); mat("cognac",color="#8a4f2c",rough=.45)
    mat("led",color=(1,.78,.52),glow=9); mat("lys",color=(1,.93,.84),glow=11); mat("ledblaa",color=(.35,.55,1),glow=5)
    mat("jord",color="#2a1f17",rough=1); mat("keramikk",color="#e6e1d8",rough=.55); mat("mork",color="#2d3036",rough=.6)
    mat("lysblaa",color="#7aa2ff",rough=.4); mat("skjerm",color=(.75,.85,1),glow=.9); MATS["skjerm"]["bilde"]="skjermbilde"

# ------------------------------------------------------------------ former
def put(bm,mt,kind,zone="",smooth=False,uv=True):
    me=bpy.data.meshes.new(mt); 
    m=MATS[mt]; k=m["scale"]
    bm.normal_update()
    if uv:
        L=bm.loops.layers.uv.verify()
        for f in bm.faces:
            n=f.normal; a=max(range(3),key=lambda i:abs(n[i]))
            for lo in f.loops:
                c=lo.vert.co; lo[L].uv=((c.y if a==0 else c.x)/k,(c.y if a==2 else c.z)/k)
    for f in bm.faces: f.smooth=smooth
    bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(mt,me); me.materials.append(m); o.matrix_world=stack[-1].copy(); o["kind"]=kind; o["zone"]=zone
    bpy.context.collection.objects.link(o); return o
def place(bm,p,turn=(0,0,0)):
    if isinstance(turn,(int,float)): turn=(0,turn,0)
    m=Matrix.Translation(V(*p))@Matrix.Rotation(turn[1],4,'Z')@Matrix.Rotation(turn[0],4,'X')@Matrix.Rotation(-turn[2],4,'Y'); bm.transform(m)
def split(bm,cut):
    # del lange flater i biter på høyst `cut` meter, så lyset har punkter å ligge i
    for ax in range(3):
        c=[v.co[ax] for v in bm.verts]; lo,hi=min(c),max(c); n=int((hi-lo)/cut)
        for i in range(1,n+1):
            q=[0]*3; q[ax]=1; o=[0]*3; o[ax]=lo+(hi-lo)*i/(n+1)
            bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=o,plane_no=q)
def box(w,h,d,p,mt,turn=0,bevel=.004,kind="V",zone="",cut=.35,seg=1,grain=None):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bm.transform(Matrix.Translation((0,0,h/2))@Matrix.Diagonal((w,d,h,1)))
    if bevel: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bevel,w*.45,h*.45,d*.45),segments=seg,affect='EDGES',profile=.5)
    if kind=="V": split(bm,cut)
    off=Vector((rnd.uniform(0,3),rnd.uniform(0,3),rnd.uniform(0,3))); bm.transform(Matrix.Translation(off))
    o=None
    # uv lages før flytting, så årene følger stykket
    me_m=Matrix.Translation(-off); 
    m=MATS[mt]; k=m["scale"]; bm.normal_update(); L=bm.loops.layers.uv.verify()
    along_x = grain=="x" or (grain is None and w>h and w>=d); along_y = grain=="z" or (grain is None and d>w and d>h)
    for f in bm.faces:
        n=f.normal; a=max(range(3),key=lambda i:abs(n[i]))
        for lo in f.loops:
            c=lo.vert.co; u,v=((c.y,c.z) if a==0 else (c.x,c.y) if a==2 else (c.x,c.z))
            if mt in("valnott","valnott2","eik") and ((along_x and a!=0) or (along_y and a==0)): u,v=v,u
            lo[L].uv=(u/k,v/k)
    bm.transform(me_m); place(bm,p,turn); return put(bm,mt,kind,zone,uv=False)
def cyl(r1,r2,h,p,mt,turn=0,sides=20,bevel=.003,kind="V",rings=1,zone=""):
    return lathe([(0,0),(r1-bevel,0),(r1,bevel)]+[(r1+(r2-r1)*i/rings,h*i/rings) for i in range(1,rings)]+[(r2,h-bevel),(r2-bevel,h),(0,h)],p,mt,turn,sides,kind,zone)
def lathe(prof,p,mt,turn=0,sides=28,kind="V",zone=""):
    bm=bmesh.new(); rows=[]
    for r,y in prof: rows.append([bm.verts.new((0,0,y))] if r<=1e-5 else [bm.verts.new((r*math.cos(2*math.pi*i/sides),r*math.sin(2*math.pi*i/sides),y)) for i in range(sides)])
    for a,b in zip(rows,rows[1:]):
        for i in range(sides):
            j=(i+1)%sides
            q=[a[i%len(a)],a[j%len(a)],b[j%len(b)],b[i%len(b)]]; u=[]; [u.append(x) for x in q if x not in u]
            if len(u)>2: bm.faces.new(u)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); place(bm,p,turn); o=put(bm,mt,kind,zone,smooth=True); o["auto"]=1; return o
def tube(pts,r,mt,sides=8,closed=False):
    pts=[V(*p) for p in pts]; bm=bmesh.new(); rows=[]; n=len(pts)
    for i,p in enumerate(pts):
        t=(pts[(i+1)%n if closed else min(i+1,n-1)]-pts[(i-1)%n if closed else max(i-1,0)]).normalized()
        a=t.cross(Vector((0,0,1)) if abs(t.z)<.9 else Vector((1,0,0))).normalized(); b=t.cross(a)
        rows.append([bm.verts.new(p+(a*math.cos(2*math.pi*k/sides)+b*math.sin(2*math.pi*k/sides))*r) for k in range(sides)])
    for i in range(n if closed else n-1):
        A,B=rows[i],rows[(i+1)%n]
        for k in range(sides): bm.faces.new((A[k],A[(k+1)%sides],B[(k+1)%sides],B[k]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return put(bm,mt,"V",smooth=True)
def cushion(w,h,d,p,mt,turn=0,puff=.22,n=6):
    # en pute: kuben er rundet som en superellipse og litt buet på toppen
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=2); bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=n*2-1,use_grid_fill=True)
    e=7
    for v in bm.verts:
        c=v.co; q=(abs(c.x)**e+abs(c.y)**e+abs(c.z)**e)**(1/e); s=c/q
        bul=1+puff*(1-s.x*s.x)*(1-s.y*s.y); v.co=(s.x*w/2,s.y*d/2,s.z*h/2*(bul if s.z>0 else 1+puff*.3*(1-s.x*s.x)*(1-s.y*s.y))+h/2)
    place(bm,p,turn); return put(bm,mt,"V",smooth=True)
def quad(w,d,p,mt,kind,zone,up=(0,1,0)):
    pass
def poly(points,y0,y1,mt,zone,kind="L",holes=()):  # et gulv eller tak: flate i planet, tykkelse
    bm=bmesh.new(); vs=[bm.verts.new(V(x,y0,z)) for x,z in points]; f=bm.faces.new(vs); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in r["geom"] if isinstance(v,bmesh.types.BMVert)],vec=V(0,y1-y0,0)); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    hid=y1 if mt in("tak","taklys") else y0
    if kind=="L" and zone!="pult": bmesh.ops.delete(bm,geom=[f for f in bm.faces if all(abs(v.co.z-hid)<1e-5 for v in f.verts)],context='FACES')
    return put(bm,mt,kind,zone)
def wall(x0,x1,high,opens,mt,zone,thick=.2):  # vegg i eget mål langs x, forside i z=0
    pts=[(x0,0)]
    for a,b,h in opens: pts+=[(a,0),(a,h),(b,h),(b,0)]
    pts+=[(x1,0),(x1,high),(x0,high)]
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new(V(x,y,0)) for x,y in pts]); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in r["geom"] if isinstance(v,bmesh.types.BMVert)],vec=V(0,0,-thick)); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.delete(bm,geom=[f for f in bm.faces if all(abs(v.co.y-thick)<1e-5 for v in f.verts)],context='FACES'); return put(bm,mt,"L",zone)

def model(name,p,turn=0,size=None,scale=1,only=None,keep=None):
    """Et møbel fra Poly Haven, med foten i p. `only` velger deler på navn."""
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f"{R}/m/{name}/{name}.gltf"); new=[o for o in bpy.data.objects if o not in before]
    ms=[o for o in new if o.type=="MESH" and (only is None or any(k in o.name for k in only))]; bpy.context.view_layer.update()
    pts=[o.matrix_world@v.co for o in ms for v in o.data.vertices]; lo=[min(q[k] for q in pts) for k in range(3)]; hi=[max(q[k] for q in pts) for k in range(3)]
    s=scale if size is None else size/(hi[2]-lo[2]); base=Matrix.Translation((-(lo[0]+hi[0])/2,-(lo[1]+hi[1])/2,-lo[2]))
    M=stack[-1]@Matrix.Translation(V(*p))@Matrix.Rotation(turn,4,'Z')@Matrix.Scale(s,4)@base
    for o in ms: w=o.matrix_world.copy(); o.parent=None; o.matrix_world=M@w; o["kind"]="V"; o["zone"]=""; o["model"]=name
    if "vase" in name:
        for o in ms: bpy.context.view_layer.objects.active=o; d=o.modifiers.new("d","DECIMATE"); d.ratio=.12; bpy.ops.object.modifier_apply({"object":o},modifier="d") if 0 else None
        dg=bpy.context.evaluated_depsgraph_get(); dg.update()
        for o in ms: me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data=me
    for o in new:
        if o not in ms: bpy.data.objects.remove(o)
    return ms
def lamp(kind,p,power,color=(1,.86,.7),size=(1,1),to=(0,-1,0),blend=.6,angle=70,spread=180):
    l=bpy.data.lights.new("l",kind); l.energy=power; l.color=color; o=bpy.data.objects.new("l",l); bpy.context.collection.objects.link(o)
    if kind=="AREA": l.shape="RECTANGLE"; l.size,l.size_y=size; l.spread=math.radians(spread)
    if kind=="SPOT": l.spot_size=math.radians(angle); l.spot_blend=blend; l.shadow_soft_size=.05
    if kind=="POINT": l.shadow_soft_size=size[0]
    d=(stack[-1].to_3x3()@V(*to)).normalized(); o.matrix_world=Matrix.Translation(stack[-1]@V(*p))@d.to_track_quat("-Z","Y").to_matrix().to_4x4(); return o

# ------------------------------------------------------------------ inventar
def office_chair(p,turn,cloth="ull",frame="svart"):
    with at(p,turn):
        cushion(.5,.09,.49,(0,.43,0),cloth,puff=.35); 
        # ryggen: en buet plate
        o=cushion(.47,.09,.58,(0,.86,-.27),cloth,turn=(math.pi/2+.12,0,0),puff=.3)
        box(.05,.4,.02,(0,.42,-.27),frame,turn=(.1,0,0)); box(.3,.03,.3,(0,.4,0),frame)
        for x in(-1,1):
            tube([(x*.2,.41,.02),(x*.29,.42,.02),(x*.3,.5,.02),(x*.3,.63,.02)],.012,frame); box(.055,.025,.26,(x*.3,.63,.0),frame,bevel=.01,seg=2)
        cyl(.028,.028,.3,(0,.1,0),"krom",sides=14)
        for k in range(5):
            with at((0,0,0),k/5*2*math.pi+.3): box(.045,.03,.3,(0,.075,.15),frame,bevel=.008); cyl(.028,.028,.045,(-.022,.028,.285),"svart",turn=(0,0,-math.pi/2),sides=12)
def shell_chair(p,turn,cloth="cognac"):
    with at(p,turn):
        cushion(.48,.07,.46,(0,.42,.02),cloth,puff=.3); cushion(.46,.07,.44,(0,.68,-.24),cloth,turn=(math.pi/2+.16,0,0),puff=.35)
        for x in(-1,1): tube([(x*.21,.46,.14),(x*.25,.62,.1),(x*.25,.66,-.05),(x*.22,.7,-.22)],.011,"svart")
        for x in(-1,1):
            for z in(-1,1): tube([(x*.17,.43,z*.15),(x*.23,0,z*.23)],.011,"svart")
def desk(p,turn,w,d,top="eik"):
    with at(p,turn):
        box(w,.03,d,(0,.71,0),top,bevel=.004,cut=.08,grain="x")
        for x in(-1,1):
            for z in(-1,1): box(.04,.71,.04,(x*(w/2-.05),0,z*(d/2-.06)),"svart",cut=.2)
            box(.03,.04,d-.16,(x*(w/2-.05),.67,0),"svart")
        box(w-.14,.04,.03,(0,.67,-d/2+.08),"svart")
def monitor(p,turn,mt="skjerm"):
    with at(p,turn):
        cyl(.11,.11,.01,(0,0,-.02),"svart",sides=28); box(.04,.2,.015,(0,.01,-.04),"svart"); box(.64,.37,.018,(0,.13,0),"svart",bevel=.004); bilde(.62,.348,(0,.141,.0098),mt)
        box(.36,.014,.12,(-.02,0,.26),"hvit",bevel=.004,cut=.06); cushion(.06,.03,.1,(.24,0,.27),"hvit",n=3)
def bilde(w,h,p,mt):
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new(V(p[0]+x*w/2,p[1]+y*h,p[2])) for x,y in((-1,0),(1,0),(1,1),(-1,1))]); L=bm.loops.layers.uv.verify()
    for lo,uv in zip(f.loops,((0,0),(1,0),(1,1),(0,1))): lo[L].uv=uv
    return put(bm,mt,"V",uv=False)
def cup(p,mt="keramikk"): lathe([(0,0),(.028,0),(.034,.01),(.038,.085),(.035,.085),(.031,.012),(0,.012)],p,mt,sides=22); 
def paper(p,t=0): box(.21,.002,.297,p,"papir",turn=t,bevel=0,cut=.12)
def books(p,turn,n,seed,h=.24):
    r=random.Random(seed); x=0
    with at(p,turn):
        for i in range(n):
            w=r.uniform(.022,.045); hh=h*r.uniform(.78,1); box(w-.002,hh,.17,(x+w/2,0,0),r.choice(["hvit","blaa","mork","keramikk","lysblaa","cognac","keramikk"]),bevel=.002,cut=.12); x+=w
    return x
def binders(p,turn,n,seed):
    r=random.Random(seed)
    with at(p,turn):
        for i in range(n):
            if r.random()<.1: continue
            m=r.choice(["blaa","blaa","mork","hvit","keramikk"]); box(.066,.31,.27,(i*.07+.035,0,0),m,bevel=.003,cut=.15); box(.04,.09,.002,(i*.07+.035,.17,.1355),"papir" if m!="hvit" else "blaa",bevel=0)
def shelf(p,turn,w,h,rows,kind,seed=1,d=.32):
    with at(p,turn):
        for x in(-1,1): box(.025,h,d,(x*(w/2-.0125),0,0),"valnott",cut=.1)
        box(w,h,.012,(0,0,-d/2),"valnott",cut=.12); step=(h-.03)/rows
        for r in range(rows+1): box(w-.05,.025,d-.01,(0,r*step,0),"valnott",cut=.1)
        for r in range(rows):
            y=r*step+.026; box(w-.08,.006,.012,(0,y+step-.034,d/2-.03),"led",bevel=0,kind="E"); lamp("AREA",(0,y+step-.04,d/2-.03),1.6*w,(1,.8,.58),(w-.1,.01),(0,-1,-.6))
            if kind=="perm": binders((-w/2+.04,y,.0),0,int((w-.1)/.07),seed*10+r)
            else:
                e=random.Random(seed*7+r); u=books((-w/2+.05,y,0),0,e.randint(4,9),seed*5+r,step*.72)
                if e.random()<.8: model(e.choice(["ceramic_vase_01","ceramic_vase_02","ceramic_vase_04"]),(w/2-.2,y,0),size=step*.62)
POTS=0
def big_plant(p,high,turn=0,pot="keramikk",which=0,r=.21,ph=.42):
    lathe([(0,0),(r*.72,0),(r*.78,.015),(r,ph-.02),(r,ph),(r-.02,ph),(r-.03,ph-.05),(0,ph-.05)],p,pot,sides=36); cyl(r-.03,r-.03,.02,(p[0],p[1]+ph-.06,p[2]),"jord",sides=24)
    names=[["_a_"],["_b_"],["_c_"],["_d_"]]
    return model("pachira_aquatica_01",(p[0],p[1]+ph-.05,p[2]),turn,size=high-ph,only=PACH[which])
PACH=None

def downlights(xs,z,y=HIGH,power=90):
    for x in xs: cyl(.05,.05,.05,(x,y-.05,z),"svart",sides=18); lamp("SPOT",(x,y-.06,z),power,(1,.83,.64),to=(0,-1,-.28),angle=58,blend=.75)

# ------------------------------------------------------------------ hallen
def hall():
    pts=[LEFT[0],LEFT[1],RIGHT[0],RIGHT[1],(8.35,14.2),(-7.05,14.2)]
    poly([(-7.2,3.0),(-4.45,-.2),(4.95,-.2),(8.5,3.5),(8.5,14.3),(-7.2,14.3)],-.1,0,"gulv","gulv")
    poly([(-7.4,2.8),(-4.5,-.4),(5.0,-.4),(8.7,3.3),(8.7,14.5),(-7.4,14.5)],HIGH,HIGH+.1,"tak","tak")
    L=math.hypot(LEFT[1][0]-LEFT[0][0],LEFT[1][1]-LEFT[0][1]); RL=math.hypot(3.35,3.75)
    o=ROOMS["regnskap"]; m=ROOMS["moterom"]
    wall(-4.4,4.9,HIGH,[(-3.25+o[4][0],-3.25+o[4][1],HEAD),(3.2+m[4][0],3.2+m[4][1],HEAD)],"puss","vegg")
    with at((LEFT[0][0],0,LEFT[0][1]),LT): wall(-.05,L,HIGH,[(L/2-1.5,L/2+1.5,HEAD)],"puss","vegg")
    with at((RIGHT[0][0],0,RIGHT[0][1]),RT): wall(0,RL+.05,HIGH,[(RL*.255-1.05,RL*.255+1.05,HEAD),(RL*.735-1.08,RL*.735+1.08,HEAD)],"puss","vegg")
    with at((-7.0,0,14.2),math.pi/2): wall(0,11,HIGH,[],"puss","vegg")
    with at((8.3,0,3.7),-math.pi/2): wall(0,10.5,HIGH,[],"puss","vegg")
    # vinduene bak den besøkende: dagslys, og svarte sprosser som speiles i gulv og glass
    for i in range(9): box(.07,HIGH,.09,(-7+i*15.3/8,0,14.15),"svart",cut=1)
    for y in(0,2.7,HIGH-.1): box(15.4,.1,.09,(.65,y,14.15),"svart",cut=1)
    lamp("AREA",(.65,2.1,14.3),300,(.90,.95,1),(15.2,4.0),(0,-.12,-1),spread=150)
    # gulvlister og en smal svart skygge oppe
    # --------- hovedveggen
    x0,x1=-2.3,1.66; n=54; st=(x1-x0)/n
    box(x1-x0,HIGH,.03,((x0+x1)/2,0,.015),"mork",bevel=0,cut=.6)
    for i in range(n):
        x=x0+(i+.5)*st
        bm=bmesh.new(); r=.027; seg=5; rows=[]
        ys=[HIGH*k/26 for k in range(27)]
        for y in ys: rows.append([bm.verts.new(V(r*math.cos(math.pi*k/seg),y,r*.9*math.sin(math.pi*k/seg))) for k in range(seg+1)])
        for a,b in zip(rows,rows[1:]):
            for k in range(seg): bm.faces.new((a[k],a[k+1],b[k+1],b[k]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
        L=bm.loops.layers.uv.verify(); ou,ov=rnd.random(),rnd.random()
        for f in bm.faces:
            for lo in f.loops: c=lo.vert.co; lo[L].uv=(ou+(c.x-c.y)/1.0,ov+c.z/1.0)
        # normalene skal ut mot hallen
        bm.normal_update()
        if sum(f.normal.y for f in bm.faces)>0: bmesh.ops.reverse_faces(bm,faces=bm.faces)
        bm.transform(Matrix.Translation(V(x,0,.03))); put(bm,"valnott2","V",smooth=True,uv=False)
    for x in(x0-.02,x1+.02): box(.04,HIGH,.12,(x,0,.06),"svart",bevel=0,cut=.6)
    # lysrenna øverst
    box(x1-x0+.5,.3,.05,((x0+x1)/2,HIGH-.3,.62),"tak",cut=.3); box(x1-x0,.012,.03,((x0+x1)/2,HIGH-.03,.5),"led",bevel=0,kind="E")
    lamp("AREA",((x0+x1)/2,HIGH-.05,.42),120,(1,.74,.48),(x1-x0-.1,.05),(0,-1,-.55),spread=150)
    # skjermen, med lys bak
    (sx,sy,sz),(sw,sh)=SCREEN
    box(sw+.05,sh+.05,.05,(sx,sy-sh/2-.025,sz-.052),"svart",bevel=.006,cut=.5)
    for side in(-1,1): lamp("AREA",(sx+side*(sw/2-.05),sy,.1),13,(1,.76,.52),(.03,sh),(side,0,-.5)); 
    lamp("AREA",(sx,sy-sh/2+.03,.1),14,(1,.76,.52),(sw,.03),(0,-1,-.5)); lamp("AREA",(sx,sy,sz+.05),16,(.62,.75,1),(sw,sh),(0,-.1,1))
    # --------- resepsjonen: marmor med avrundede ender, valnøttplate og lys under
    dx,dz,w=-.35,2.3,3.5; h=1.06; d=.86; r=.4
    def outline(grow,front=False):
        o=[]
        for k in range(9): a=math.pi/2*k/8; o.append((w/2-r+(r+grow)*math.sin(a),d/2-r+(r+grow)*math.cos(a)))   # høyre fremre hjørne
        o+= [(w/2+grow,-d/2),(w/2+grow-.09,-d/2)]
        for k in range(9): a=math.pi/2*(1-k/8); o.append((w/2-r+(r+grow-.09)*math.sin(a),d/2-r+(r+grow-.09)*math.cos(a)))
        return o
    half=outline(0); c=9
    ring=[(x,z) for x,z in half[:11]]; inner=half[11:]
    full=[(-x,z) for x,z in reversed(ring)]+ring+inner+[(-x,z) for x,z in reversed(inner)]
    def slab(points,y0,y1,mt,zone,kind="L",bev=0):
        with at((dx,0,dz)):
            ob=poly(points,y0,y1,mt,zone,kind)
        return ob
    # venstre+høyre som én buet front
    ytre=[(-w/2,-d/2)]+[(-x,z) for x,z in reversed(ring[:9])]+[p for p in ring[:9]]+[(w/2,-d/2)]
    indre=[(x*(1-.1/(w/2)) , z-.09 if z>0 else z) for x,z in reversed(ytre)]
    slab(ytre+indre,.09,h-.03,"marmor","pult")
    g=.035; topp=[(-w/2-g,-d/2)]+[(-x*(1+g/(w/2)),z+g) for x,z in reversed(ring[:9])]+[(x*(1+g/(w/2)),z+g) for x,z in ring[:9]]+[(w/2+g,-d/2)]
    indret=[(x*(1-.36/(w/2)), z-.34 if z>0 else z) for x,z in reversed(ytre)]
    slab(topp+indret,h-.0,h+.045,"valnott","pult")
    soc=[(x*.96,z-.06 if z>0 else z) for x,z in ytre]; slab(soc,0,.09,"svart","pult")
    with at((dx,0,dz)):
        led=[(x*(1-.012),z-.02) for x,z in ytre]
        tube([(x,.08,z) for x,z in led[1:-1]],.008,"led",6)["kind"]="E"
        lamp("AREA",(0,.075,d/2+.0),20,(1,.76,.52),(w-.7,.03),(0,-1,.5)); 
        for s in(-1,1): lamp("AREA",(s*(w/2-.02),.075,0),6,(1,.76,.52),(.03,.6),(s*.5,-1,0))
        box(w-.3,.03,.62,(0,.71,-.05),"eik",cut=.1,grain="x")
        monitor((-.85,.74,-.02),math.pi); monitor((.85,.74,-.02),math.pi)
        for z in(): pass
        paper((.1,h+.046,.28),.15); paper((.11,h+.049,.27),.04); cup((.45,h+.045,.28)); 
        model("ceramic_vase_02",(-1.25,h+.045,.26),size=.22); model("potted_plant_04",(1.28,h+.045,.26),.4,size=.24)
    office_chair((dx-.85,0,dz-.95),.12,"ull"); office_chair((dx+.85,0,dz-.92),-.2,"ull")
    for x in(-1.35,-.35,.65):
        tube([(x,HIGH,2.45),(x,3.56,2.45)],.004,"svart",6); lathe([(.0,.30),(.02,.30),(.03,.27),(.05,.24),(.15,.03),(.155,0),(.15,0),(.145,.03),(.045,.22),(0,.22)],(x,3.28,2.45),"svart"); lathe([(0,.05),(.05,.05),(.06,.09),(0,.13)],(x,3.28,2.45),"lys",sides=16,kind="E"); lamp("SPOT",(x,3.36,2.45),46,(1,.76,.5),angle=120,blend=.9)
    # --------- loungen
    box(5.4,.012,3.1,(-3.35,0,7.0),"teppe",bevel=.004,kind="L",zone="gulv2")
    model("mid_century_lounge_chair",(-5.35,.012,5.95),math.pi*.5-.55,size=1.02); model("mid_century_lounge_chair",(-5.45,.012,7.75),math.pi*.5+.25,size=1.02)
    sofa((-2.05,.012,8.55),math.pi-.0,2.3)
    model("modern_coffee_table_01",(-3.55,.012,6.95),math.pi/2,scale=1)
    big_plant((-6.35,0,4.75),2.45,.4,which=0); big_plant((-4.55,0,.62),1.75,2.1,which=1,r=.17,ph=.36,pot="mork")
    big_plant((7.55,0,4.95),2.5,1.2,which=2,pot="mork"); big_plant((2.02,0,.85),1.62,3.0,which=3,r=.16,ph=.34,pot="keramikk") if 0 else None
    big_plant((5.05,0,1.0),1.7,.9,which=1,r=.16,ph=.34)
    box(2.7,.012,2.6,(5.35,0,6.05),"teppe",bevel=.004,kind="L",zone="gulv2"); model("mid_century_lounge_chair",(4.75,.012,5.35),.35,size=1.0); model("mid_century_lounge_chair",(6.3,.012,5.75),-1.05,size=1.0)
    lathe([(0,0),(.17,0),(.17,.015),(.02,.02),(.018,.46),(.23,.465),(.235,.475),(.23,.49),(0,.49)],(5.35,.012,6.35),"valnott",sides=40); cup((5.28,.502,6.3)); paper((5.43,.502,6.38),.6)
    planter((-3.45,0,3.55),.0) if 0 else None
    planter((3.88,0,.5),0,1.45)
    # Navnet på fronten av pulten
    cu=bpy.data.curves.new("t","FONT"); cu.body="Brody"; cu.font=bpy.data.fonts.load(f"{R}/brody.ttf"); cu.size=.42; cu.extrude=.008; cu.bevel_depth=.0015; cu.align_x="CENTER"; cu.resolution_u=5
    t=bpy.data.objects.new("t",cu); bpy.context.collection.objects.link(t); t.location=V(-.35,.44,2.3+.43+.014); t.rotation_euler=(math.pi/2,0,0); bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(t); mw=t.matrix_world.copy(); bpy.data.objects.remove(t); me.materials.clear(); me.materials.append(MATS["logo"]); o=bpy.data.objects.new("logo",me); bpy.context.collection.objects.link(o); o.matrix_world=mw; o["kind"]="V"; o["zone"]=""
    # --------- lys i taket
    for x,z,l in[(-4.3,6.2,4.6),(5.0,6.6,4.6)]:
        box(.07,.06,l,(x,HIGH-.22,z),"svart",cut=.6); box(.05,.004,l-.02,(x,HIGH-.225,z),"lys",bevel=0,kind="E"); lamp("AREA",(x,HIGH-.235,z),95,(1,.88,.74),(.06,l),(0,-1,0),spread=165)
        for s in(-1,1): tube([(x,HIGH,z+s*l*.4),(x,HIGH-.16,z+s*l*.4)],.003,"svart",5)
    # vegglys over glassfrontene
    downlights((-3.9,-2.75),.62); downlights((2.3,3.2,4.1),.62)
    with at((LEFT[0][0],0,LEFT[0][1]),LT): downlights((.55,1.55,2.55,3.55),.62)
    with at((RIGHT[0][0],0,RIGHT[0][1]),RT): downlights((.7,1.7,2.7,3.7,4.6),.62)
def planter(p,turn,w=1.8,seed=3):
    r=random.Random(seed)
    with at(p,turn):
        box(w,.42,.36,(0,0,0),"mork",bevel=.006,seg=2,cut=.12); box(w-.03,.01,.33,(0,.415,0),"jord",bevel=0)
        x=-w/2+.22; k=0
        while x<w/2-.15:
            n,part,s=[("anthurium_botany_01","_c",.62),("calathea_orbifolia_01","_b",.52),("fern_02","_c",.45),("calathea_orbifolia_01","_a",.6)][k%4]
            model(n,(x,.41,r.uniform(-.04,.04)),r.uniform(0,6),size=s*r.uniform(.8,1),only=[part]); x+=r.uniform(.24,.32); k+=1
def sofa(p,turn,w):
    with at(p,turn):
        box(w,.2,.88,(0,.14,0),"ulllys",bevel=.03,seg=3,cut=.12); 
        for s in(-1,1): cushion(w/2-.13,.2,.72,(s*(w/4-.065),.31,.06),"ulllys",puff=.25); cushion(w/2-.14,.2,.46,(s*(w/4-.065),.6,-.24),"ulllys",turn=(math.pi/2+.22,0,0),puff=.3); cushion(.17,.46,.88,(s*(w/2-.05),.14,0),"ulllys",puff=.05)
        box(w,.52,.16,(0,.14,-.4),"ulllys",bevel=.05,seg=3,cut=.12)
        for s in(-1,1):
            for z in(-.34,.34): box(.03,.14,.03,(s*(w/2-.15),0,z),"svart")
        cushion(.46,.15,.44,(-w/2+.42,.68,-.02),"ullblaa",turn=(math.pi/2+.35,.25,0),puff=.6); cushion(.42,.14,.4,(w/2-.42,.66,-.0),"ull",turn=(math.pi/2+.4,-.3,0),puff=.6)

# ------------------------------------------------------------------ rommene
def front(id):   # svart stål og glass på hver side av døra, og overfelt
    a,b=ROOMS[id][4]; z=-.1
    def bar(x,y,w,h): box(w,h,.06,(x,y,z),"svart",bevel=0,cut=.6)
    for x in(a+.022,b-.022): bar(x,0,.044,HEAD)
    bar((a+b)/2,HEAD-.044,b-a,.044); bar((a+b)/2,0,b-a,.02) if id=="moterom" else None
    if id=="moterom":
        for x in(-.33,.55): bar(x,0,.044,HEAD)
        glass=[(a,-.33,0,HEAD)] and [(-.33,.55,0,HEAD),(.55,b,0,HEAD)]
    else:
        for x in(-DW/2-.022,DW/2+.022): bar(x,0,.044,HEAD)
        bar(0,DH+.0,DW,.044); glass=[(a,-DW/2,0,HEAD),(DW/2,b,0,HEAD),(-DW/2,DW/2,DH,HEAD)]
        for s,(x0,x1) in((0,(a,-DW/2)),(1,(DW/2,b))): bar((x0+x1)/2,0,x1-x0,.05)
    return glass
def room(id,floor,back,zone):
    p,t,w,d,op=ROOMS[id]
    with rom(id):
        z0=-.2
        poly([(-w/2,z0+.2),(w/2,z0+.2),(w/2,-d),(-w/2,-d)],-.08,.002,floor,zone)
        poly([(-w/2-.05,z0),(w/2+.05,z0),(w/2+.05,-d-.1),(-w/2-.05,-d-.1)],ROOM,ROOM+.08,"taklys",zone)
        with at((0,0,-d)): wall(-w/2-.05,w/2+.05,ROOM,[],back,zone,.1)
        with at((-w/2,0,z0),math.pi/2): wall(0,d-.2,ROOM,[],"puss",zone,.1)
        with at((w/2,0,-d),-math.pi/2): wall(0,d-.2,ROOM,[],"puss",zone,.1)
        sw,sh,x,y=BOARDS[id]; box(sw+.05,sh+.05,.045,(x,y-sh/2-.025,-d+.012),"svart",bevel=.005,cut=.4)
        lamp("AREA",(x,y,-d+.08),7,(.8,.88,1),(sw,sh),(0,0,1))
        # lysskinne og lysrenne over endeveggen
        l=d*.62; lx=.0
        box(.06,.05,l,(lx,ROOM-.2,-d*.5),"svart",cut=.5); box(.044,.003,l-.02,(lx,ROOM-.203,-d*.5),"lys",bevel=0,kind="E"); lamp("AREA",(lx,ROOM-.21,-d*.5),70,(1,.91,.8),(.05,l),(0,-1,0),spread=170)
        for s in(-1,1): tube([(lx,ROOM,-d*.5+s*l*.4),(lx,ROOM-.15,-d*.5+s*l*.4)],.003,"svart",5)
        box(w,.012,.025,(0,ROOM-.02,-d+.05),"led",bevel=0,kind="E"); lamp("AREA",(0,ROOM-.03,-d+.07),18,(1,.84,.66),(w-.1,.03),(0,-1,-.1),spread=140)
        front(id)
def rooms():
    room("kunder","parkett","valnott","kunder")
    with rom("kunder"):
        d=3.9; w=3.3; desk((-.35,0,-d+.95),0,2.1,.78,"eik"); monitor((-.85,.74,-d+.76),.18); monitor((.1,.74,-d+.76),-.12)
        office_chair((-.85,0,-d+1.8),math.pi+.4,"ullblaa"); office_chair((.25,0,-d+1.75),math.pi-.35,"ullblaa")
        tube([(-.36+math.cos(k/10*math.pi)*.085,.79+math.sin(k/10*math.pi)*.13,-d+1.12) for k in range(11)],.008,"svart"); [cushion(.045,.09,.08,(-.36+s*.085,.745,-d+1.12),"skinn",n=3) for s in(-1,1)]
        cup((.55,.74,-d+1.1),"blaa"); big_plant((-1.33,0,-d+.36),1.5,.3,which=3,r=.16,ph=.34,pot="mork"); shelf((w/2-.17,0,-d+1.5),-math.pi/2,1.5,2.1,5,"bok",3)
        box(w-1,.01,2.2,(-.2,0,-d+1.6),"ull",kind="L",zone="kunder",bevel=0)
    room("regnskap","parkett","puss","regnskap")
    with rom("regnskap"):
        w=2.9; desk((-.45,0,-d+.95),0,1.75,.78,"valnott"); office_chair((-.35,0,-d+1.8),math.pi-.3,"ull")
        with at((-.95,.74,-d+1.0),.25):
            box(.36,.006,.24,(0,0,0),"cognac",bevel=0)
            for s in(-1,1): box(.36,.12,.006,(0,0,s*.12),"cognac",bevel=0); box(.006,.12,.24,(s*.18,0,0),"cognac",bevel=0)
            for k in range(16): box(.07,.001,.16,(-.12+rnd.random()*.24,.05+k*.0065,-.04+rnd.random()*.08),"papir",turn=(rnd.random()-.5,rnd.random()*3,rnd.random()*.6-.3),bevel=0)
        for k in range(8): paper((-.42,.74+k*.0025,-d+1.05),.03*(k%3))
        with at((0,.74,-d+1.05),-.2):
            box(.12,.02,.18,(0,0,0),"svart"); box(.1,.003,.035,(0,.02,-.06),"skjerm",bevel=0)
            for a in range(4):
                for b in range(4): box(.018,.006,.018,(-.036+b*.024,.02,-.02+a*.026),"blaa" if b==3 else "hvit",bevel=.002)
        cup((.28,.74,-d+.85)); shelf((w/2-.17,0,-d+1.1),-math.pi/2,1.9,2.3,6,"perm",1); shelf((-w/2+.17,0,-d+2.35),math.pi/2,1.1,2.3,6,"perm",2)
    room("salg","parkett","puss","salg")
    with rom("salg"):
        w=2.35; box(1.2,.015,.07,(-.18,1.14,-d+.08),"krom"); [cyl(.009,.009,.13,(x,1.165,-d+.09),m,turn=(0,0,math.pi/2),sides=10) for x,m in((-.4,"blaa"),(-.24,"svart"),(-.08,"cognac"))]
        lathe([(0,0),(.27,0),(.27,.012),(.03,.02),(.028,.70),(.5,.705),(.52,.72),(.52,.735),(.51,.74),(.3,.74),(0,.74)],(-.25,0,-d+1.3),"eik",sides=48)
        shell_chair((-.92,0,-d+1.5),math.pi/2+.3,"cognac"); shell_chair((.45,0,-d+1.55),-math.pi/2-.4,"cognac"); paper((-.36,.74,-d+1.35),.15); paper((-.08,.74,-d+1.25),-.4); cup((-.42,.74,-d+1.05),"blaa")
        big_plant((w/2-.32,0,-d+.38),1.7,1.3,which=0,r=.17,ph=.36); box(w-.5,.01,2.2,(-.15,0,-d+1.6),"ulllys",kind="L",zone="salg",bevel=0)
    room("oppsett","parkett","valnott","oppsett")
    with rom("oppsett"):
        w=2.4; desk((-.3,0,-d+.9),0,1.6,.75,"valnott"); monitor((-.62,.74,-d+.72),.2); monitor((.08,.74,-d+.72),-.15); office_chair((-.3,0,-d+1.75),math.pi+.25,"ull"); cup((.38,.74,-d+1.05),"blaa")
        with at((w/2-.34,0,-d+1.7),-math.pi/2):
            box(.62,1.95,.62,(0,0,0),"svart",bevel=.006,cut=.25)
            for u in range(11):
                y=.12+u*.163; box(.54,.14,.01,(0,y,.312),"mork" if u%3 else "krom",cut=.2)
                for k in range(3): box(.012,.012,.003,(-.22+k*.035,y+.065,.318),"ledblaa",bevel=0,kind="E")
        big_plant((-w/2+.32,0,-d+.36),1.45,.8,which=1,r=.15,ph=.32)
    room("moterom","parkett","valnott","moterom")
    with rom("moterom"):
        d=4.6; w=3.1; box(1.05,.04,2.5,(.1,.7,-2.55),"valnott",bevel=.008,kind="L",zone="moterom",seg=2)
        for z in(-1.75,-3.35): box(.55,.7,.06,(.1,0,z),"svart",cut=.2)
        for z in(-1.8,-2.55,-3.3): shell_chair((-.68,0,z),math.pi/2,"skinn"); shell_chair((.88,0,z),-math.pi/2,"skinn"); paper((-.16,.74,z),math.pi/2+.05); paper((.36,.74,z),math.pi/2-.08)
        cup((.1,.74,-2.2),"blaa"); cup((.16,.74,-2.95)); model("ceramic_vase_01",(.1,.74,-2.55),size=.24); big_plant((-w/2+.32,0,-d+.38),1.75,2.6,which=2,r=.17,ph=.36); box(2.3,.01,3.2,(.1,0,-2.6),"ull",kind="L",zone="moterom",bevel=0)
def screens():   # bare til plakaten og prøvebilder: bildene som siden selv tegner
    pass
def doors():
    def D(o,id): o["kind"]="V"; o["zone"]="dor-"+id; return o
    for id in("kunder","regnskap","salg","oppsett"):
        with rom(id):
            z=-.1; w=DW-.012; h=DH-.015
            for x0,x1,y0,y1 in((-w/2,-w/2+.2,0,h),(-w/2+.36,w/2,0,h),(-w/2+.2,-w/2+.36,0,.4),(-w/2+.2,-w/2+.36,h-.3,h)): D(box(x1-x0,y1-y0,.045,((x0+x1)/2,.008+y0,z),"blaa",bevel=0,cut=.09),id)
            glass_pane(-w/2+.2,-w/2+.36,.4,h-.3,z)
            for s in(-1,1): D(tube([(w/2-.09,.8,z+s*.025),(w/2-.09,.8,z+s*.07),(w/2-.09,1.35,z+s*.07),(w/2-.09,1.35,z+s*.025)],.011,"messing",10),id)
    with rom("moterom"):
        a=-1.405; w=1.05; h=2.52; z=-.1
        for x in(a+.02,a+w-.02): D(box(.04,h,.045,(x,.03,z),"svart",bevel=0,cut=.2),"moterom")
        for y in(.03,h-.01): D(box(w-.08,.04,.045,(a+w/2,y,z),"svart",bevel=0,cut=.2),"moterom")
        for s in(-1,1): D(tube([(a+w-.09,.8,z+s*.01),(a+w-.09,.8,z+s*.06),(a+w-.09,1.4,z+s*.06),(a+w-.09,1.4,z+s*.01)],.011,"messing",10),"moterom")
def glass_pane(x0,x1,y0,y1,z):
    if "glass" not in MATS:
        m=mat("glass",color=(1,1,1),rough=0); n=m.node_tree.nodes; l=m.node_tree.links; g=n.new("ShaderNodeBsdfGlossy"); g.inputs["Roughness"].default_value=0; t=n.new("ShaderNodeBsdfTransparent"); t.inputs[0].default_value=(.94,.96,.97,1); f=n.new("ShaderNodeFresnel"); f.inputs[0].default_value=1.4; x=n.new("ShaderNodeMixShader"); l.new(f.outputs[0],x.inputs[0]); l.new(t.outputs[0],x.inputs[1]); l.new(g.outputs[0],x.inputs[2]); l.new(x.outputs[0],n["Material Output"].inputs[0])
    bm=bmesh.new(); bm.faces.new([bm.verts.new(V(x,y,z)) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))]); o=put(bm,"glass","G"); o.visible_shadow=False; return o
def glazing():
    for id in ROOMS:
        a,b=ROOMS[id][4]
        with rom(id):
            if id=="moterom": pans=[(-.33,.55,0,HEAD),(.55,b,0,HEAD),(a,-.33,0,HEAD)]
            else: pans=[(a,-DW/2,0,HEAD),(DW/2,b,0,HEAD),(-DW/2,DW/2,DH,HEAD)]
            for p in pans: glass_pane(*p,-.1)
def build():
    global PACH
    bpy.ops.wm.read_factory_settings(use_empty=True); materials()
    PACH=[["_a_"],["_b_"],["_c_"],["_d_"]]
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f"{R}/m/pachira_aquatica_01/pachira_aquatica_01.gltf"); ns=[o for o in bpy.data.objects if o not in before]
    ms=sorted([(o.name,len(o.data.vertices),tuple(round(x,2) for x in o.dimensions)) for o in ns if o.type=="MESH"]); print("PACHIRA",ms); PACH=[["bark_d","leaves_d"],["bark_c","leaves_c"],["bark_d","leaves_d"],["bark_a","leaves_a"]]
    for o in ns: bpy.data.objects.remove(o)
    hall(); rooms()
    w=bpy.data.worlds.new("w"); bpy.context.scene.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.5,.6,.8,1); w.node_tree.nodes["Background"].inputs[1].default_value=.0
def camera(pos,look,fov,W,H,portrait=False):
    c=bpy.data.cameras.new("k"); c.sensor_fit="VERTICAL"; c.angle_y=math.radians(fov); c.clip_start=.05; o=bpy.data.objects.new("k",c); bpy.context.collection.objects.link(o); d=V(*look)-V(*pos); o.matrix_world=Matrix.Translation(V(*pos))@d.to_track_quat("-Z","Y").to_matrix().to_4x4(); s=bpy.context.scene; s.camera=o; s.render.resolution_x=W; s.render.resolution_y=H
def render(path,samples=48,pct=100,look="AgX - Medium High Contrast",exp=0):
    s=bpy.context.scene; s.render.engine="CYCLES"; s.cycles.samples=samples; s.cycles.use_denoising=True; s.cycles.max_bounces=6; s.cycles.transparent_max_bounces=12; s.cycles.adaptive_threshold=.05; s.cycles.sample_clamp_indirect=4; s.render.resolution_percentage=pct; s.view_settings.view_transform="AgX"; s.view_settings.look=look; s.view_settings.exposure=exp; s.render.filepath=path; s.render.image_settings.file_format="JPEG"; s.render.image_settings.quality=92; bpy.ops.render.render(write_still=True)
