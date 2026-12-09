import assert from 'node:assert/strict';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {pathToFileURL} from 'node:url';
const {Browser,sleep}=await import(pathToFileURL(process.env.CDP_MODULE||join(homedir(),'.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs')));
const [preview,baseline]=process.argv.slice(2);
assert(preview&&baseline,'Pass preview and baseline origins');
const route='/demo/architect-studio/showroom/?lang=zh&room=foyer';
const browser=await Browser.launch();
async function wait(page,check,limit=45000){
 const until=Date.now()+limit;
 while(Date.now()<until){if(await page.eval(check))return;await sleep(100)}
 throw Error(check+' '+JSON.stringify(await page.eval(()=>({...room.dataset,notice:document.querySelector('#notice').textContent}))));
}
const select=(p,f,id,jump=false)=>p.eval(({f,id,jump})=>{
 document.getElementById('index-open').click();
 document.querySelectorAll('#floor-tabs button')[f].click();
 document.getElementById('travel').value=jump?'jump':'walk';
 document.querySelector('[data-place="'+id+'"]').click();
},{f,id,jump});
const key=(p,type,code,num)=>p.send('Input.dispatchKeyEvent',{type,code,key:code,windowsVirtualKeyCode:num});
async function inspect(p){
 await p.eval(async()=>{
  const T=await import('three'),original=T.Mesh.prototype.onBeforeRender;
  T.Mesh.prototype.onBeforeRender=function(r,s,c,...args){
   if(s.isScene&&c.isPerspectiveCamera&&!r.getRenderTarget()){
    window.house=s;
    T.Mesh.prototype.onBeforeRender=original;
   }
   return original.call(this,r,s,c,...args);
  };
  window.dispatchEvent(new Event('model-material-ready'));
 });
 await wait(p,'!!window.house');
}
async function lab(){
 const p=await browser.newPage({width:820,height:640,mobile:true,dsf:1,reducedMotion:true});
 const held=new Map(),observed=[],problems=[];
 browser.on(p.sessionId,'Runtime.consoleAPICalled',e=>{
  if(e.type==='error')problems.push(e.args.map(a=>a.description??a.value).join(' '));
 });
 browser.on(p.sessionId,'Fetch.requestPaused',e=>{
  const file=new URL(e.request.url).pathname.split('/').pop();
  held.set(file,e.requestId);observed.push(file);
 });
 await p.send('Fetch.enable',{patterns:[{urlPattern:'*/assets/first.glb'},{urlPattern:'*/assets/second.glb'}]});
 await p.send('Page.addScriptToEvaluateOnNewDocument',{source:`
  window.routeJobs=0;
  const WorkerBase=Worker;
  window.Worker=class extends WorkerBase{
   postMessage(message,...args){
    if(message?.from&&message?.to)routeJobs++;
    return super.postMessage(message,...args)
   }
  };
 `});
 await p.goto(preview+route);
 await wait(p,'room.dataset.ready==="true"&&room.dataset.zone==="foyer"');
 await inspect(p);
 // A real catalog file is paused at the network layer. Stairs are still part
 // of the walkable shell, and the camera shouldn't wait for the download.
 await key(p,'keyDown','KeyW',87);
 await wait(p,'room.dataset.layer==="1"&&+room.dataset.y>2.24');
 await key(p,'keyUp','KeyW',87);
 assert(held.has('first.glb')&&!held.has('second.glb'));
 const oldYaw=await p.eval('+room.dataset.yaw');
 const touch=(type,x)=>p.send('Input.dispatchTouchEvent',{type,touchPoints:x===null?[]:[{x,y:298}]});
 await touch('touchStart',402);await touch('touchMove',442);await touch('touchMove',486);await touch('touchEnd',null);
 await wait(p,'Math.abs(+room.dataset.yaw-('+oldYaw+'))>.2');
 assert(!await p.eval(()=>!!house.getObjectByName('House / first')));
 const clock=Date.now();
 await select(p,1,'landing1');
 await wait(p,'room.dataset.zone==="landing1"&&room.dataset.walk==="idle"&&room.dataset.layer==="2"');
 assert(await p.eval('routeJobs>0'),'guided stair route used the background planner');
 const landingMs=Date.now()-clock;
 assert(held.has('first.glb')&&!held.has('second.glb'));
 console.log('PASS: manual stair and guided walk to landing with 1/F file still blocked; touch look works. Landing path lab ms:',landingMs);

 await select(p,1,'family');
 await wait(p,'document.querySelector("#notice").textContent.includes("正在準備前面")');
 await sleep(2600);
 assert(await p.eval('document.querySelector("#notice").textContent.includes("正在準備前面")'));
 assert.equal(await p.eval('room.dataset.zone'),'landing1');
 await p.send('Fetch.continueRequest',{requestId:held.get('first.glb')});
 held.delete('first.glb');
 await wait(p,'room.dataset.zone==="family"&&room.dataset.walk==="idle"');
 assert(!observed.includes('second.glb'));
 assert(await p.eval(()=>house.getObjectByName('House / first')?.visible===true));
 console.log('PASS: 1/F furnished room admits visitor when its own assets are ready; 2/F was not requested.');
 assert.deepEqual(problems.filter(s=>!/favicon|404/i.test(s)),[]);
 assert.deepEqual(p.consoleErrors,[]);
 await p.close();
}
async function prior(){
 const p=await browser.newPage({width:820,height:640,mobile:true,dsf:1,reducedMotion:true});
 const stalled=[];
 browser.on(p.sessionId,'Fetch.requestPaused',e=>stalled.push(new URL(e.request.url).pathname.split('/').pop()));
 await p.send('Fetch.enable',{patterns:[{urlPattern:'*/assets/first.glb'},{urlPattern:'*/assets/second.glb'}]});
 await p.goto(baseline+route);
 await wait(p,'room.dataset.ready==="true"');
 const started=Date.now();
 await select(p,1,'landing1');
 await wait(p,'document.querySelector("#notice").textContent.includes("正在準備樓層")');
 assert.equal(await p.eval('room.dataset.layer'),'0');
 await sleep(850);
 assert(stalled.includes('first.glb')&&stalled.includes('second.glb'));
 assert.equal(await p.eval('room.dataset.zone'),'foyer');
 console.log('BASELINE: still at G/F with both upper floors requested after',Date.now()-started,'ms under the same file block.');
 await p.close();
}
async function direct(){
 const p=await browser.newPage({width:960,height:660,reducedMotion:true});
 const urls=[];
 browser.on(p.sessionId,'Network.requestWillBeSent',e=>urls.push(e.request.url));
 await p.send('Network.enable');
 await p.goto(preview+route.replace('room=foyer','room=mainBath'));
 await wait(p,'room.dataset.ready==="true"&&room.dataset.zone==="mainBath"');
 const wings=urls.filter(u=>/\/assets\/(first|ground|second)\.glb$/.test(u)).map(u=>u.split('/').pop());
 assert.deepEqual(wings,['second.glb']);
 assert.deepEqual(p.consoleErrors,[]);
 console.log('PASS: direct 2/F bathroom streams only the second-floor furnishings.');
 await p.close();
}
try{await prior();await lab();await direct()}finally{await browser.close()}
