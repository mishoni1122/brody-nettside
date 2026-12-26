# Regner ut lyset i kontoret og skriver alt ut som rå tall: flater med eget lyskart, resten med lys i hvert punkt.
import sys,json,time
from kontor import *
import kontor as K, numpy as np
A=dict(x.split("=") for x in sys.argv[1:]); q=float(A.get("q",1)); OUT=A.get("ut",f"{R}/bakt"); os.makedirs(OUT,exist_ok=True); parts=set(A.get("del","v,l,m,pano").split(","))
T=time.time(); log=lambda *a: print("##",round(time.time()-T),*a,flush=True)
build(); doors(); glazing()
s=bpy.context.scene; s.render.engine="CYCLES"; c=s.cycles; c.max_bounces=6; c.sample_clamp_indirect=4; c.caustics_reflective=c.caustics_refractive=False; c.transparent_max_bounces=12
def pick(os_): 
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active=os_[0]
def join(os_,name):
    for o in os_:
        o.data=o.data.copy() if o.data.users>1 else o.data; o.data.transform(o.matrix_world); o.matrix_world=Matrix.Identity(4)
        u=o.data.uv_layers
        if not u: u.new(name="uv")
        u.active_index=0; keep=u[0].name
        while len(u)>1: u.remove(u[-1])
        u[0].name="uv"
        while o.data.color_attributes: o.data.color_attributes.remove(o.data.color_attributes[0])
        if "model" not in o:
            bm=bmesh.new(); bm.from_mesh(o.data); bm.edges.ensure_lookup_table()
            es=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>math.radians(32 if "auto" not in o else 40)]
            if es: bmesh.ops.split_edges(bm,edges=es)
            for f in bm.faces: f.smooth=True
            bm.to_mesh(o.data); bm.free()
    pick(os_)
    if len(os_)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; o.name=name; return o
# like materialer fra samme møbel slås sammen
seen={}
for o in list(bpy.data.objects):
    if o.type!="MESH": continue
    for sl in o.material_slots:
        m=sl.material; k=(o.get("model",""),m.name.split(".")[0]); sl.material=seen.setdefault(k,m)
for (mod,n),m in seen.items():
    m["navn"]=(mod+"-"+n) if mod else n
obs=[o for o in bpy.data.objects if o.type=="MESH"]
V_={}; L_={}; E_=[]
for o in obs:
    k=o.get("kind","V"); z=o.get("zone","")
    if k=="V": V_.setdefault(z or "fast",[]).append(o)
    elif k=="L": L_.setdefault(z,[]).append(o)
    elif k=="E": E_.append(o)
vm=[join(v,"V-"+k) for k,v in V_.items()]; lm={k:join(v,"L-"+k) for k,v in L_.items()}; em=join(E_,"E-lys")
log("punkter",sum(len(o.data.vertices) for o in vm),"flater",sum(len(o.data.polygons) for o in vm))
def dump(o,name,light=None,uv1=False):
    me=o.data; me.calc_loop_triangles(); nl=len(me.loops); nv=len(me.vertices); nt=len(me.loop_triangles)
    f=lambda n,d,t=np.float32: np.empty(n*d,t)
    pos=f(nv,3); me.vertices.foreach_get("co",pos); pos=pos.reshape(-1,3); lv=f(nl,1,np.int32); me.loops.foreach_get("vertex_index",lv)
    nr=f(nl,3); me.corner_normals.foreach_get("vector",nr); nr=nr.reshape(-1,3); uv=f(nl,2); me.uv_layers["uv"].uv.foreach_get("vector",uv); uv=uv.reshape(-1,2)
    tl=f(nt,3,np.int32); me.loop_triangles.foreach_get("loops",tl); tm=f(nt,1,np.int32); me.loop_triangles.foreach_get("material_index",tm)
    cols=[pos[lv],nr.round(3),uv]
    if uv1: b=f(nl,2); me.uv_layers["lys"].uv.foreach_get("vector",b); cols.append(b.reshape(-1,2))
    if light is not None: cols.append(light[lv])
    data=np.concatenate(cols,1).astype(np.float32); tl=tl.reshape(-1,3); out=[]
    for i,sl in enumerate(me.materials):
        t=tl[tm==i]
        if not len(t): continue
        ids,inv=np.unique(t.ravel(),return_inverse=True); d,back=np.unique(data[ids],axis=0,return_inverse=True); idx=back.reshape(-1)[inv].astype(np.uint32)
        fn=f"{name}.{i}"; d.tofile(f"{OUT}/{fn}.v"); idx.tofile(f"{OUT}/{fn}.i"); out.append(dict(fil=fn,mat=sl["navn"],n=len(d),felt=d.shape[1],tri=len(t)))
    json.dump(out,open(f"{OUT}/{name}.json","w")); return out
