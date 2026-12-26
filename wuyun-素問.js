// 素問專屬武韻。僅記錄未核對的選擇，不加入試算。
// 確認後移除 pending，依照碎夢檔填入 name、desc、stats 或專屬效果。
defineWuyun('素問',{
 center:{
  中01:{name:'素問 · 中01',minRank:2,pending:true},
  中02:{name:'素問 · 中02',options:{
   war:{name:'競技天賦',pending:true},
   raid:{name:'副本天賦',pending:true}
  }},
  中03:{name:'素問 · 中03',pending:true}
 },
 // 圖鑑已有說明、節點歸屬待核對。
 references:["化羽·靈護", "清風·華筵", "約定·聚霓", "星海·天隕"],
 pools:{
  north:[], // 上08、上09、上10
  side:[],  // 左10、右10
  south:[]  // 下08、下09、下10
 }
})
