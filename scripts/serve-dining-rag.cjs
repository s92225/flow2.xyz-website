'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { createRag, deepseekGenerator, deepseekInterpreter } = require('../server/dining-rag.cjs');

const root = path.resolve(process.env.FLOW2_SITE_DIR || path.join(__dirname,'../site'));
const cataloguePath = path.resolve(process.env.FLOW2_CATALOGUE_FILE || path.join(root,'data/dining/catalogue.json'));
const catalogue = JSON.parse(fs.readFileSync(cataloguePath,'utf8'));
const D = require('../site/assets/dining-knowledge.js');
const normalized = value => String(value||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const byId = new Map(catalogue.restaurants.map(record=>[record.id,record]));
const choices = new Set(catalogue.restaurants.flatMap(record=>record.cuisines));
const searchable = catalogue.restaurants.map(record=>({record,text:normalized([
  record.name,record.nameEn,record.address,record.addressEn,record.id,record.licence.number,...record.aliases,
  record.district,...(record.localities||[]),...record.cuisines,
].join(' '))}));
const cataloguePageSize = 18;
function cataloguePage(params) {
  const q=normalized(params.get('q')).slice(0,100);
  const requestedArea=params.get('district');
  const district=catalogue.metadata.districts.includes(requestedArea)?requestedArea:'';
  const requestedCuisine=params.get('cuisine');
  const cuisine=choices.has(requestedCuisine)?requestedCuisine:'';
  const terms=q.split(' ').filter(Boolean);
  const matches=searchable.filter(({record,text})=>
    D.inArea(record,district,catalogue.metadata) && (!cuisine||record.cuisines.includes(cuisine)) &&
    terms.every(term=>text.includes(term)));
  const pages=Math.max(1,Math.ceil(matches.length/cataloguePageSize));
  const page=Math.min(pages,Math.max(1,Number.parseInt(params.get('page'),10)||1));
  return {count:matches.length,pages,page,records:matches.slice((page-1)*cataloguePageSize,page*cataloguePageSize).map(({record})=>record)};
}
const modelKey = process.env.DEEPSEEK_API_KEY || (process.env.FLOW2_KEY_FILE && fs.readFileSync(process.env.FLOW2_KEY_FILE,'utf8').trim());
const createAnswer = process.env.FLOW2_RAG_ENGINE === 'mastra'
  ? require(process.env.FLOW2_MASTRA_BUNDLED === '1' ? '../server/dining-mastra.bundle.cjs' : '../server/dining-mastra.cjs').createMastraRag
  : createRag;
const answer = createAnswer(catalogue,{generate:modelKey ? deepseekGenerator(modelKey) : undefined,
  requestPlan:modelKey ? deepseekInterpreter(modelKey) : undefined});
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
const headers={
  'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Cache-Control':'no-store',
  'X-Robots-Tag':'noindex, nofollow','X-Flow2-Environment':'nas-private-preview',
  'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};
const send=(res,status,type,body)=>{
  res.writeHead(status,{...headers,'Content-Type':type});res.end(body);
};
const json=(res,status,data)=>send(res,status,'application/json; charset=utf-8',JSON.stringify(data));

const server=http.createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,'http://preview.invalid');
    const pathname=url.pathname;
    if(pathname==='/api/dining-catalogue' && ['GET','HEAD'].includes(req.method)){
      if(url.searchParams.get('view')==='filters')return json(res,200,{cuisines:[...choices].sort((a,b)=>a.localeCompare(b,'zh-HK'))});
      return json(res,200,cataloguePage(url.searchParams));
    }
    if(pathname==='/api/dining-record' && ['GET','HEAD'].includes(req.method)){
      const record=byId.get(url.searchParams.get('id'));
      return record?json(res,200,record):json(res,404,{error:'record_missing'});
    }
    if (pathname==='/api/dining-rag') {
      if(req.method!=='POST')return json(res,405,{error:'method'});
      if(!/^127\.0\.0\.1:\d+$/.test(req.headers.host||'') || req.headers.origin!=='http://'+req.headers.host)return json(res,403,{error:'origin'});
      if((req.headers['content-type']||'').split(';')[0].trim()!=='application/json')return json(res,415,{error:'type'});
      const length=Number(req.headers['content-length']);
      if(!Number.isInteger(length)||length<1||length>4096)return json(res,413,{error:'size'});
      const chunks=[];
      for await(const chunk of req)chunks.push(chunk);
      let payload;
      try{payload=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{return json(res,400,{error:'input'});}
      const query=typeof payload?.query==='string' ? payload.query.trim() : '';
      if(!query||query.length>300)return json(res,400,{error:'input'});
      const previousSources=Array.isArray(payload.previousSources)
        ? payload.previousSources.slice(0,4).map(id=>typeof id==='string'&&byId.has(id)?id:'') : [];
      return json(res,200,await answer({query,previous:payload.previous,previousSources,preset:payload.preset===true}));
    }
    if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'method'});
    if(pathname==='/data/dining/catalogue.json' && catalogue.metadata.coverage==='hong-kong'){
      res.writeHead(200,{...headers,'Content-Type':types['.json'],'Content-Disposition':'attachment; filename=hk-restaurant-licences.json','Content-Length':fs.statSync(cataloguePath).size});
      if(req.method==='HEAD')return res.end();
      return fs.createReadStream(cataloguePath).on('error',()=>res.destroy()).pipe(res);
    }
    if(pathname==='/healthz')return send(res,200,'text/plain','ok\n');
    if(pathname==='/'){res.writeHead(302,{...headers,Location:'/demos.html?demo=dining&chat=open'});return res.end();}
    if(!/^\/(?:demos\.html|favicon\.svg|robots\.txt|preview-version\.txt|assets\/[a-z0-9.-]+|data\/dining\/[a-z0-9.-]+)$/i.test(pathname))return send(res,404,'text/plain','Not found');
    const file=path.join(root,pathname.slice(1));
    let bytes;
    try{bytes=await fs.promises.readFile(file);}catch{return send(res,404,'text/plain','Not found');}
    if(req.method==='HEAD'){res.writeHead(200,{...headers,'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':bytes.length});return res.end();}
    return send(res,200,types[path.extname(file)]||'application/octet-stream',bytes);
  } catch {
    if(!res.headersSent)json(res,500,{error:'preview_failure'});else res.end();
  }
});
server.requestTimeout=22000;
server.headersTimeout=8000;
server.listen(Number(process.env.PORT||48277),process.env.HOST||'127.0.0.1');
