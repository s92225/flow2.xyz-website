"""Build a full-Hong-Kong dining snapshot from the official bilingual FEHD XML."""
import argparse
from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import re
import unicodedata
import urllib.request
import xml.etree.ElementTree as ET

BASE = Path(__file__).resolve().parents[1]
FEHD = 'https://data.gov.hk/en-data/dataset/hk-fehd-fehdlmis-restaurant-licences'
FEEDS = {
    'en': 'https://www.fehd.gov.hk/english/licensing/license/text/LP_Restaurants_EN.XML',
    'zh': 'https://www.fehd.gov.hk/tc_chi/licensing/license/text/LP_Restaurants_TC.XML',
}
DISTRICT_ROWS = [
    ('18','中西區','central and western|central western|中西'),
    ('12','灣仔區','wan chai district|wanchai district'),
    ('11','東區','eastern district'),
    ('15','南區','southern district'),
    ('61,62','油尖旺區','yau tsim mong district|yau tsim mong|油尖旺'),
    ('63','深水埗區','sham shui po district'),
    ('52','九龍城區','kowloon city district'),
    ('53','黃大仙區','wong tai sin district'),
    ('51','觀塘區','kwun tong district'),
    ('91','葵青區','kwai tsing district|kwai tsing|葵青'),
    ('92','荃灣區','tsuen wan district'),
    ('93','屯門區','tuen mun district'),
    ('94','元朗區','yuen long district'),
    ('95','大埔區','tai po district'),
    ('96','北區','north district'),
    ('97','沙田區','sha tin district|shatin district'),
    ('98','西貢區','sai kung district'),
    ('17','離島區','islands district|離島'),
]
DISTRICTS = {code: name for codes,name,_ in DISTRICT_ROWS for code in codes.split(',')}
LOCALITY_ROWS = [
    ('18','中環','central'),('18','上環','sheung wan'),('18','西營盤','sai ying pun'),
    ('18','堅尼地城','kennedy town'),('18','石塘咀','shek tong tsui'),('18','半山','mid-levels|mid levels'),
    ('12','灣仔','wan chai|wanchai'),('11,12','銅鑼灣','causeway bay|cwb'),('12','跑馬地','happy valley'),
    ('11','北角','north point'),('11','鰂魚涌','quarry bay'),('11','太古','tai koo|taikoo|taikoo shing'),
    ('11','西灣河','sai wan ho'),('11','筲箕灣','shau kei wan'),('11','柴灣','chai wan'),('11','小西灣','siu sai wan'),
    ('15','香港仔','aberdeen'),('15','黃竹坑','wong chuk hang'),('15','鴨脷洲','ap lei chau'),
    ('15','赤柱','stanley'),('15','淺水灣','repulse bay'),
    ('61','尖沙咀','tsim sha tsui|尖沙嘴|tst'),('61','佐敦','jordan'),('61','油麻地','yau ma tei|yaumatei'),
    ('62','旺角','mong kok|mongkok'),('62,63','太子','prince edward'),
    ('63','深水埗','sham shui po'),('63','長沙灣','cheung sha wan'),('63','荔枝角','lai chi kok|laichikok'),
    ('52','九龍城','kowloon city'),('52','紅磡','hung hom'),('52','土瓜灣','to kwa wan'),
    ('52','何文田','ho man tin'),('52','啟德','kai tak'),('52','九龍塘','kowloon tong'),
    ('53','黃大仙','wong tai sin'),('53','鑽石山','diamond hill'),('53','新蒲崗','san po kong'),
    ('53','樂富','lok fu'),('53','慈雲山','tsz wan shan'),
    ('51','觀塘','kwun tong'),('51','九龍灣','kowloon bay'),('51','牛頭角','ngau tau kok'),
    ('51','藍田','lam tin'),('51','油塘','yau tong'),('51','秀茂坪','sau mau ping'),
    ('91','葵涌','kwai chung'),('91','青衣','tsing yi'),('91','葵芳','kwai fong'),
    ('92','荃灣','tsuen wan'),('92','深井','sham tseng'),
    ('93','屯門','tuen mun'),('93','黃金海岸','gold coast'),
    ('94','元朗','yuen long'),('94','天水圍','tin shui wai'),('94','錦田','kam tin'),
    ('95','大埔','tai po'),('95','大埔墟','tai po market'),
    ('96','粉嶺','fanling|fan ling'),('96','上水','sheung shui'),('96','沙頭角','sha tau kok'),
    ('97','沙田','sha tin|shatin'),('97','大圍','tai wai'),('97','火炭','fo tan'),
    ('97','馬鞍山','ma on shan'),('97','石門','shek mun'),
    ('98','西貢','sai kung'),('98','將軍澳','tseung kwan o|tko'),
    ('98','坑口','hang hau'),('98','寶琳','po lam'),('98','調景嶺','tiu keng leng'),('98','日出康城','lohas park'),
    ('17','東涌','tung chung'),('17','大嶼山','lantau|lantau island'),('17','梅窩','mui wo'),
    ('17','大澳','tai o'),('17','長洲','cheung chau'),('17','南丫島','lamma|lamma island'),
    ('17','坪洲','peng chau'),('17','愉景灣','discovery bay'),('17','赤鱲角','chek lap kok'),
]
REGIONS = {
    '香港島':(['中西區','灣仔區','東區','南區'],'hong kong island|港島'),
    '九龍':(['油尖旺區','深水埗區','九龍城區','黃大仙區','觀塘區'],'kowloon'),
    '新界':(['葵青區','荃灣區','屯門區','元朗區','大埔區','北區','沙田區','西貢區','離島區'],'new territories'),
}
CUISINES = dict(token.split('=') for token in (
    'chinese=中式;cantonese=粵菜;dim_sum=粵菜;japanese=日本菜;ramen=日本菜;sushi=日本菜;italian=意大利菜;italian_pizza=意大利菜;'
    'pasta=意大利菜;thai=泰國菜;korean=韓國菜;indian=印度菜;vietnamese=越南菜;french=法國菜;taiwanese=台灣菜;sichuan=四川菜;'
    'mexican=墨西哥菜;spanish=西班牙菜;indonesian=印尼菜;malaysian=馬來西亞菜;singaporean=新加坡菜;american=美式;british=英式;'
    'german=德國菜;turkish=土耳其菜;nepalese=尼泊爾菜;nepali=尼泊爾菜;lebanese=黎巴嫩菜;greek=希臘菜;pizza=薄餅;'
    'noodle=麵食;dumplings=餃子;dumpling=餃子;jiaozi=餃子;hotpot=火鍋;hot_pot=火鍋;barbecue=燒烤;steak_house=扒房;'
    'steak=扒房;seafood=海鮮;dessert=甜品;burger=漢堡;coffee_shop=咖啡店;coffee=咖啡店;cafe=咖啡店;'
    'hong_kong=港式;hongkongese=港式;western=西式;international=國際菜;local=本地菜;'
    'portuguese=葡國菜;philippine=菲律賓菜;filipino=菲律賓菜'
).split(';'))

