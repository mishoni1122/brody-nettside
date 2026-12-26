# Fjerner støv fra lyskartene med Blenders egen Denoise-node.
import bpy,sys,glob,os,numpy as np
D=sys.argv[1]; bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
cd=bpy.data.cameras.new("c"); co=bpy.data.objects.new("c",cd); s.collection.objects.link(co); s.camera=co
s.render.engine="CYCLES"; s.cycles.samples=1; s.cycles.use_adaptive_sampling=False; s.cycles.use_denoising=True; s.cycles.denoiser="OPENIMAGEDENOISE"; s.cycles.denoising_input_passes="RGB"; s.cycles.denoising_prefilter="NONE"; s.cycles.pixel_filter_type="BOX"; s.cycles.filter_width=.01; s.render.resolution_percentage=100
# kartet står som en lysende plate foran et rett kamera
cd.type="ORTHO"; cd.ortho_scale=1; co.location=(.5,.5,1); bpy.ops.mesh.primitive_plane_add(size=1,location=(.5,.5,0)); pl=bpy.context.object
mt=bpy.data.materials.new("m"); mt.use_nodes=True; N=mt.node_tree.nodes; N.clear();i=N.new("ShaderNodeTexImage"); i.interpolation="Closest"; e=N.new("ShaderNodeEmission"); o=N.new("ShaderNodeOutputMaterial"); mt.node_tree.links.new(i.outputs[0],e.inputs[0]); mt.node_tree.links.new(e.outputs[0],o.inputs[0]); pl.data.materials.append(mt)
s.render.image_settings.file_format="OPEN_EXR"
for f in sorted(glob.glob(D+"/L-*.npy")):
    a=np.load(f); n=a.shape[0]
    # tomme steder får nabolagets farge, så støvfjerneren ikke drar svart inn over kantene
    m=(a.sum(2)>0); b=a.copy(); w=m.astype(np.float32)
    k=1; P=[(b,w)]
    while k<n:
        b2,w2=P[-1]; h=b2.shape[0]//2
        if h<1: break
        bb=(b2*w2[...,None])[:h*2,:h*2].reshape(h,2,h,2,3).sum((1,3)); ww=w2[:h*2,:h*2].reshape(h,2,h,2).sum((1,3)); P.append((bb/np.maximum(ww,1e-6)[...,None],np.minimum(ww,1))); k*=2
    cur=P[-1][0]
    for b2,w2 in reversed(P[:-1]):
        up=np.repeat(np.repeat(cur,2,0),2,1); q=np.empty_like(b2); q[:]=up[:b2.shape[0],:b2.shape[1]] if up.shape[0]>=b2.shape[0] else np.pad(up,((0,b2.shape[0]-up.shape[0]),(0,b2.shape[1]-up.shape[1]),(0,0)),mode="edge"); cur=q*(1-w2[...,None])+b2*w2[...,None]
    im=bpy.data.images.new("x",n,n,float_buffer=True,alpha=False); im.colorspace_settings.name="Linear Rec.709"; im.pixels.foreach_set(np.concatenate([cur,np.ones((n,n,1),np.float32)],2).astype(np.float32).ravel()); im.update(); i.image=im
    s.render.resolution_x=s.render.resolution_y=n; s.render.filepath="/tmp/ren.exr"; bpy.ops.render.render(write_still=True)
    r=bpy.data.images.load("/tmp/ren.exr"); px=np.empty(n*n*4,np.float32); r.pixels.foreach_get(px); bpy.data.images.remove(r); px=px.reshape(n,n,4)[:,:,:3]; np.save(f.replace("/L-","/R-"),px); print("##",os.path.basename(f),a[m].mean().round(3),px[m].mean().round(3),flush=True)
