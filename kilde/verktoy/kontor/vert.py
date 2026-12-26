"""Lager en vert (avatar) av en Microsoft Rocketbox-figur: velger ansiktsformene vi trenger, setter på bevegelser og skriver glb.
bruk: vert.py <rocketbox-mappe> <figur> <kode> <f|m> <ut.glb>"""
import bpy,sys,os,glob
from mathutils import Quaternion,Vector
R,FIG,KODE,KJ,UT=sys.argv[-5:]
FPS=15; MYK=8
# navn: (fil, startsekund, sekunder, løkke)
BEV={"ro":("static/{}_idle_neutral_01",2,8,1),"ro2":("static/{}_idle_neutral_03",2,8,1),"prat1":("static/{}_gestic_talk_neutral_01",2,11,1),"prat2":("static/{}_gestic_talk_neutral_02",3,11,1),
     "prat3":("static/{}_gestic_talk_relaxed_01",3,11,1),"vis":("static/{}_gestic_presentation_left_01",0,5,0),"vis2":("static/{}_gestic_presentation_right_01",0,5,0),"lytt":("static/{}_gestic_listen_neutral_01",2,8,1),"nikk":("static/{}_gestic_listen_accept_01",0,3,0),"gaa":("xy/{}_walk_neutral",0,0,2)}
FORMER={"AA_VI_%02d_"%i:"v%d"%i for i in range(1,15)}|{"AK_09":"blunkV","AK_10":"blunkH","HB_07":"smil","AU_12_Lip":"smil2","AK_03":"bryn","AK_07":"kinnV","AK_08":"kinnH"}
def imp(f):
    fo=set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=f); return [o for o in bpy.data.objects if o not in fo]
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
P=f"{R}/Assets/Avatars/Professions/{FIG}"
ny=imp(f"{P}/Export/{FIG}_facial.fbx"); arm=next(o for o in ny if o.type=="ARMATURE"); me=next(o for o in ny if o.type=="MESH")
for o in ny:
    if o not in(arm,me): bpy.data.objects.remove(o)
kb=me.data.shape_keys.key_blocks
for k in list(kb)[1:]:
    n=next((v for p,v in FORMER.items() if k.name.startswith(p)),None)
    if n: k.name=n; k.value=0
    else: me.shape_key_remove(k)
if me.data.shape_keys.animation_data: me.data.shape_keys.animation_data_clear()
arm.animation_data_clear()
KROPP=[b for b in arm.pose.bones if not any(x in b.name for x in("Eye","Mouth","Jaw","Lip","Tongue","Masseter","Caninus","Cheek","Eyebrow","Nose","lip"))]
def rekk(l):
    ut=[]; 
    def g(b):
        if b in l: ut.append(b)
        for c in b.children: g(c)
    for b in arm.pose.bones:
        if not b.parent: g(b)
    return ut