# Only explicit cues in the licensed Chinese/English trading name. These are
# discovery labels, not FEHD-provided cuisine fields or verified menu items.
NAME_CUES = {
    '日本菜': r'日本料理|日本餐廳|日式料理|日式餐廳|居酒屋|壽司|寿司|拉麵|拉面|\b(?:sushi|ramen|izakaya|yakitori|teppanyaki|japanese (?:restaurant|cuisine|kitchen))\b',
    '韓國菜': r'韓國料理|韓國餐廳|韓式|韓國菜|韓燒|\bkorean (?:restaurant|cuisine|kitchen|bbq|barbecue|fried chicken)\b',
    '泰國菜': r'泰式|泰國菜|泰國餐廳|泰國料理|\bthai (?:restaurant|cuisine|kitchen|food|eatery)\b',
    '越南菜': r'越式|越南菜|越南餐廳|越南料理|越南河粉|\b(?:vietnamese (?:restaurant|cuisine|kitchen|food)|phở)\b',
    '印度菜': r'印度料理|印度餐廳|印度菜|\bindian (?:restaurant|cuisine|kitchen|food)\b',
    '尼泊爾菜': r'尼泊爾料理|尼泊爾餐廳|尼泊爾菜|\b(?:nepali|nepalese) (?:restaurant|cuisine|kitchen|food)\b',
    '印尼菜': r'印尼料理|印尼餐廳|印尼菜|印尼食品|\bindonesian (?:restaurant|cuisine|kitchen|food)\b',
    '菲律賓菜': r'菲律賓料理|菲律賓餐廳|菲律賓菜|\bfilipino (?:restaurant|cuisine|kitchen|food)\b',
    '馬來西亞菜': r'馬來西亞料理|馬來西亞餐廳|馬來西亞菜|\bmalaysian (?:restaurant|cuisine|kitchen|food)\b',
    '意大利菜': r'意大利料理|意大利餐廳|意大利菜|意式料理|\bitalian (?:restaurant|cuisine|kitchen|food|trattoria)\b',
    '法國菜': r'法國料理|法國餐廳|法國菜|法式料理|\bfrench (?:restaurant|cuisine|kitchen|bistro)\b',
    '台灣菜': r'台灣料理|台灣餐廳|台灣菜|台式|臺式|\btaiwanese (?:restaurant|cuisine|kitchen|food)\b',
    '四川菜': r'四川料理|四川餐廳|四川菜|川菜|川味|\b(?:sichuan|szechuan) (?:restaurant|cuisine|kitchen|food)\b',
    '粵菜': r'粵菜|粵式|潮州菜|潮州打冷|點心|\b(?:cantonese (?:restaurant|cuisine|kitchen|food)|dim sum)\b',
    '港式': r'茶餐廳|港式料理|港式餐廳|港式茶記|\b(?:cha chaan teng|hong kong[- ]style (?:cafe|restaurant|food))\b',
    '咖啡店': r'咖啡館|咖啡店|咖啡室|\b(?:caf[eé]|coffee shop|coffee house|coffee bar|coffee roasters)\b',
    '海鮮': r'海鮮酒家|海鮮餐廳|海鮮飯店|\bseafood (?:restaurant|kitchen|house)\b',
    '甜品': r'甜品|糖水|雪糕專門店|\b(?:dessert|ice cream parlo[u]?r|gelateria)\b',
    '火鍋': r'火鍋|打邊爐|涮涮鍋|涮鍋|\b(?:hot[ -]?pot|shabu[ -]?shabu)\b',
    '薄餅': r'薄餅|披薩|\b(?:pizza|pizzeria)\b',
    '麵食': r'雲吞麵|牛肉麵|米線|拉麵|車仔麵|\b(?:wonton noodles?|noodle (?:shop|house|restaurant)|ramen)\b',
    '扒房': r'扒房|牛扒屋|\bsteak[ -]?house\b',
    '漢堡': r'漢堡店|漢堡包|\bburgers?\b',
    '墨西哥菜': r'墨西哥料理|墨西哥餐廳|墨西哥菜|\bmexican (?:restaurant|cuisine|kitchen|food)\b',
}
NAME_PATTERNS = {label:re.compile(pattern,re.I) for label,pattern in NAME_CUES.items()}

