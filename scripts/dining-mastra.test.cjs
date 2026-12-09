'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const C = require('../site/data/dining/catalogue.json');
const D = require('../site/assets/dining-knowledge.js');
const { createDiningIndex } = require('../server/dining-index.cjs');
const { createMastraRag } = require('../server/dining-mastra.cjs');

test('the SQLite index agrees with the catalogue across area, cuisine and dish filters',()=>{
  const snapshot={...C,metadata:{...C.metadata,lookupAreas:[{name:'九龍',kind:'region',districts:['尖沙咀','觀塘']}]}};
  const lookup=createDiningIndex(snapshot);
  for(const district of ['',...C.metadata.districts,'九龍','不在資料庫']){
    const base={...D.empty(),district};
    for(const filters of [base,{...base,cuisine:'日本菜'},{...base,cuisine:'泰國菜'},{...base,dish:'ramen'},{...base,family:true}]){
      assert.deepEqual(lookup(filters),D.filter(snapshot.restaurants,filters,snapshot.metadata));
    }
  }
});

test('Mastra searches both areas under natural wording and validates both citations',async()=>{
  let call;
  const answer=createMastraRag(C,{generate:async (input)=>{
    call=input;
    return {raw:'{"lead":"呢兩區可以睇 [1] 同 [2] 嘅資料。","refs":[1,2]}',model:'scripted'};
  }});
  const {response}=await answer({query:'觀塘同尖沙咀，邊度有日本餐廳？兩邊各推介一間。'});
  assert.deepEqual(response.rag.workflow,{engine:'Mastra',id:'flow2-dining-rag',steps:['understand-question','retrieve-evidence','answer-from-evidence']});
  assert.equal(response.rag.status,'generated');
  assert.deepEqual(call.groups.map(group=>group.district),['觀塘','尖沙咀']);
  assert.deepEqual(call.cards.map(card=>card.relevantAreas),[['觀塘'],['尖沙咀']]);
  assert.deepEqual(response.sources,call.cards.map(card=>card.id));
  assert(call.cards.every(card=>response.text.includes(card.address)));
});

test('validated intent runs exclusion, district comparison and citation resolution before answering',async()=>{
  const C2={metadata:{...C.metadata,coverage:'hong-kong',districts:['沙田區','大埔區','油尖旺區'],lookupAreas:[
    {name:'沙田區',kind:'district',aliases:['沙田區','sha tin district']}, {name:'沙田',kind:'locality',aliases:['沙田','sha tin','shatin']},
    {name:'大埔區',kind:'district',aliases:['大埔區','tai po district']}, {name:'大埔',kind:'locality',aliases:['大埔','tai po']},
    {name:'尖沙咀',kind:'locality',aliases:['尖沙咀','tsim sha tsui']},
  ]},restaurants:C.restaurants.slice(0,7).map((row,i)=>({...row,
    district:i<3?'沙田區':i<5?'大埔區':'油尖旺區',localities:i<3?['沙田']:i<5?['大埔']:['尖沙咀'],
    cuisines:[i===5?'日本菜':'泰國菜'],
  }))};
  let generated=0;
  const requests=[];
  const answer=createMastraRag(C2,{requestPlan:async params=>{
    requests.push(params);
    const plan=params.question.includes('don’t')?{action:'search',areas:['尖沙咀'],include:['日本菜']}:
      params.question.includes('more')?{action:'count_compare',areas:['沙田區','大埔區']}:
      params.question.includes('last')?{action:'address',reference:'last'}:{action:'search',areas:['not real']};
    return {raw:JSON.stringify(plan),usage:{input:20,output:5}};
  },generate:async()=>{generated++;return {raw:'{"lead":"Here is a different option [1].","refs":[1],"highlights":[{"ref":1,"field":"cuisine"}]}',model:'scripted'};}});
  const a=await answer({query:'I don’t want Japanese food. Anything else in Tsim Sha Tsui?'});
  assert.equal(a.response.rag.interpretation.source,'model');
  assert.deepEqual(a.response.rag.interpretation.plan.exclude,['日本菜']);
  assert.deepEqual(a.response.sources,[C2.restaurants[6].id]);
  assert.match(a.response.text,/Recorded cuisine label: 泰國菜/);
  const c=await answer({query:'Which has more licensed restaurants, Sha Tin or Tai Po?'});
  assert.equal(c.response.rag.status,'counted');
  assert.equal(c.response.rag.sentCount,0);
  assert.deepEqual(c.response.rag.filters.map(group=>[group.district,group.count]),[['沙田區',3],['大埔區',2]]);
  const prior=[C2.restaurants[5].id,C2.restaurants[6].id];
  const b=await answer({query:'What is the address of the last one?',previousSources:prior});
  assert.deepEqual(b.response.sources,[prior[1]]);
  assert.equal(b.response.rag.status,'record_lookup');
  assert.deepEqual(requests.at(-1).citations.map(c=>Object.keys(c)),[['position','name'],['position','name']]);
  const exact=await answer({query:'how many resturants in shatin'});
  assert.equal(exact.response.rag.interpretation.source,'local');
  assert.equal(exact.response.rag.matched,3);
  assert.equal(requests.length,3);
  assert.equal(generated,1);
});

test('unknown model filters do not silently turn an exclusion into a positive search',async()=>{
  const answer=createMastraRag(C,{requestPlan:async()=>({raw:'{"action":"search","areas":["unknown place"]}'}),
    generate:async()=>{throw Error('must not generate suggestions');}});
  const {response}=await answer({query:'I don’t want Japanese food. Anything else in Tsim Sha Tsui?'});
  assert.equal(response.rag.interpretation.source,'fallback');
  assert.equal(response.rag.status,'no_evidence');
  assert.deepEqual(response.sources,[]);
});

test('counts, prior citation lookups, and unsupported preferences never call the provider',async()=>{
  let calls=0;
  const answer=createMastraRag(C,{generate:async()=>{calls++;throw Error('unexpected model call');}});
  const id=C.restaurants.find(row=>row.district==='觀塘').id;
  const {response:count}=await answer({query:'尖沙咀有幾多間餐廳？'});
  assert.equal(count.rag.status,'counted');
  assert.equal(count.rag.matched,C.restaurants.filter(record=>record.district==='尖沙咀').length);
  const {response:referenced}=await answer({query:'第一間嘅地址係咩？',previousSources:[id]});
  assert.equal(referenced.rag.status,'record_lookup');
  assert.deepEqual(referenced.sources,[id]);
  assert(referenced.text.includes(C.restaurants.find(row=>row.id===id).address));
  for(const query of ['Where can I get dim sum near Mong Kok MTR?','尖沙咀有冇坐得舒服、適合拍拖嘅餐廳？','第一間嘅地址係咩？']){
    const {response}=await answer({query,previousSources:['FEHD-0000000000']});
    assert.equal(response.rag.status,'no_evidence');
    assert.equal(response.rag.sentCount,0);
    assert.deepEqual(response.sources,[]);
  }
  assert.equal(calls,0);
});
