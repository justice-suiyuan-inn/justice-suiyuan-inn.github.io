// 玄機專屬武韻。僅記錄未核對的選擇，不加入試算。
// 確認後移除 pending，依照碎夢檔填入 name、desc、stats 或專屬效果。
defineWuyun('玄機',{
 center:{
  中01:{name:'玄機 · 中01',minRank:2,pending:true},
  中02:{name:'玄機 · 中02',options:{
   war:{name:'競技天賦',pending:true},
   raid:{name:'副本天賦',pending:true}
  }},
  中03:{name:'玄機 · 中03',pending:true}
 },
 // 圖鑑已有說明、節點歸屬待核對。
 references:["巡隼千獵", "鷹掠·摧羽", "歸燕·千鴻", "九宮·火禦", "驟雨·急流", "伏龍·雲翼"],
 pools:{
  north:[], // 上08、上09、上10
  side:[],  // 左10、右10
  south:[]  // 下08、下09、下10
 }
})
