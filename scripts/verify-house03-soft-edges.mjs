import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {pathToFileURL} from 'node:url';
const {Browser,sleep}=await import(pathToFileURL(process.env.CDP_MODULE||join(homedir(),'.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs')));
const [old,now,proof]=process.argv.slice(2);
assert(old&&now&&proof,'Supply baseline URL, preview URL and screenshot directory');
await mkdir(proof,{recursive:true});
const app='/demo/architect-studio/showroom/?lang=zh&room=sitting';
const b=await Browser.launch();
async function wait(p,expression){
 for(let i=0;i<210;i++){
  if(await p.eval(expression))return;
  await sleep(160);
 }
 throw new Error(expression+' '+JSON.stringify(await p.eval(()=>({state:{...room.dataset},loading:document.querySelector('#load')?.textContent})))+' '+p.consoleErrors);
}
function errors(p){
 const collected=[];
 const off=b.on(p.sessionId,'Runtime.consoleAPICalled',e=>{
  if(['error','warning'].includes(e.type))collected.push(e.args.map(x=>x.description??x.value).join(' '));
 });
 return ()=>{off();assert.deepEqual(collected.filter(s=>/Shader Error|not valid|WebGL context lost|House showroom|Garden planting is not|cannot parse/i.test(s)),[]);assert.deepEqual(p.consoleErrors,[])};
}
async function attach(p){
 await p.eval(async()=>{
  const T=await import('three'),previous=T.Mesh.prototype.onBeforeRender;
  T.Mesh.prototype.onBeforeRender=function(r,s,c,...args){
   if(s.isScene&&c.isPerspectiveCamera&&!r.getRenderTarget()){
    T.Mesh.prototype.onBeforeRender=previous;
    window.fittedGround=()=>!!s.getObjectByName('House / ground');
    window.sampleScene=()=>{
     let leaves=0,profiles=0;
     s.traverse(o=>{
      if(o.material?.map&&o.material.alphaTest>0){
       leaves+=(o.geometry.index.count/3)*(o.isInstancedMesh?o.count:1);
       if(o.material.customProgramCacheKey()==='house03-distance-foliage')profiles++;
      }
     });
     // A quality change invalidates the cached shadow map. Measure the next
     // steady view, not that one-off shadow redraw.
     r.render(s,c);
     const render=r.render;let passes=0;r.render=function(...all){passes++;return render.apply(r,all)};
     try{r.render(s,c)}finally{r.render=render}
     const gl=r.getContext(),{width,height}=gl.canvas;
     return {pixels:width*height,msaa:gl.getContextAttributes().antialias,samples:gl.getParameter(gl.SAMPLES),
      calls:r.info.render.calls,triangles:r.info.render.triangles,drawPasses:passes,leaves,profiles};
    };
   }
   return previous.call(this,r,s,c,...args);
  };
  window.dispatchEvent(new Event('model-material-ready'));
 });
 await wait(p,'!!window.sampleScene');
}
async function model({name,mobile=false,width=1320,height=870,dsf=1}){
 const p=await b.newPage({width,height,dsf,mobile,reducedMotion:true});
 const finishErrors=errors(p);
 let baseline;
 for(const [revision,url] of [['before',old],['after',now]]){
  await p.send('Page.addScriptToEvaluateOnNewDocument',{source:`new MutationObserver((_,mo)=>{
    if(document.querySelector('#room')?.dataset.ready==='true'){
     window.beforeInteraction=performance.getEntriesByType('resource').map(e=>({file:new URL(e.name).pathname,bytes:e.encodedBodySize}));
     mo.disconnect();
    }
   }).observe(document,{attributes:true,subtree:true,attributeFilter:['data-ready']});`});
  await p.goto(url+app);
  await wait(p,'room.dataset.ready==="true"&&room.dataset.zone==="sitting"');
  await wait(p,'performance.getEntriesByType("resource").some(r=>r.name.endsWith("leaf-sprays.webp"))');
  await attach(p);
  await wait(p,'fittedGround()');
  // Compare the same initial Auto tier, not whichever adaptive rung the
  // headless GPU reached while the cutout shaders first compiled.
  await p.eval(()=>{
   const select=document.querySelector('#resolution');
   for(const value of ['smooth','auto']){select.value=value;select.dispatchEvent(new Event('change'))}
  });
  const stats=await p.eval('sampleScene()');
  assert.equal(stats.drawPasses,1);
  const incoming=await p.eval('beforeInteraction.filter(x=>x.file.endsWith(".glb")).reduce((n,x)=>n+x.bytes,0)');
  console.log(name,revision,{...stats,glbBeforeInteraction:incoming});
  if(!baseline)baseline={stats,incoming};
  else{
   assert(stats.profiles>0&&stats.pixels===baseline.stats.pixels);
   assert(incoming>0&&incoming-baseline.incoming<2500);
   if(mobile){
    assert(!stats.msaa&&stats.pixels<=650000);
    assert(stats.calls===baseline.stats.calls&&stats.leaves<baseline.stats.leaves*.82);
    assert(stats.triangles<baseline.stats.triangles);
   }else assert(stats.msaa&&stats.samples>=2&&stats.leaves===baseline.stats.leaves);
  }
  await p.screenshot({path:join(proof,name+'-'+revision+'.png'),format:'png'});
 }
 const yaw=await p.eval('+room.dataset.yaw'),x=Math.round(width*.45),y=Math.round(height*.43);
 if(mobile){
  const touch=(type,xx)=>p.send('Input.dispatchTouchEvent',{type,touchPoints:xx===null?[]:[{x:xx,y}]});
  await touch('touchStart',x);await touch('touchMove',x+30);await touch('touchMove',x+60);await touch('touchEnd',null);
 }else{
  const mouse=(type,xx,buttons)=>p.send('Input.dispatchMouseEvent',{type,x:xx,y,button:type==='mouseMoved'?'none':'left',buttons,clickCount:1});
  await mouse('mousePressed',x,1);await mouse('mouseMoved',x+32,1);await mouse('mouseMoved',x+74,1);await mouse('mouseReleased',x+74,0);
 }
 await wait(p,'Math.abs(+room.dataset.yaw-('+yaw+'))>.10');
 if(mobile){
  const auto=await p.eval('room.width*room.height');
  await p.eval(()=>{help.click();const m=document.querySelector('#resolution');m.value='smooth';m.dispatchEvent(new Event('change'))});
  assert(await p.eval('room.dataset.resolution==="smooth"&&room.width*room.height<'+auto));
 }
 finishErrors();await p.close();
}
try{
 for(const vp of [{name:'desktop'},{name:'phone',width:390,height:844,dsf:3,mobile:true},{name:'tablet',width:1024,height:768,dsf:2,mobile:true}])if(!process.argv.includes('--home-only'))await model(vp);
 for(const width of [1320,390]){
  const p=await b.newPage({width,height:850,mobile:width===390,reducedMotion:true});
  await p.goto(now+'/#services');
  await wait(p,'document.querySelector("#services-title")?.textContent==="網站與業務系統"&&document.querySelectorAll("#service-grid .demo-launch").length===6');
  await p.eval(()=>document.getElementById('services-title').scrollIntoView({block:'center'}));
  assert(await p.eval('document.documentElement.scrollWidth===innerWidth'));
  await p.screenshot({path:join(proof,'heading-'+width+'.png'),format:'png'});
  await p.eval(()=>document.querySelector('[data-language]').click());
  await wait(p,'document.querySelector("#services-title").textContent==="Websites & business systems"&&document.querySelector("#services [data-copy$=body]").textContent.includes("CRM")');
  await p.close();
 }
 console.log('PASS: bilingual home and six demo links.'+(process.argv.includes('--home-only')?'':' Also: real scene, desktop MSAA, compact single-pass, mouse, touch and Smooth.'));
}finally{await b.close()}
