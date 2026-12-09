// The first non-straight walk builds a house-wide collision grid. Keep that
// computation separate from pointer input and painting. Straight walks and
// manual movement still use the same original collision checks on the page.
export function routePlanner(navigation,fit,boxes){
 let worker,next=0,unavailable=false;
 const pending=new Map();
 function disable(){
  unavailable=true;worker?.terminate();worker=null;
  for(const done of pending.values())done(undefined);
  pending.clear();
 }
 function open(){
  if(worker||unavailable)return;
  try{
   worker=new Worker(new URL('./navigation-worker.js',import.meta.url),{type:'module'});
   worker.onmessage=({data:{id,path,failed}})=>{pending.get(id)?.(failed?undefined:path);pending.delete(id)};
   worker.onerror=disable;worker.onmessageerror=disable;
   worker.postMessage({fit,boxes});
  }catch{disable()}
 }
 return async (from,to,door,current)=>{
  if(!navigation.inside(to.l,to.x,to.z,door))return null;
  if(navigation.line(from,to,door))return [to];
  open();
  if(!worker)return current()?navigation.path(from,to,door):null;
  const id=++next;
  const path=await new Promise(resolve=>{
   const timeout=setTimeout(disable,8000);
   pending.set(id,result=>{clearTimeout(timeout);resolve(result)});
   try{worker.postMessage({id,from,to,open:door})}catch{disable()}
  });
  if(!current())return null;
  return path===undefined?navigation.path(from,to,door):path;
 };
}