s.render.bake.use_pass_direct=s.render.bake.use_pass_indirect=True; s.render.bake.use_pass_color=False
if "v" in parts:
    c.samples=int(420*float(A.get("qv",q))); c.use_adaptive_sampling=False; s.render.bake.target="VERTEX_COLORS"
    for o in vm:
        a=o.data.color_attributes.new("lys","FLOAT_COLOR","POINT"); o.data.color_attributes.active_color=a; pick([o]); bpy.ops.object.bake(type="DIFFUSE",target="VERTEX_COLORS")
        l=np.empty(len(o.data.vertices)*4,np.float32); a.data.foreach_get("color",l); l=l.reshape(-1,4)[:,:3]; 
        # støvet jevnes ut langs flatene (kantene er delt, så lys ikke renner rundt hjørner)
        e=np.empty(len(o.data.edges)*2,np.int32); o.data.edges.foreach_get("vertices",e); e=e.reshape(-1,2); n=len(l)
        for _ in range(3):
            su=np.stack([np.bincount(e[:,0],l[e[:,1],k],n)+np.bincount(e[:,1],l[e[:,0],k],n) for k in range(3)],1); an=np.bincount(e.ravel(),minlength=n)[:,None]; l=np.where(an>0,.45*l+.55*su/np.maximum(an,1),l).astype(np.float32)
        dump(o,o.name,l); log(o.name,"lys",l.mean().round(3),np.percentile(l,99).round(2))
    dump(em,"E-lys")
    # materialene fra møblene
    info={}
    for (mod,n),m in seen.items():
        p=m.node_tree.nodes.get("Principled BSDF"); d=dict(color=[1,1,1],rough=.5,metal=0)
        if p:
            g=lambda k: p.inputs[k]
            d=dict(color=list(g("Base Color").default_value)[:3],rough=g("Roughness").default_value,metal=0 if g("Metallic").is_linked else g("Metallic").default_value)
            def img(sock):
                st=[l.from_node for l in sock.links]; 
                while st:
                    n_=st.pop()
                    if n_.type=="TEX_IMAGE": return n_.image
                    st+=[l.from_node for i in n_.inputs for l in i.links]
            i=img(g("Base Color")); 
            if i: d["bilde"]=bpy.path.abspath(i.filepath) or i.name; d["color"]=[1,1,1]
            ro=img(g("Roughness")); 
            if ro: d["ruhet"]=bpy.path.abspath(ro.filepath)
            no=img(g("Normal"))
            if no: d["normal"]=bpy.path.abspath(no.filepath)
            d["alfa"]=bool(g("Alpha").is_linked or m.blend_method!="OPAQUE" if hasattr(m,"blend_method") else g("Alpha").is_linked)
            d["glow"]=g("Emission Strength").default_value if not mod else 0
        if "bilde" in m: d["bilde"]=f"{R}/tex/{m['bilde']}.jpg"; d["color"]=[.9,.95,1]
        info[m["navn"]]=d
    json.dump(info,open(f"{OUT}/materialer.json","w"),indent=1)
if "l" in parts:
    size=dict(gulv=1024,vegg=1536,pult=512,tak=256,gulv2=512,moterom=768)
    only=A.get("sone"); s.render.bake.target="IMAGE_TEXTURES"; s.render.bake.margin=6; c.samples=int(110*q)
    for z,o in lm.items():
        if only and z not in only.split(","): continue
        o.data.uv_layers.new(name="lys"); o.data.uv_layers.active=o.data.uv_layers["lys"]; pick([o]); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.uv.smart_project(angle_limit=math.radians(50),island_margin=.004,scale_to_bounds=False); bpy.ops.object.mode_set(mode="OBJECT")
        n=size.get(z,640); im=bpy.data.images.new("bak-"+z,n,n,float_buffer=True,alpha=False)
        for sl in o.material_slots:
            nm=sl.material["navn"]; m=sl.material.copy(); m["navn"]=nm; sl.material=m; t=m.node_tree.nodes; i=t.new("ShaderNodeTexImage"); i.image=im; [setattr(x,"select",False) for x in t]; i.select=True; t.active=i
            for x in t:   # fargen skal fortsatt leses fra det første kartet
                if x.type=="TEX_IMAGE" and x is not i: u=t.new("ShaderNodeUVMap"); u.uv_map="uv"; m.node_tree.links.new(u.outputs[0],x.inputs[0])
        pick([o]); bpy.ops.object.bake(type="DIFFUSE",target="IMAGE_TEXTURES")
        px=np.empty(n*n*4,np.float32); im.pixels.foreach_get(px); np.save(f"{OUT}/L-{z}.npy",px.reshape(n,n,4)[:,:,:3]); dump(o,"L-"+z,uv1=True); log("L-"+z,px.mean().round(3))
if "pano" in parts:
    for name,p in dict(hall=(.4,1.5,5.6),rom=(3.1,1.5,-2.0)).items():
        cd=bpy.data.cameras.new("p"); cd.type="PANO"; cd.panorama_type="EQUIRECTANGULAR"; o=bpy.data.objects.new("p",cd); bpy.context.collection.objects.link(o); o.matrix_world=Matrix.Translation(V(*p))@Matrix.Rotation(math.pi/2,4,"X"); s.camera=o
        s.render.resolution_x,s.render.resolution_y=1024,512; s.render.resolution_percentage=100; c.samples=int(96*q)+8; c.use_denoising=True; s.render.image_settings.file_format="OPEN_EXR"; s.render.filepath=f"{OUT}/pano-{name}.exr"; bpy.ops.render.render(write_still=True); 
        i=bpy.data.images.load(f"{OUT}/pano-{name}.exr"); px=np.empty(1024*512*4,np.float32); i.pixels.foreach_get(px); np.save(f"{OUT}/pano-{name}.npy",px.reshape(512,1024,4)[:,:,:3]); log(name)
log("ferdig")
