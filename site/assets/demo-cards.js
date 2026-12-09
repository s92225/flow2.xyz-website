/* Screens captured from the working demos; each launches its own workspace. */
(() => {
  const shots={
    roster:['員工的群組回覆與產生的每週更表。','Staff availability messages beside the resulting weekly rota.'],
    yoga:['基礎哈達瑜伽的課堂詳情、剩餘點數及確認預約按鈕。','Hatha yoga class details, available credits and the booking confirmation button.'],
    dining:['餐廳助手回覆尖沙咀日本菜查詢，附上相符記錄的來源。','A Tsim Sha Tsui Japanese dining query, the matching restaurant and its source link.'],
    email:['外展成效工作台顯示示範活動的電郵送達、互動及預約圖表。','The outreach dashboard showing email engagement and bookings for a simulated campaign.'],
    stillform:['Mount Nicholson 三號屋的花園層客廳，落地玻璃外是露台和山景。','The garden-level living room at Mount Nicholson House 3, with a terrace and hillside beyond its windows.'],
    aurelle:['Aurelle 橢圓鑽戒置於深綠絨面，旁邊是切割和克拉選項。','An Aurelle oval solitaire on forest-green velvet beside diamond-cut and carat controls.']
  };
  const cards=[
    ['roster','零售門市排班','Retail staff scheduling','可用時間、班次與人手需求，一次安排。','Availability, shifts and staffing needs in one place.','01'],
    ['yoga','瑜伽課程預約','Yoga class booking','從選課到取消預約，名額自動更新。','Choose a class. Book a place. See capacity update.','02'],
    ['dining','餐廳知識庫 Chatbot','Restaurant knowledge assistant','用對話尋找餐廳，每個建議都有資料來源。','Find a restaurant in conversation, with traceable sources.','03'],
    ['email','客戶研究與外展','Research & outreach','設定目標客群，研究、撰寫及模擬寄送外展電郵。','Define an audience. Research, draft and simulate outreach.','04'],
    ['stillform','靜築 Stillform Architects','Stillform Architects','建築與室內設計事務所。走進 Mount Nicholson 三號屋，探索客廳與花園平台。','An architecture and interiors studio. Walk through the living room and terrace at Mount Nicholson House 3.','05'],
    ['aurelle','Aurelle Ring Studio','Aurelle Ring Studio','3D 訂製鑽戒。比較鑽石切割、金屬及底色，儲存你的設計。','A 3D jewellery studio. Compare diamond cuts, metals and backgrounds, then save your design.','06']
  ];
  const actions={
    roster:['試用排班系統','Try staff scheduling'],
    yoga:['試用瑜伽預約','Try yoga booking'],
    dining:['開啟餐廳助手','Open restaurant assistant'],
    email:['試用外展工作台','Try outreach workspace'],
    stillform:['參觀靜築事務所','Visit Stillform Architects'],
    aurelle:['進入 Ring Studio','Open Ring Studio']
  };
  const sites={
    stillform:{anchor:'architect-studio-showcase',href:'/demo/architect-studio/',src:'/demo/architect-studio/media/house03-web-walkthrough.webp',width:1680,height:945,photo:true},
    aurelle:{anchor:'aurelle-showcase',href:'/demo/aurelle/',src:'/assets/showcase/aurelle.webp',width:1440,height:900,legacy:'aurelle-case'}
  };
  window.FlowDemoCards={render(container,locale){
    const en=locale==='en';
    container.innerHTML=cards.map(([id,zh,english,body,engBody,index])=>{
      const site=sites[id];
      const action=actions[id][en?1:0];
      const title=en?english:zh;
      const href=site?.href??`demos.html?demo=${id}`;
      const src=site?.src??`assets/showcase/${id}.webp`;
      const label=site?action:`${action} — ${en?english+' (Chinese interface)':zh+'（互動示範）'}`;
      const legacy=site?.legacy?`<span id="${site.legacy}" class="demo-legacy-anchor" aria-hidden="true"></span>`:'';
      return `<article${site?` id="${site.anchor}"`:''} class="demo-entry${site?' demo-site':''}" data-demo-entry>${legacy}<div class="demo-entry-head"><span class="demo-number">${index}</span><h3>${title}</h3><p>${en?engBody:body}</p></div><a class="demo-launch" href="${href}" aria-label="${label}"><div class="demo-art-link demo-shot${site?.photo?' demo-shot-photo':''}"><img src="${src}" width="${site?.width??1200}" height="${site?.height??750}" loading="lazy" decoding="async" alt="${shots[id][en?1:0]}"></div><div class="demo-entry-foot"><span class="demo-entry-cta">${action}<span aria-hidden="true">↗</span></span></div></a></article>`;
    }).join('');
  }};
})();
