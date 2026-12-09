'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../site/data/dining/catalogue.json');
const {retrieve,createRag,validateGeneration,deepseekGenerator} = require('../server/dining-rag.cjs');
const compare = '比較尖沙咀同觀塘嘅日本菜，列出地址同來源';

test('compares two districts without loosening the cuisine filter',()=>{
  const result=retrieve(compare,{},true,C);
  assert.deepEqual(result.cards.map(c=>[c.name,c.district,c.cuisine]),[
    ['一喜日本料理','尖沙咀','日本菜'],['御品千之味','觀塘','日本菜'],
  ]);
  assert.equal(result.matched,2);
});
test('retrieves only up to five records even for a broad query',()=>{
  const result=retrieve('中環有咩餐廳？',{},false,C);
  assert.equal(result.matched,30);
  assert.equal(result.cards.length,5);
});

test('sends only the question and the retrieved public evidence to DeepSeek',async()=>{
  let received;
  const fake = async(url,request)=>{
    assert.equal(url,'https://api.deepseek.com/chat/completions');
    assert.equal(request.redirect,'error');
    received=JSON.parse(request.body);
    return {ok:true,json:async()=>({model:'deepseek-flash',usage:{prompt_tokens:400,completion_tokens:36},
      choices:[{finish_reason:'stop',message:{content:JSON.stringify({lead:'可以比較 [1] 同 [2]。',refs:[1,2]})}}]})};
  };
  const answer=createRag(C,{generate:deepseekGenerator('fake',fake)});
  const {response}=await answer({query:compare,previous:{district:'旺角',unknownField:'not sent'},preset:true});
  const data=JSON.parse(received.messages[1].content);
  assert.equal(data.question,compare);
  assert(!JSON.stringify(data).includes('not sent'));
  assert.deepEqual(data.evidence.map(card=>card.name),['一喜日本料理','御品千之味']);
  assert(data.evidence.every(card=>!card.id&&card.address));
  assert.equal(response.rag.status,'generated');
  assert.equal(response.rag.sentCount,2);
  assert.deepEqual(response.rag.usage,{input:400,output:36});
  assert.deepEqual(response.sources,response.rag.evidence.map(record=>record.id));
});

test('does not call the model for unverifiable or out-of-scope questions',async()=>{
  let calls=0;
  const answer=createRag(C,{generate:async()=>{calls++;throw Error('unexpected');}});
  for (const query of ['深水埗日本菜','邊間壽司冇花生過敏？','而家尖沙咀邊間日本菜有位訂枱？','有冇評分？','今日天氣點？']){
    const {response}=await answer({query});
    assert.equal(response.rag.status,'no_evidence',query);
    assert.equal(response.rag.sentCount,0,query);
    assert.deepEqual(response.sources,[]);
  }
  assert.equal(calls,0);
});
test('does not publish invalid citations or losing one side of a comparison',async()=>{
  const {cards,groups}=retrieve(compare,{},false,C);
  assert.throws(()=>validateGeneration('{"lead":"可以比較 [1] 同 [99]。","refs":[1,99]}',cards,groups),/invalid_refs/);
  assert.throws(()=>validateGeneration('{"lead":"睇吓 [1]。","refs":[1]}',cards,groups),/missing_group/);
  const answer=createRag(C,{generate:async()=>({raw:'{"lead":"睇吓 [99]。","refs":[99]}',model:'deepseek-flash'})});
  const {response}=await answer({query:compare});
  assert.equal(response.rag.status,'local_fallback');
  assert.equal(response.rag.cause,'validation');
  assert.doesNotMatch(response.text,/\[99\]/);
  assert.equal(response.sources.length,2);
});
test('caps paid calls per preview process and recovers from provider failure',async()=>{
  let calls=0;
  const answer=createRag(C,{maxCalls:1,generate:async()=>{calls++;throw Object.assign(Error('upstream'),{providerStatus:429});}});
  assert.equal((await answer({query:'尖沙咀日本菜'})).response.rag.cause,'rate_limited');
  assert.equal((await answer({query:'尖沙咀日本菜'})).response.rag.cause,'limit');
  assert.equal(calls,1);
});


test('counts all licence records for the requested district without calling DeepSeek',async()=>{
  const districts=['沙田區','大埔區'];
  const hk={
    metadata:{...C.metadata,coverage:'hong-kong',districts,lookupAreas:[
      {name:'沙田區',kind:'district',aliases:['沙田區','sha tin district','shatin district']},
      {name:'沙田',kind:'locality',aliases:['沙田','sha tin','shatin']},
      {name:'大埔區',kind:'district',aliases:['大埔區','tai po district','大埔','tai po']},
    ]},
    restaurants:C.restaurants.slice(0,12).map((row,index)=>({...row,
      district:index<8?'沙田區':'大埔區',localities:index<5?['沙田']:[],cuisines:['日本菜'],
    })),
  };
  let calls=0;
  const answer=createRag(hk,{generate:async()=>{calls++;throw Error('count must not call the model');}});
  for (const [query,expected] of [
    ['how many resturants in shatin',[['沙田區',8]]],
    ['沙田區有幾多間餐廳？',[['沙田區',8]]],
    ['How many restaurants in Sha Tin locality?',[['沙田',5]]],
    ['How many restaurants are there in Sha Tin and Tai Po?',[['沙田區',8],['大埔區',4]]],
    ['How many restaurants in Hong Kong?',[['',12]]],
  ]){
    const {response}=await answer({query,previous:{district:'大埔區',cuisine:'日本菜'}});
    assert.equal(response.rag.status,'counted',query);
    assert.equal(response.rag.sentCount,0,query);
    assert.equal(response.rag.contextCount,0,query);
    assert.equal(response.rag.model,null,query);
    assert.deepEqual(response.rag.filters.map(({district,count})=>[district,count]),expected,query);
    assert(response.rag.filters.every(filter=>filter.cuisine===''),query);
    assert.equal(response.rag.matched,expected.reduce((total,[,count])=>total+count,0),query);
    assert.equal(response.rag.source,hk.metadata.sourceUrls.fehd,query);
    assert.deepEqual(response.sources,[],query);
  }
  for (const query of ['how many restaurants are open in shatin','how many restaurants are open today in shatin',
      'how many restaurants in San Francisco','how many people are in shatin','how many restaurants serve omakase in shatin']){
    const {response}=await answer({query});
    assert.equal(response.rag.status,'no_evidence',query);
    assert.equal(response.rag.sentCount,0,query);
  }
  assert.equal(calls,0);
});
