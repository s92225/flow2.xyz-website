'use strict';

const { AsyncLocalStorage }=require('node:async_hooks');
const { publicCatalogue, reply }=require('../server/dining-public.cjs');
const { deepseekGenerator, deepseekInterpreter }=require('../server/dining-rag.cjs');
const { createMastraRag }=require('../server/dining-mastra.cjs');

const context=new AsyncLocalStorage();
const allowedHosts=new Set(['flow2.xyz',process.env.VERCEL_URL,process.env.VERCEL_BRANCH_URL].filter(Boolean));
const quotaId='flow2-dining-ai';
const quotaKey='flow2-public-dining-shared';
const maxBody=4096;
let answer;

async function admit(request) {
  if(process.env.NODE_ENV!=='production'||!process.env.RATE_LIMIT_SECRET)return false;
  try {
    const {checkRateLimit}=await import('@vercel/firewall');
    const gate=await checkRateLimit(quotaId,{request,rateLimitKey:quotaKey,timeout:1400});
    return gate?.rateLimited===false&&!gate.error;
  } catch {return false;}
}

function guard(fn) {
  return async payload=>{
    const frame=context.getStore();
    if(!frame)throw Error('model_not_admitted');
    frame.verdict??=admit(frame.request);
    if(!await frame.verdict)throw Object.assign(Error('model_not_admitted'),{providerStatus:429});
    return fn(payload);
  };
}

async function parse(req) {
  if(req.body!==undefined){
    const supplied=req.body;
    if(Buffer.isBuffer(supplied)||typeof supplied==='string'){
      if(Buffer.byteLength(supplied)>maxBody)throw Error('body_too_large');
      return JSON.parse(supplied.toString());
    }
    if(Buffer.byteLength(JSON.stringify(supplied))>maxBody)throw Error('body_too_large');
    return supplied;
  }
  const chunks=[];
  let bytes=0;
  for await(const chunk of req){
    bytes+=Buffer.byteLength(chunk);
    if(bytes>maxBody)throw Error('body_too_large');
    chunks.push(Buffer.from(chunk));
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

module.exports=async (req,res)=>{
  if(req.method!=='POST'){res.setHeader('Allow','POST');return reply(res,405,{error:'method'});}
  const host=req.headers.host;
  if(!allowedHosts.has(host)||req.headers.origin!=='https://'+host||req.headers['sec-fetch-site']==='cross-site')return reply(res,403,{error:'origin'});
  if(req.headers['content-type']?.split(';')[0].trim()!=='application/json')return reply(res,415,{error:'type'});
  const declared=Number(req.headers['content-length']);
  if(!Number.isInteger(declared)||declared<1||declared>maxBody)return reply(res,413,{error:'size'});
  let payload;
  try{payload=await parse(req);}catch{return reply(res,400,{error:'input'});}
  const query=typeof payload?.query==='string'?payload.query.trim():'';
  if(!query||query.length>300)return reply(res,400,{error:'input'});
  try {
    const {catalogue,byId}=publicCatalogue();
    const key=process.env.FLOW2_DINING_DEEPSEEK_KEY;
    // Vercel's Node loader does not support CJS require() of the ESM locale dependencies.
    answer??=import('@mastra/core/workflows').then(engine=>createMastraRag(catalogue,{
      generate:key?guard(deepseekGenerator(key)):undefined,
      requestPlan:key?guard(deepseekInterpreter(key)):undefined,maxCalls:10000,maxPlans:10000,
    },engine));
    const run=await answer;
    const previousSources=Array.isArray(payload.previousSources)?payload.previousSources.slice(0,4).map(id=>typeof id==='string'&&byId.has(id)?id:''):[];
    // Every deployment URL uses the same project rule and bucket; preview aliases may be login-protected.
    const headers=new Headers({host:'flow2.xyz'});
    for(const name of ['x-real-ip','x-forwarded-for'])if(typeof req.headers[name]==='string')headers.set(name,req.headers[name]);
    const request=new Request('https://'+host+'/api/dining-rag',{method:'POST',headers});
    return await context.run({request},async()=>reply(res,200,await run({query,previous:payload.previous,previousSources,preset:payload.preset===true})));
  } catch {return reply(res,500,{error:'dining_unavailable'});}
};
