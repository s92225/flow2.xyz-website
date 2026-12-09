// One-off asset authoring. Operates on the release's original meshopt GLB.
// Usage: node scripts/author-house03-bevels.mjs <meshoptimizer module dir> <source.glb> <dest.glb>
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
const [, ,deps, source, dest]=process.argv;
assert(deps&&source&&dest&&resolve(source)!==resolve(dest),'Supply the preserved source and a distinct destination');
const {MeshoptDecoder,MeshoptEncoder}=await import(pathToFileURL(join(deps,'index.module.js')).href).catch(
 ()=>import(pathToFileURL(join(deps,'index.js')).href));
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready]);
const raw=await readFile(source),jsonEnd=20+raw.readUInt32LE(12);
assert.equal(raw.toString('ascii',0,4),'glTF');
const gltf=JSON.parse(raw.subarray(20,jsonEnd)),bin=raw.subarray(jsonEnd+8,jsonEnd+8+gltf.buffers[0].byteLength);
const settings={M_SmokedBronzeFrames:{boost:1.48,offset:.0125},M_TrimSatin:{boost:1.42,offset:.009}};
const pieces=new Map(), decoded=new Map();
const compression='EXT_meshopt_compression';
function unpack(i){
 if(!decoded.has(i)){
  const spec=gltf.bufferViews[i].extensions[compression],v=new Uint8Array(spec.byteStride*spec.count);
  MeshoptDecoder.decodeGltfBuffer(v,spec.count,spec.byteStride,bin.subarray(spec.byteOffset,spec.byteOffset+spec.byteLength),spec.mode,spec.filter);
  decoded.set(i,new DataView(v.buffer));
 }
 return decoded.get(i);
}
const offsetOf=a=>a.byteOffset||0;
const changed=new Set();
for(const n of gltf.nodes)for(const p of gltf.meshes[n.mesh]?.primitives||[]){
 const material=gltf.materials[p.material].name,settingsForPart=settings[material];
 if(!settingsForPart)continue;
 const scale=n.scale?.[0],ap=gltf.accessors[p.attributes.POSITION],ai=gltf.accessors[p.indices];
 assert(scale>0&&n.scale.every(s=>s===scale)&&ap.componentType===5123&&!ap.normalized&&ai.componentType===5123);
 const stride=gltf.bufferViews[ap.bufferView].byteStride;
 const pos=unpack(ap.bufferView),ind=unpack(ai.bufferView);
 const at=(i,a)=>offsetOf(ap)+i*stride+a*2,read=(i,a)=>pos.getUint16(at(i,a),true);
 const parent=Uint32Array.from({length:ap.count},(_,i)=>i),corners=new Map(),clusters=new Map();
 const find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}return i};
 const connect=(a,b)=>{parent[find(a)]=find(b)};
 for(let i=0;i<ap.count;i++){
  const k=[read(i,0),read(i,1),read(i,2)].join(',');
  if(corners.has(k))connect(i,corners.get(k));else corners.set(k,i);
 }
 for(let i=0;i<ai.count*2;i+=6){
  const a=ind.getUint16(offsetOf(ai)+i,true);
  connect(a,ind.getUint16(offsetOf(ai)+i+2,true));connect(a,ind.getUint16(offsetOf(ai)+i+4,true));
 }
 for(let i=0;i<ap.count;i++){const k=find(i);if(!clusters.has(k))clusters.set(k,[]);clusters.get(k).push(i)}
 for(const group of clusters.values()){
  if(group.length!==96)continue; // only authored isolated rounded boxes
  const axes=[0,1,2].map(a=>{
   const coords=group.map(i=>read(i,a)),lo=Math.min(...coords),hi=Math.max(...coords);
   const inset=Math.max(...coords.map(v=>Math.min(v-lo,hi-v)));
   return {lo,hi,inset};
  });
  if(axes.some(a=>a.inset===0||a.inset*scale>settingsForPart.offset))continue;
  const factor=Math.min(settingsForPart.boost,...axes.map(({lo,hi,inset})=>.245*(hi-lo)/inset));
  if(factor<=1.07)continue;
  for(const i of group)for(let a=0;a<3;a++){
   const {lo,hi}=axes[a],v=read(i,a);
   const edge=(v-lo<hi-v?lo:hi),moved=edge+Math.round((v-edge)*factor);
   assert(moved>=lo&&moved<=hi);
   pos.setUint16(at(i,a),moved,true);
  }
  changed.add(ap.bufferView);
  pieces.set(material,(pieces.get(material)||0)+1);
 }
}
assert(changed.size===1&&pieces.get('M_SmokedBronzeFrames')===32&&pieces.get('M_TrimSatin')>=40);
const [view]=changed, data=unpack(view), spec=gltf.bufferViews[view].extensions[compression];
const packed=Buffer.from(MeshoptEncoder.encodeGltfBuffer(new Uint8Array(data.buffer),spec.count,spec.byteStride,'ATTRIBUTES',0));
const start=spec.byteOffset,end=start+spec.byteLength,extra=(4-(packed.length-spec.byteLength)%4)%4;
const delta=packed.length+extra-spec.byteLength;
for(const b of gltf.bufferViews)for(const point of [b,b.extensions?.[compression]]){
 if(point?.buffer===0&&point!==spec&&point.byteOffset>=end)point.byteOffset+=delta;
}
spec.byteLength=packed.length;
const contents=Buffer.concat([bin.subarray(0,start),packed,Buffer.alloc(extra),bin.subarray(end)]);
gltf.buffers[0].byteLength=contents.length;
function chunk(bytes,tag,pad=0){
 const aligned=(bytes.length+3)&~3,head=Buffer.alloc(8);
 head.writeUInt32LE(aligned);head.write(tag,4);
 return Buffer.concat([head,bytes,Buffer.alloc(aligned-bytes.length,pad)]);
}
const payload=Buffer.concat([chunk(Buffer.from(JSON.stringify(gltf)),'JSON',0x20),chunk(contents,'BIN\0')]);
const file=Buffer.from(raw.subarray(0,12));file.writeUInt32LE(payload.length+12,8);
await writeFile(dest,Buffer.concat([file,payload]));
console.log(Object.fromEntries(pieces),'bytes:',raw.length,'→',payload.length+12);