def norm(text):
    return unicodedata.normalize('NFKC',text).casefold()

def name_evidence(aliases):
    result=[]
    for label,pattern in NAME_PATTERNS.items():
        for alias in aliases:
            cue=pattern.search(unicodedata.normalize('NFKC',alias))
            if cue:
                result.append({'label':label,'source':'fehd-name','cue':cue[0],'sourceText':alias})
                break
    return result

def namekey(text):
    return re.sub(r'[^a-z0-9\u3400-\u9fff]', '', norm(text))

def streetkey(text):
    text = norm(text)
    return re.sub(r'\b(?:rd|st|ave|tce|ln|pl)\b',lambda m: {
        'rd':'road','st':'street','ave':'avenue','tce':'terrace','ln':'lane','pl':'place'
    }[m[0]], ' '.join(re.findall(r'[a-z0-9]+',text)))

NUM = r'\d+[a-z]?(?:\s*[-–]\s*\d+[a-z]?)?'
def housekey(text):
    value = re.sub(r'\s+','',norm(text).replace('–','-'))
    return value if re.fullmatch(NUM,value) else ''

def address_agrees(tags, english, chinese):
    number = housekey(tags.get('addr:housenumber',''))
    if not number:
        return False
    street = tags.get('addr:street','')
    for candidate in [tags.get('addr:street:zh',''), ''.join(re.findall(r'[\u3400-\u9fff]',street))]:
        if not candidate: continue
        match = re.search(re.escape(norm(candidate))+r'\s*('+NUM+r')\s*號',norm(chinese))
        if match and housekey(match[1]) == number:
            return True
    for candidate in [tags.get('addr:street:en',''),street]:
        key=streetkey(candidate)
        if len(key)<5: continue
        # Preserve dashes in house numbers; normalize only the street's tokens.
        for match in re.finditer(r'\b('+NUM+r')\s+([a-z][a-z. \'-]{3,})',norm(english)):
            if housekey(match[1])==number and (streetkey(match[2])+' ').startswith(key+' '):
                return True
    return False

