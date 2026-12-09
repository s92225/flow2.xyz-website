'use strict';
const assert=require('node:assert/strict');
const {Readable}=require('node:stream');
const test=require('node:test');
const chat=require('../api/dining-rag.js');
const list=require('../api/dining-catalogue.js');
const record=require('../api/dining-record.js');

async function call(handler,{method='GET',url='/',origin='https://flow2.xyz',host='flow2.xyz',body,type='application/json'}={}) {
  const input=body===undefined?null:JSON.stringify(body);
  const req=Object.assign(Readable.from(input?[input]:[]),{method,url,headers:{host,origin,'content-type':type,
    ...(input?{'content-length':String(Buffer.byteLength(input))}:{})}});
  const header=new Map();
  const res={setHeader:(k,v)=>header.set(k.toLowerCase(),v),end(value){this.body=value;}};
  await handler(req,res);
  return {status:res.statusCode,header,body:res.body?JSON.parse(res.body):null};
}

test('public catalogue returns limited pages and records with trading-name provenance',async()=>{
  const a=await call(list,{url:'/api/dining-catalogue?cuisine='+encodeURIComponent('泰國菜')});
  assert.equal(a.status,200);
  assert(a.body.count>18&&a.body.records.length===18);
  const named=a.body.records.find(row=>row.cuisineEvidence?.some(item=>item.source==='fehd-name'));
  assert(named);
  const source=await call(record,{url:'/api/dining-record?id='+named.id});
  assert.equal(source.status,200);
  assert.deepEqual(source.body.cuisineEvidence,named.cuisineEvidence);
  assert.equal((await call(record,{url:'/api/dining-record?id=not-a-record'})).status,404);
});

test('public chat rejects off-site, malformed and oversized requests and returns exact counts',async()=>{
  const params={method:'POST',url:'/api/dining-rag',body:{query:'how many resturants in shatin'}};
  assert.equal((await call(chat,{...params,origin:'https://example.org'})).status,403);
  assert.equal((await call(chat,{...params,host:'example.org',origin:'https://example.org'})).status,403);
  assert.equal((await call(chat,{...params,type:'text/plain'})).status,415);
  assert.equal((await call(chat,{...params,body:{query:'X'.repeat(4100)}})).status,413);
  const result=await call(chat,params);
  assert.equal(result.status,200);
  assert.equal(result.header.get('cache-control'),'no-store');
  assert.equal(result.body.response.rag.status,'counted');
  assert.equal(result.body.response.rag.matched,906);
  assert.equal(result.body.response.rag.sentCount,0);
  assert.equal(result.body.response.rag.interpretation.source,'local');
});
