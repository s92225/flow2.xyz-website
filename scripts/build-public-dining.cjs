'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {readSnapshot}=require('../server/dining-public.cjs');
const site=path.resolve(process.argv[2]||path.join(__dirname,'../site'));
const catalogue=readSnapshot();
const {metadata,restaurants}=JSON.parse(catalogue);
if(metadata.coverage!=='hong-kong'||metadata.districts.length!==18||metadata.count!==restaurants.length||
   new Set(restaurants.map(r=>r.id)).size!==restaurants.length||!metadata.withNameCuisine)throw Error('invalid_public_dining_snapshot');
const page=path.join(site,'demos.html');
let html=fs.readFileSync(page,'utf8');
if(!html.includes('name="flow2-dining-rag"'))html=html.replace('</head>','  <meta name="flow2-dining-rag" content="enabled">\n</head>');
html=html.replace(/restaurant-data-v2\.js\?v=[a-z0-9-]+/i,'restaurant-data-v2.js?v='+metadata.version);
fs.writeFileSync(page,html);
fs.writeFileSync(path.join(site,'assets','restaurant-data-v2.js'),`window.FlowDiningMetadata=${JSON.stringify(metadata)};\nwindow.FlowRestaurantData=[];\n`);
fs.writeFileSync(path.join(site,'data','dining','catalogue.json'),catalogue);
fs.writeFileSync(path.join(site,'data','dining','osm-enrichment.json'),readSnapshot('osm-enrichment'));
console.log(`Published build data: ${metadata.count} licences, ${metadata.withCuisine} labelled; FEHD ${metadata.fehdGeneratedAt}`);
