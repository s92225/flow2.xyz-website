'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../site'),hashes=require('./preserved-public-hashes.json'),crypto=require('node:crypto');
const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
const demos=fs.readFileSync(path.join(root,'demos.html'),'utf8');
const ga4Tag='<script defer src="/assets/ga4.js"></script>';
const ga4Pages=new Set(['index.html','guides.html','about.html','contact.html',...['whatsapp-roster','yoga-booking','restaurant-knowledge-base','outreach-attribution'].map(s=>'guides/'+s+'.html')]);
let checks=0;
function check(name,run){run();checks++;console.log('PASS '+name);}
check('Owner-authorized Search Console verification remains in the public homepage head',()=>{
 const head=home.split('</head>')[0];
 assert(head.includes('<meta name="google-site-verification" content="wb9PIs2sn8EcTzZESL59WT5RfxCyk2tgZHQ4jP4Dbvs">'));
 assert.equal((head.match(/name="google-site-verification"/g)||[]).length,1);
});
check('Public homepage is indexable with the correct canonical domain',()=>{assert(home.includes('content="index,follow"'));assert(home.includes('rel="canonical" href="https://flow2.xyz/"'));});
check('No internal proposal UI or retired studio section is published',()=>{for(const x of ['prototype-bar','footer-preview','id="studio"','href="#studio"','strategy.html','verification.html'])assert(!home.includes(x),x);});
check('Every local HTML stylesheet, script, image and public source link resolves',()=>{
 const all=fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.html'));
 for(const name of all){
  const html=fs.readFileSync(path.join(root,name),'utf8');
  for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   const url=new URL(ref,'https://flow2.xyz/'+name.replaceAll('\\','/'));
   if(url.origin!=='https://flow2.xyz')continue;
   const file=path.join(root,decodeURIComponent(url.pathname).replace(/^\/+/,''));
   const target=[file,file+'.html',path.join(file,'index.html')].find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
   assert(target,name+' '+ref);
   if(url.hash&&target.endsWith('.html'))assert(fs.readFileSync(target,'utf8').includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),name+' '+ref);
  }
 }
});
check('Demo interfaces remain explicitly noindex and have a working home link',()=>{assert(demos.includes('content="noindex,nofollow"'));assert(demos.includes('href="/#services"'));});
check('Existing Hermes legal pages and AdSense verification file are preserved byte-for-byte',()=>{
 for(const f of ['hermes/index.html','hermes/privacy.html','hermes/terms.html','ads.txt','tissue-workshop-privacy.html'])
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex'),hashes[f],f);
});
check('Source-backed restaurant downloads and photo/logo licences are present',()=>{for(const f of ['data/dining/fehd-records.json','data/dining/osm-enrichment.json','data/dining/catalogue.json','assets/yoga-photos/provenance.json','assets/integration-logos/sources.json'])assert(fs.existsSync(path.join(root,f)),f);});
check('Calendar control is icon-only, labelled and sized for touch',()=>{
 const js=fs.readFileSync(path.join(root,'assets/yoga-studio-view.js'),'utf8'),css=fs.readFileSync(path.join(root,'assets/yoga-calendar.css'),'utf8');
 assert(js.includes("button(icon('calendar'),"));assert(js.includes('data-st-calendar-toggle aria-label'));
 assert(css.includes('.st-calendar-icon{width:44px;height:44px'));
 assert(!js.includes("<span>${role==='user'?'預約課堂'"));
});
check('Contact uses the owner-confirmed WhatsApp number with an email fallback',()=>{
 const js=fs.readFileSync(path.join(root,'assets/simple.js'),'utf8');assert(js.includes('https://wa.me/85263111207?text='));assert(js.includes('mailto:info@flow2.xyz'));assert(!js.includes('85200000000'));
});
check('Showcase has six descriptive actions, one link per card and visible filled CTAs',()=>{
 assert(home.includes('data-copy="services.title">網站與業務系統</h2>'));
 assert(home.includes('data-copy="services.body">親手試用互動網站、CRM、聊天助手、預約及排班工具。'));
 const sandbox={window:{},IntersectionObserver:class{observe(){} disconnect(){}}};
 require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'assets/demo-cards.js'),'utf8'),sandbox);
 const container={innerHTML:'',querySelectorAll(){return []}};
 sandbox.window.FlowDemoCards.render(container,'zh');
 const fallback=home.match(/<div class="service-grid" id="service-grid">([\s\S]*?<\/article>)<\/div>\s*<noscript>/);
 assert.equal(fallback?.[1],container.innerHTML,'Static and bilingual-rendered Showcase use the same card markup');
 assert.equal((container.innerHTML.match(/<a /g)||[]).length,6);
 for(const label of ['試用排班系統','試用瑜伽預約','開啟餐廳助手','試用外展工作台'])assert(container.innerHTML.includes(label));
 assert(container.innerHTML.includes('architect-studio-showcase'));
 for(const [lang,label] of [['zh','進入 Ring Studio'],['en','Open Ring Studio']]){
   sandbox.window.FlowDemoCards.render(container,lang);
   const card=container.innerHTML.match(/<article id="aurelle-showcase"[^>]*>[\s\S]*?<\/article>/);
   assert(card?.[0].includes('id="aurelle-case"'));
   assert(card[0].includes('<h3>Aurelle Ring Studio</h3>'));
   const studio=container.innerHTML.match(/<article id="architect-studio-showcase"[^>]*>[\s\S]*?<\/article>/);
   assert(studio?.[0].includes(lang==='zh'?'<h3>靜築 Stillform Architects</h3>':'<h3>Stillform Architects</h3>'));
   assert(studio[0].includes('href="/demo/architect-studio/"'));
   assert(container.innerHTML.includes(label));
   assert.equal((container.innerHTML.match(/href="\/demo\/aurelle\/"/g)||[]).length,1);
 }
 assert(fs.readFileSync(path.join(root,'assets/demo-cards.css'),'utf8').includes('min-height:48px'));
});
check('Original guides, business information and privacy pages are public, canonical and linked',()=>{
 const pages=['guides.html','about.html','contact.html','privacy.html',...['whatsapp-roster','yoga-booking','restaurant-knowledge-base','outreach-attribution'].map(s=>'guides/'+s+'.html')];
 for(const file of pages){const html=fs.readFileSync(path.join(root,file),'utf8');assert.equal((html.match(/<h1>/g)||[]).length,1,file);assert(html.includes('content="index,follow"'),file);assert(html.includes('rel="canonical"'),file);assert(html.includes('name="google-adsense-account" content="ca-pub-8769011123659282"'),file);assert(!/<script[^>]+src=/i.test(html.replace(ga4Tag,'')),file);}
 for(const link of ['/guides','/about','/contact','/privacy'])assert(home.includes('href="'+link+'"'));
});
check('Homepage publishes the same cards, prices and FAQs before JavaScript enhancement',()=>{
 assert.equal((home.match(/class="demo-launch"/g)||[]).length,6);
 assert.equal((home.match(/class="price-card /g)||[]).length,3);
 assert(home.includes('<div id="faq-list"><details>'));
 assert(home.includes('name="google-adsense-account" content="ca-pub-8769011123659282"'));
});
check('Aurelle appears only in Showcase, and the old case link still resolves there',()=>{
 const prefix='/demo/aurelle/',app=path.join(root,prefix.slice(1)),page=fs.readFileSync(path.join(app,'index.html'),'utf8');
 const card=home.match(/<article id="aurelle-showcase"[^>]*>[\s\S]*?<\/article>/);
 assert(card?.[0].includes('id="aurelle-case"'));assert(card[0].includes('href="'+prefix+'"'));
 assert.equal((home.match(/href="\/demo\/aurelle\/"/g)||[]).length,1);
 assert.equal((home.match(/id="aurelle-case"/g)||[]).length,1);
 assert(!home.includes('id="cases-title"'));assert(!home.includes('aurelle-case-note'));
 const impact=home.match(/<section id="work"[^>]*>[\s\S]*?<\/section>/);
 assert(impact?.[0].includes('aria-labelledby="work-title"'));assert(impact[0].includes('id="outcome-estimator"'));
 assert(page.includes('content="noindex,nofollow"'));assert(page.includes('href="/#aurelle-case"'));
 const bundle=page.match(/src="(\/demo\/aurelle\/bundle\/[^"]+\.js)"/);
 assert(bundle);const code=fs.readFileSync(path.join(root,bundle[1].slice(1)),'utf8');
 assert(!/aurelle\.example|127\.0\.0\.1|localhost:\d+/.test(page+code));
 for(const setting of ['solitaire','trilogy','pave'])for(const cut of ['round','oval','emerald','pear']){
   const id=setting+'-'+cut;
   for(const file of ['rings/'+id+'.glb','heads/'+id+'.head','fit/'+id+'.fit','floors/'+id+'.png','floors/'+id+'-transport.png'])
     assert(fs.statSync(path.join(app,'assets',file)).size>100,file);
 }
 for(const file of ['assets/surfaces/forest-nap.webp','assets/lights/softbox.hdr','assets/lights/softbox-compact.hdr','third-party/mobicat-LICENSE.txt','third-party/three-LICENSE.txt','third-party/manrope-OFL.txt'])assert(fs.existsSync(path.join(app,file)),file);
});
check('Only approved marketing pages load GA4; no HTML loads a Google ads or tracking script directly',()=>{
 for(const name of fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.html'))){
  const html=fs.readFileSync(path.join(root,name),'utf8'),tracked=ga4Pages.has(name.replaceAll(path.sep,'/'));
  assert.equal(html.split(ga4Tag).length-1,tracked?1:0,name);
  if(tracked)assert(html.split('</head>')[0].includes(ga4Tag),name);
  assert(!/<script[^>]+src=["'][^"']*(googlesyndication|googletagmanager|google-analytics)/i.test(html),name);
 }
 const policy=fs.readFileSync(path.join(root,'privacy.html'),'utf8');assert(policy.includes('flow2-interactive-lab-v2'));assert(policy.includes('未載入 AdSense 廣告腳本'));
 assert(policy.includes('Google Analytics 4（GA4）')&&!policy.includes('目前主網站沒有載入 Google Analytics'));
});
check('GA4 queues one page view configuration on production and sends no query strings or ad signals',()=>{
 const code=fs.readFileSync(path.join(root,'assets/ga4.js'),'utf8');
 const run=href=>{
  const appended=[],window={location:new URL(href)},document={
   referrer:'https://example.com/contact?email=visitor@example.com#form',
   createElement(name){assert.equal(name,'script');return {};},
   head:{append(tag){appended.push(tag);}},
  };
  require('node:vm').runInNewContext(code,{window,document,URL});
  return {appended,commands:Array.from(window.dataLayer??[],entry=>Array.from(entry))};
 };
 for(const origin of ['https://flow2.xyz','https://www.flow2.xyz']){
  const {appended,commands}=run(origin+'/guides/whatsapp-roster?email=visitor@example.com#test');
  assert.equal(appended.length,1);
  assert.equal(appended[0].src,'https://www.googletagmanager.com/gtag/js?id=G-94W00P9DZ8');
  assert.equal(appended[0].async,true);
  assert.deepEqual(commands.map(([command])=>command),['consent','js','config']);
  assert.equal(commands[0][1],'default');
  for(const key of ['ad_storage','ad_user_data','ad_personalization'])assert.equal(commands[0][2][key],'denied');
  const [,id,config]=commands[2];
  assert.equal(id,'G-94W00P9DZ8');
  assert.notEqual(config.send_page_view,false);
  assert.equal(config.allow_google_signals,false);
  assert.equal(config.allow_ad_personalization_signals,false);
  assert.equal(config.page_location,origin+'/guides/whatsapp-roster');
  assert.equal(config.page_referrer,'https://example.com/');
 }
 for(const url of ['http://flow2.xyz/','http://localhost:5173/','https://preview.vercel.app/','https://gather.flow2.xyz/']){
  assert.deepEqual(run(url),{appended:[],commands:[]},url);
 }
});
check('Gatherly is a public product link in the footer only, with no private event URL',()=>{
 const footer=home.slice(home.indexOf('<footer'),home.indexOf('</footer>'));
 assert(footer.includes('class="footer-products"'));assert(footer.includes('href="https://gather.flow2.xyz/"'));
 assert(footer.includes('referrerpolicy="no-referrer"'));assert(!footer.includes('gather.flow2.xyz/?'));
 const copy=fs.readFileSync(path.join(root,'assets/simple.js'),'utf8');assert(copy.includes("'footer.products':pair('產品','Products')"));assert(copy.includes('Find a time. Get together.'));
});
check('Architecture ships only the reviewed public 3D assets and attributions',()=>{
 const folder=path.join(root,'demo/architect-studio/showroom/assets'),manifest=require('./architecture-public-assets.json');
 assert.deepEqual(fs.readdirSync(folder).sort(),Object.keys(manifest).sort());
 for(const [name,hash] of Object.entries(manifest))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(folder,name))).digest('hex'),hash,name);
 const arch=path.join(root,'demo/architect-studio');
 for(const f of fs.readdirSync(arch,{recursive:true}))if(/\.(?:glb|gltf|blend|fbx|bin|uasset|zip|obj)$/i.test(f))assert(Object.hasOwn(manifest,path.basename(f))&&path.dirname(path.join(arch,f))===folder,f);
 const register=JSON.parse(fs.readFileSync(path.join(folder,'../stock-register.json'),'utf8'));
 const sources=Object.keys(manifest).filter(n=>n.startsWith('fit-')).sort();
 assert.deepEqual(register.map(a=>'fit-'+a.id+'.glb').sort(),sources);
 for(const item of register){
   assert(item.author&&item.title&&/^https:\/\//.test(item.source)&&item.license.startsWith('https://creativecommons.org/'),item.id);
   const n='fit-'+item.id+'.glb';assert.equal(item.sha256,manifest[n],n);
   const data=fs.readFileSync(path.join(folder,n)),g=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)));
   assert(g.asset.copyright.includes(item.author)&&g.asset.copyright.includes(item.license),n);
 }
 const credit=fs.readFileSync(path.join(folder,'../asset-credits.txt'),'utf8');
 for(const name of ['Eric Chadwick','Fran Calvente','Wayfair','Darmstadt Graphics Group','Poly Haven','CC BY 4.0','CC0'])assert(credit.toLowerCase().includes(name.toLowerCase()));
});
console.log(JSON.stringify({passed:checks,failed:0}));
require('node:child_process').execFileSync(process.execPath, [require('node:path').join(__dirname, 'seo-metadata.cjs'), '--check'], {stdio:'inherit'});
require('node:child_process').execFileSync(process.execPath, [require('node:path').join(__dirname, 'seo-guide-links.cjs'), '--check'], {stdio:'inherit'});