def fetch(folder):
    folder.mkdir(parents=True,exist_ok=True)
    for lang,url in FEEDS.items():
        with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Flow2 open data preview'}),timeout=25) as response:
            body=response.read(25_000_000)
        ET.fromstring(body)
        (folder/f'fehd-{lang}.xml').write_bytes(body)

def read_fehd(folder,lang):
    raw=(folder/f'fehd-{lang}.xml').read_bytes()
    root=ET.fromstring(raw)
    rows=[{item.tag:(item.text or '').strip() for item in row} for row in root.findall('./LPS/LP')]
    if len(rows)<10000 or any(not re.fullmatch(r'\d{8,15}',row.get('LICNO','')) for row in rows):
        raise ValueError('Unexpected FEHD feed scope or licence identifier format')
    data={row['LICNO']:row for row in rows}
    if len(data)!=len(rows):
        raise ValueError('FEHD feed has duplicate licence identifiers; reconcile before replacing the current catalogue')
    return root.findtext('GENERATION_DATE'),data,hashlib.sha256(raw).hexdigest()

def write(path,value):
    path.write_text(json.dumps(value,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')

def build(folder,output):
    zh_date,zh,zh_sha=read_fehd(folder,'zh')
    en_date,en,en_sha=read_fehd(folder,'en')
    if zh_date!=en_date or zh.keys()!=en.keys():
        raise ValueError('Bilingual FEHD feeds differ in generation date or licence-ID set')
    if any((en[id]['TYPE'],en[id]['DIST'])!=(zh[id]['TYPE'],zh[id]['DIST']) for id in en):
        raise ValueError('Bilingual FEHD feeds disagree on type or district')
    if any(row['TYPE'] not in ('RL','RR','MR') for row in en.values()):
        raise ValueError('New FEHD licence type detected; confirm scope')
    imported=datetime.now(timezone(timedelta(hours=8))).date().isoformat()
    readout={code:[] for code in DISTRICTS}
    for codes,area,alternatives in LOCALITY_ROWS:
        eng='|'.join(re.escape(v) for v in alternatives.split('|') if re.match('[a-z]',v))
        for code in codes.split(','):
            readout[code].append((area,re.compile(r'\b(?:'+eng+r')\b',re.I)))
    osm_path=folder/'osm-hk.json'
    if not osm_path.is_file():
        osm_path=BASE/'site/data/dining/raw/osm-restaurants.json'
    osm_raw=osm_path.read_bytes()
    osm=json.loads(osm_raw)
    if osm.get('remark') or not osm.get('elements'):
        raise ValueError('Incomplete OSM snapshot')
    old_osm=BASE/'site/data/dining/raw/osm-restaurants.json'
    elements=[(o,'territory query' if osm_path.name=='osm-hk.json' else 'legacy five-locality snapshot') for o in osm['elements']]
    # Backfill known addresses absent from the optional territory-wide enrichment only; current elements take precedence.
    seen_osm={(item['type'],item['id']) for item,_ in elements}
    if osm_path.name=='osm-hk.json':
        for item in json.loads(old_osm.read_text(encoding='utf-8'))['elements']:
            if (item['type'],item['id']) not in seen_osm:elements.append((item,'legacy five-locality snapshot'))
    lookup=defaultdict(set)
    records={}
    for id,english in en.items():
        chinese=zh[id]
        aliases=list(dict.fromkeys(n for n in (chinese['SS'],english['SS']) if n and 'no record found' not in n.casefold()))
        if not english.get('ADR') and not chinese.get('ADR'):
            address='食環署未列地址'
        else:
            address=chinese.get('ADR') or english['ADR']
        code=english['DIST']
        district=DISTRICTS.get(code)
        if not district:
            if code!='31':raise ValueError('Unknown FEHD district code: '+code)
            district='其他食環署分類'
        localities=[area for area,pattern in readout.get(code,[]) if area in chinese['ADR'] or pattern.search(english['ADR'])]
        records[id]={'id':'FEHD-'+id,'name':aliases[0] if aliases else '食環署未列店名',
            'nameEn':english['SS'],'aliases':aliases,'district':district,'localities':localities,
            'address':address,'addressEn':english['ADR'],
            'licence':{'number':id,'type':english['TYPE'],'sourceDistrict':code,'expiryAsRecorded':english['EXPDATE']},
            'cuisines':[],'cuisineRaw':[],'osm':[],'fehdDate':zh_date,'importedAt':imported}
        for alias in aliases:
            if len(namekey(alias))>=2:
                lookup[namekey(alias)].add(id)
    withheld=json.loads((BASE/'site/data/dining/classification-review.json').read_text(encoding='utf-8'))['withheld']
    associations=[]
    ambiguous=0
    for element,scope in elements:
        tags=element.get('tags',{})
        if not tags.get('cuisine') or not all(element.get(k) for k in ['timestamp','version']):continue
        if tags.get('amenity') not in ('restaurant','cafe','fast_food','food_court'):continue
        aliases={namekey(tags.get(k,'')) for k in ['name','name:en','name:zh','name:zh-Hant']}
        ids={id for alias in aliases for id in lookup.get(alias,())}
        valid=[id for id in ids if address_agrees(tags,en[id]['ADR'],zh[id]['ADR'])]
        if len(valid)!=1:
            ambiguous+=len(valid)>1
            continue
        id=valid[0]
        record=records[id]
        key=element['type']+'/'+str(element['id'])
        ref={'id':key,'url':'https://www.openstreetmap.org/'+key,'updatedAt':element['timestamp'],
             'version':element['version'],'cuisineRaw':tags['cuisine'],'snapshotScope':scope}
        record['osm'].append(ref)
        record['cuisineRaw']=sorted(set(record['cuisineRaw'])|{t.strip() for t in tags['cuisine'].split(';') if t.strip()})
        associations.append({'fehdLicence':id,'osm':ref,'match':'same normalized name and same numbered street'})
    for id,r in records.items():
        label_sets={tuple(sorted({CUISINES[t.strip()] for t in o['cuisineRaw'].split(';') if t.strip() in CUISINES})) for o in r['osm']}
        label_sets.discard(())
        reason=withheld.get(id) or ('多個 OSM 要素菜式標籤有衝突。' if len(label_sets)>1 else None)
        if reason:
            r['classificationReview']=reason
        elif label_sets:
            r['cuisines']=list(next(iter(label_sets)))
            r['cuisineEvidence']=[{'label':tag,'source':'osm'} for tag in r['cuisines']]
        elif not r['osm']:
            evidence=name_evidence(r['aliases'])
            if evidence:
                r['cuisines']=[item['label'] for item in evidence]
                r['cuisineEvidence']=evidence
    areas=[{'name':name,'aliases':[name,*aliases.split('|')],'kind':'district'} for _,name,aliases in DISTRICT_ROWS]
    areas.extend({'name':name,'aliases':[name,*aliases.split('|')],'kind':'locality'} for _,name,aliases in LOCALITY_ROWS)
    areas.extend({'name':name,'aliases':[name,*aliases.split('|')],'kind':'region','districts':districts}
                 for name,(districts,aliases) in REGIONS.items())
    counts=dict(Counter(r['district'] for r in records.values()))
    if not set(DISTRICTS.values())<=set(counts):
        raise ValueError('At least one of the 18 districts contains no official records')
    doc=[records[id] for id in sorted(records)]
    types=dict(Counter(r['licence']['type'] for r in doc))
    identity=hashlib.sha256((zh_sha+en_sha+hashlib.sha256(osm_raw).hexdigest()+hashlib.sha256(Path(__file__).read_bytes()).hexdigest()).encode()).hexdigest()[:16]
    md={'version':'hk-dining-'+identity,'coverage':'hong-kong','scope':'FEHD restaurant licences (RL, RR, MR)',
        'importedAt':imported,'fehdGeneratedAt':zh_date,'count':len(doc),'districts':[row[1] for row in DISTRICT_ROWS],
        'counts':counts,'types':types,'lookupAreas':areas,'withOsm':sum(bool(r['osm']) for r in doc),
        'withCuisine':sum(bool(r['cuisines']) for r in doc),'classificationsWithheld':sum(bool(r.get('classificationReview')) for r in doc),
        'withNameCuisine':sum(any(e['source']=='fehd-name' for e in r.get('cuisineEvidence',[])) for r in doc),
        'withOsmCuisine':sum(any(e['source']=='osm' for e in r.get('cuisineEvidence',[])) for r in doc),
        'cuisineCounts':dict(Counter(tag for r in doc for tag in r['cuisines'])),
        'osmSnapshotAt':osm['osm3s']['timestamp_osm_base'],'osmScope':'territory with exact-match sample backfill' if osm_path.name=='osm-hk.json' else 'legacy five-locality snapshot only',
        'sourceUrls':{'fehd':FEHD,'fehdTerms':'https://data.gov.hk/en/terms-and-conditions','fehdXmlEn':FEEDS['en'],'fehdXmlZh':FEEDS['zh'],
        'osm':'https://www.openstreetmap.org/copyright','osmLicense':'https://opendatacommons.org/licenses/odbl/1-0/'},
        'attribution':'食物環境衞生署 / 香港特別行政區政府 / DATA.GOV.HK；© OpenStreetMap contributors.',
        'limitations':'One row per published licence ID, not unique businesses or a live operating list. Areas follow official districts and addresses. Cuisine labels come from matched OSM tags or explicit words in a licensed trading name; neither verifies menus. Missing cuisine tags are unknown.'}
    output.mkdir(parents=True,exist_ok=True)
    write(output/'catalogue.json',{'metadata':md,'restaurants':doc})
    write(output/'import-audit.json',{'metadata':md,'inputCounts':{'zh':len(zh),'en':len(en),'osmElements':len(elements)},'allIdsReconciled':True,
        'inputSha256':{'zh':zh_sha,'en':en_sha,'osm':hashlib.sha256(osm_raw).hexdigest()},'ambiguousOsmSkipped':ambiguous})
    write(output/'osm-enrichment.json',{'snapshotAt':md['osmSnapshotAt'],'scope':md['osmScope'],'license':md['sourceUrls']['osmLicense'],
        'attribution':'© OpenStreetMap contributors','associations':associations})
    (output/'restaurant-data-v2.js').write_text('window.FlowDiningMetadata='+json.dumps(md,ensure_ascii=False,separators=(',',':'))+';\nwindow.FlowRestaurantData=[];\n',encoding='utf-8')
    print(json.dumps({k:md[k] for k in ['fehdGeneratedAt','count','counts','types','withOsm','withCuisine','withNameCuisine','withOsmCuisine','osmScope']},ensure_ascii=False))

if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--inputs',type=Path,required=True);cli.add_argument('--output',type=Path,required=True)
    cli.add_argument('--fetch',action='store_true')
    args=cli.parse_args()
    if args.fetch:fetch(args.inputs)
    build(args.inputs,args.output)
