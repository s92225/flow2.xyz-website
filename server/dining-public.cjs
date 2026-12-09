'use strict';

const { readFileSync }=require('node:fs');
const { join }=require('node:path');
const { gunzipSync }=require('node:zlib');
const D=require('../site/assets/dining-knowledge.js');

function readSnapshot(name='catalogue') {
  if(!['catalogue','osm-enrichment'].includes(name))throw Error('unknown_snapshot');
  return gunzipSync(readFileSync(join(__dirname,'..','data','dining-hk',name+'.json.gz')));
}

let state;
function publicCatalogue() {
  if(state)return state;
  const catalogue=JSON.parse(readSnapshot());
  const normalized=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
  const byId=new Map(catalogue.restaurants.map(row=>[row.id,row]));
  const cuisines=new Set(catalogue.restaurants.flatMap(row=>row.cuisines));
  let searchable;
  function list(params) {
    if(params.get('view')==='filters')return {cuisines:[...cuisines].sort((a,b)=>a.localeCompare(b,'zh-HK'))};
    const wantedArea=params.get('district'), wantedCuisine=params.get('cuisine');
    const district=catalogue.metadata.districts.includes(wantedArea)?wantedArea:'';
    const cuisine=cuisines.has(wantedCuisine)?wantedCuisine:'';
    const terms=normalized(params.get('q')).slice(0,100).split(' ').filter(Boolean);
    searchable??=catalogue.restaurants.map(record=>({record,text:normalized([
      record.name,record.nameEn,record.address,record.addressEn,record.id,record.licence.number,...record.aliases,
      record.district,...record.localities,...record.cuisines,
    ].join(' '))}));
    const matches=searchable.filter(({record,text})=>D.inArea(record,district,catalogue.metadata)&&
      (!cuisine||record.cuisines.includes(cuisine))&&terms.every(term=>text.includes(term)));
    const pages=Math.max(1,Math.ceil(matches.length/18));
    const page=Math.min(pages,Math.max(1,Number.parseInt(params.get('page'),10)||1));
    return {count:matches.length,pages,page,records:matches.slice((page-1)*18,page*18).map(({record})=>record)};
  }
  state={catalogue,byId,list};
  return state;
}

function reply(res,status,data,{cache=false,head=false}={}) {
  res.statusCode=status;
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control',cache?'public, max-age=60, s-maxage=300':'no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Robots-Tag','noindex');
  res.end(head?undefined:JSON.stringify(data));
}

function dataEndpoint(kind) {
  return (req,res)=>{
    const head=req.method==='HEAD';
    if(req.method!=='GET'&&!head){res.setHeader('Allow','GET, HEAD');return reply(res,405,{error:'method'});}
    try {
      const query=new URL(req.url,'https://flow2.xyz').searchParams;
      const state=publicCatalogue();
      const result=kind==='list'?state.list(query):state.byId.get(query.get('id'));
      return result?reply(res,200,result,{cache:true,head}):reply(res,404,{error:'record_missing'},{head});
    } catch {return reply(res,500,{error:'catalogue_unavailable'},{head});}
  };
}

module.exports={readSnapshot,publicCatalogue,reply,dataEndpoint};
