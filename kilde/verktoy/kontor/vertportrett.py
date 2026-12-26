"""Portretter av vertene til samtalepanelet. bruk: vertportrett.py <rocketbox-mappe> <ut-mappe> <glb-mappe>"""
import bpy,sys,math
from mathutils import Vector,Quaternion
R,U,G=sys.argv[-3:]
for k,f in(("sara","Business_Female_01"),("jonas","Business_Male_06"),("ingrid","Business_Female_02")):
    import glob
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; bpy.ops.import_scene.gltf(filepath=f"{G}/{k}-raa.glb")
    me=next(o for o in bpy.data.objects if o.type=="MESH" and o.data.shape_keys); arm=next(o for o in bpy.data.objects if o.type=="ARMATURE")
    for o in bpy.data.objects:
        if o.type=="MESH" and o!=me: o.hide_render=True
    for t in arm.animation_data.nla_tracks: t.mute=t.name!="ro"
    arm.animation_data.action=None
    for n,v in(("smil",.6),("smil2",.35),("kinnV",.25),("kinnH",.25),("bryn",.15)): me.data.shape_keys.key_blocks[n].value=v
    T=f"{R}/Assets/Avatars/Professions/{f}/Textures/"
    for m in me.data.materials:
        n=m.name.split(".")[0]; m.use_nodes=True; N=m.node_tree.nodes; N.clear(); L=m.node_tree.links; b=N.new("ShaderNodeBsdfPrincipled"); o=N.new("ShaderNodeOutputMaterial"); L.new(b.outputs[0],o.inputs[0]); b.inputs["Roughness"].default_value=.5
        fil=glob.glob(f"{T}*_{n}_color.tga")+glob.glob(f"{T}*_{n}_opacity_color.tga"); i=N.new("ShaderNodeTexImage"); i.image=bpy.data.images.load(fil[0]); L.new(i.outputs[0],b.inputs["Base Color"])
        if n in("opacity","glasses"): L.new(i.outputs[1],b.inputs["Alpha"])
        if n=="head": b.inputs["Subsurface Weight"].default_value=.15; b.inputs["Subsurface Radius"].default_value=(.01,.004,.002)
    s.frame_set(20); bpy.context.view_layer.update(); h=arm.matrix_world@arm.pose.bones["Bip01 Head"].matrix.translation
    w=bpy.data.worlds.new("w"); s.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.55,.63,.8,1); w.node_tree.nodes["Background"].inputs[1].default_value=.75
    for d,p in(((-1.2,-1.6,.7),42),((1.5,-1,.3),16),((.6,1.4,.9),40)):
        l=bpy.data.lights.new("l","AREA"); l.energy=p; l.size=.9; l.color=(1,.94,.88); o=bpy.data.objects.new("l",l); s.collection.objects.link(o); o.location=h+Vector(d); o.rotation_euler=(-Vector(d)).to_track_quat("-Z","Y").to_euler()
    c=bpy.data.cameras.new("c"); c.lens=85; o=bpy.data.objects.new("c",c); s.collection.objects.link(o); s.camera=o; m=h+Vector((0,-.02,.03)); o.location=m+Vector((.12,-1.15,.03)); o.rotation_euler=(m-o.location).to_track_quat("-Z","Y").to_euler()
    s.render.engine="CYCLES"; s.cycles.samples=32; s.cycles.use_denoising=True; s.render.resolution_x=s.render.resolution_y=360; s.render.image_settings.file_format="PNG"; s.view_settings.view_transform="AgX"; s.view_settings.look="AgX - Medium High Contrast"; s.render.filepath=f"{U}/{k}.png"; bpy.ops.render.render(write_still=True)
