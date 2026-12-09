// Reuse the authored meshes and the existing lighting rig. The satin and
// bronze edge profiles are part of the GLB, not a rounded overlay.
export function softenJoinery(root){
 const seen=new Set();
 root.traverse(o=>{
  if(!o.isMesh)return;
  const m=o.material;
  if(!m?.isMeshStandardMaterial||seen.has(m))return;
  seen.add(m);
  switch(m.name){
   case 'M_SmokedBronzeFrames':
   case 'M_GDN_Bronze':
   case 'UP_BlackenedBronze':
    m.roughness=Math.max(.50,m.roughness);m.metalness=Math.min(.48,m.metalness);break;
   case 'M_TrimSatin':
    m.roughness=Math.max(.74,m.roughness);m.color.multiplyScalar(.93);break;
  }
 });
}

// Filter only cutout foliage in its existing opaque draw. Distance biases
// the same lookup to a softer mip; gentle haze lets crowns recede without
// blurring the window frame, the room or the walkable foreground.
export function softenLandscape(root){
 const seen=new Set();
 root.traverse(o=>{
  const m=o.material;
  if(!m?.map||m.alphaTest<=0||seen.has(m))return;
  seen.add(m);
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying float vLeafDepth;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    vLeafDepth = -mvPosition.z;`);
   shader.fragmentShader='varying float vLeafDepth;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
     float leafDistance = smoothstep(4.2, 17.0, vLeafDepth);
     vec4 leaf = texture2D(map, vMapUv, leafDistance * 2.0);
     diffuseColor *= leaf;`)
    .replace('#include <opaque_fragment>',`
     float mist = smoothstep(6.0, 23.0, vLeafDepth);
     outgoingLight = mix(outgoingLight, vec3(.20,.24,.23), .23 * mist);
     #include <opaque_fragment>`);
  };
  m.customProgramCacheKey=()=> 'house03-distance-foliage';
 });
}
