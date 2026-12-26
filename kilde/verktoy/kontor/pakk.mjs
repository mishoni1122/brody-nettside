import {Document,NodeIO,Accessor} from "@gltf-transform/core"
import {EXTMeshoptCompression,KHRMeshQuantization} from "@gltf-transform/extensions"
import {reorder,quantize} from "@gltf-transform/functions"
import {MeshoptEncoder} from "meshoptimizer"
import fs from "fs"
const [D,ut]=process.argv.slice(2); await MeshoptEncoder.ready
const doc=new Document(), buf=doc.createBuffer(), scene=doc.createScene(), mats={}
for(const f of fs.readdirSync(D).filter(f=>/^[VLE]-.*json$/.test(f)).sort()){
  const name=f.slice(0,-5), node=doc.createNode(name), mesh=doc.createMesh(name); node.setMesh(mesh); scene.addChild(node)
  for(const p of JSON.parse(fs.readFileSync(`${D}/${f}`))){
    const v=new Float32Array(fs.readFileSync(`${D}/${p.fil}.v`).buffer.slice(0)), idx=new Uint32Array(new Uint8Array(fs.readFileSync(`${D}/${p.fil}.i`)).buffer)
    const F=p.felt, n=p.n, src=new Float32Array(new Uint8Array(fs.readFileSync(`${D}/${p.fil}.v`)).buffer)
    const pos=new Float32Array(n*3), nor=new Float32Array(n*3), uv=new Float32Array(n*2), lys=new Uint8Array(n*4), uv1=new Float32Array(n*2)
    for(let i=0;i<n;i++){ const s=src.subarray(i*F,i*F+F)
      pos.set([s[0],s[2],-s[1]],i*3); const l=Math.hypot(s[3],s[4],s[5])||1; nor.set([s[3]/l,s[5]/l,-s[4]/l],i*3); uv.set([s[6],1-s[7]],i*2)
      if(name[0]=="L") uv1.set([s[8],1-s[9]],i*2)
      if(name[0]=="V") for(let k=0;k<3;k++) lys[i*4+k]=Math.round(255*Math.sqrt(Math.min(1,Math.max(0,s[8+k])/6))) }
    const a=(t,arr,nn=false)=>doc.createAccessor().setType(t).setArray(arr).setNormalized(nn).setBuffer(buf)
    const pr=doc.createPrimitive().setIndices(a("SCALAR",idx)).setAttribute("POSITION",a("VEC3",pos)).setAttribute("NORMAL",a("VEC3",nor)).setAttribute("TEXCOORD_0",a("VEC2",uv)).setMaterial(mats[p.mat]??=doc.createMaterial(p.mat))
    if(name[0]=="L") pr.setAttribute("TEXCOORD_1",a("VEC2",uv1)); if(name[0]=="V") pr.setAttribute("_LYS",a("VEC4",lys,true)); mesh.addPrimitive(pr)
  }}
await doc.transform(reorder({encoder:MeshoptEncoder}),quantize({quantizePosition:14,quantizeNormal:8,quantizeTexcoord:12,pattern:/^(POSITION|NORMAL)$/,quantizationVolume:"scene"}))
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE})
await new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({"meshopt.encoder":MeshoptEncoder}).write(ut,doc)