KROPP=rekk(KROPP); handl={}
RL={b.name:b.bone.matrix_local for b in KROPP}
for navn,(fil,t0,sek,lk) in BEV.items():
    an=imp(f"{R}/Assets/Animations/all_animations_max_motextr_{fil.format(KJ)}.max.fbx"); src=next(o for o in an if o.type=="ARMATURE")
    f1=src.animation_data.action.frame_range[1]; fr=[]
    ant=round(sek*FPS) if sek else round(f1-1)//2
    ant=min(ant,int((f1-1)/2-t0*FPS)-(MYK if lk==1 else 0))
    for i in range(ant+(MYK if lk==1 else 0)+(1 if lk==2 else 0)):
        s.frame_set(int(1+t0*30+i*2)); kopi={}; rad={}
        for b in KROPP:
            m=src.pose.bones[b.name].matrix.copy(); L=arm.matrix_world.inverted()@src.matrix_world@m
            q=L.to_quaternion(); 
            foreld=b.parent
            M=q.to_matrix().to_4x4()
            if foreld and foreld.name in kopi: 
                basis=(RL[foreld.name].inverted()@RL[b.name]).inverted()@kopi[foreld.name].inverted()@M
            else: basis=RL[b.name].inverted()@M
            bq=basis.to_quaternion(); loc=None
            if not foreld or foreld.name not in kopi: loc=RL[b.name].inverted()@L.translation
            kopi[b.name]=M; rad[b.name]=(bq,loc)
        fr.append(rad)
    for i in range(1,len(fr)):
        for b in fr[i]:
            if fr[i][b][0].dot(fr[i-1][b][0])<0: fr[i][b]=(-fr[i][b][0],fr[i][b][1])
    if lk==2: # gangen skal stå på stedet: figuren flyttes av nettsiden
        rot=KROPP[0].name; a,b=fr[0][rot][1].copy(),fr[-1][rot][1].copy(); print("## gange m/s",round((b-a).length*.01/((len(fr)-1)/FPS),2))
        for i,r in enumerate(fr): r[rot]=(r[rot][0],r[rot][1]-(b-a)*i/(len(fr)-1))
    if lk==1:
        for i in range(MYK):
            w=i/MYK
            for b in fr[i]:
                q0,l0=fr[ant+i][b]; q1,l1=fr[i][b]; q1=q1 if q0.dot(q1)>=0 else -q1
                fr[i][b]=(q0.slerp(q1,w),l0.lerp(l1,w) if l0 else None)
        for i in range(1,MYK+1):
            for b in fr[0]:
                if fr[i][b][0].dot(fr[i-1][b][0])<0: fr[i][b]=(-fr[i][b][0],fr[i][b][1])
        fr=fr[:ant]+[fr[0]]
    handl[navn]=fr; print("##",navn,round(f1/30,1),"s ->",len(fr),"bilder",flush=True)
    for o in an: bpy.data.objects.remove(o)
for a in list(bpy.data.actions): bpy.data.actions.remove(a)
s.render.fps=FPS; arm.animation_data_create()
for b in KROPP: b.rotation_mode="QUATERNION"
for navn,fr in handl.items():
    a=bpy.data.actions.new(navn); sl=a.slots.new("OBJECT",arm.name); arm.animation_data.action=a; arm.animation_data.action_slot=sl
    bag=a.layers.new("l").strips.new(type="KEYFRAME").channelbag(sl,ensure=True)
    for b in KROPP:
        fo=None
        for i in range(4):
            fc=bag.fcurves.new(f'pose.bones["{b.name}"].rotation_quaternion',index=i); fc.keyframe_points.add(len(fr))
            v=[]; 
            for t,r in enumerate(fr): v+= [t,r[b.name][0][i]]
            fc.keyframe_points.foreach_set("co",v); [setattr(k,"interpolation","LINEAR") for k in fc.keyframe_points]
        if fr[0][b.name][1]:
            for i in range(3):
                fc=bag.fcurves.new(f'pose.bones["{b.name}"].location',index=i); fc.keyframe_points.add(len(fr)); v=[]
                for t,r in enumerate(fr): v+=[t,r[b.name][1][i]]
                fc.keyframe_points.foreach_set("co",v); [setattr(k,"interpolation","LINEAR") for k in fc.keyframe_points]
    arm.animation_data.action=None
    tr=arm.animation_data.nla_tracks.new(); tr.name=navn; st=tr.strips.new(navn,0,a); st.action_slot=sl; tr.mute=navn!="ro"
for m in me.data.materials: # bare navn, teksturene legges på i nettleseren
    m.name=m.name.split("_",1)[1]; m.node_tree.nodes.clear()
arm.name=KODE; me.name=KODE+"-kropp"
bpy.ops.object.select_all(action="DESELECT"); arm.select_set(True); me.select_set(True)
bpy.ops.export_scene.gltf(filepath=UT,use_selection=True,export_format="GLB",export_animation_mode="NLA_TRACKS",export_force_sampling=True,export_optimize_animation_size=True,export_morph=True,export_morph_normal=True,export_morph_animation=False,export_skins=True,export_tangents=False,export_materials="EXPORT",export_image_format="NONE",export_def_bones=False,export_influence_nb=4)
print("##",UT,os.path.getsize(UT)//1024,"kB")
