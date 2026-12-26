// 血河專屬武韻。僅記錄未核對的選擇，不加入試算。
// 確認後移除 pending，依照碎夢檔填入 name、desc、stats 或專屬效果。
defineWuyun('血河',{
 center:{
  中01:{name:'血河 · 中01',minRank:2,pending:true},
  中02:{name:'血河 · 中02',options:{
   war:{name:'競技天賦',pending:true},
   raid:{name:'副本天賦',pending:true}
  }},
  中03:{name:'血河 · 中03',pending:true}
 },
 // 圖鑑已有說明、節點歸屬待核對。
 references:["焱槍在野", "鐵騎·定風波", "凌雲躍·金槍", "震海·龍騁", "掃六合·行誅", "鐵畫·掠如火"],
 pools:{
  north:[], // 上08、上09、上10
  side:[],  // 左10、右10
  south:[]  // 下08、下09、下10
 }
})
