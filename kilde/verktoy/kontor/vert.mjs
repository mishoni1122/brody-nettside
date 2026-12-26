// bruk: node vert.mjs <raa.glb> <ut.glb>
import {NodeIO} from "@gltf-transform/core"
import {EXTMeshoptCompression,KHRMeshQuantization} from "@gltf-transform/extensions"
import {reorder,quantize,resample,prune,dedup} from "@gltf-transform/functions"
import {MeshoptEncoder} from "meshoptimizer"
const [inn,ut]=process.argv.slice(2); await MeshoptEncoder.ready
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({"meshopt.encoder":MeshoptEncoder})
const d=await io.read(inn)
const FJES=/Eye|Mouth|Jaw|Lip|lip|Tongue|Masseter|Caninus|Cheek|Nose/
for(const a of d.getRoot().listAnimations()) for(const c of a.listChannels()) if(c.getTargetPath()=="scale"||FJES.test(c.getTargetNode().getName())||(c.getTargetPath()=="translation"&&!/Pelvis/.test(c.getTargetNode().getName()))) c.dispose()
for(const m of d.getRoot().listMeshes()) for(const p of m.listPrimitives()) p.setAttribute("COLOR_0",null)
await d.transform(resample(),prune({keepLeaves:true,keepAttributes:true}),dedup({propertyTypes:["Accessor"]}),reorder({encoder:MeshoptEncoder}),quantize({quantizePosition:14,quantizeNormal:8,quantizeTexcoord:12}))
d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE})
await io.write(ut,d); for(const m of d.getRoot().listMeshes()) console.log(m.getName(),m.listPrimitives().map(p=>p.getMaterial().getName()+" "+p.getAttribute("POSITION").getCount()+" "+p.listTargets().length),JSON.stringify(m.getExtras()).slice(0,200)); console.log(d.getRoot().listAnimations().map(a=>a.getName()+":"+a.listChannels().length).join(" "))
