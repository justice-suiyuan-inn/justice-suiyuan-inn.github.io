// 九靈專屬武韻。僅記錄未核對的選擇，不加入試算。
// 確認後移除 pending，依照碎夢檔填入 name、desc、stats 或專屬效果。
defineWuyun('九靈',{
 center:{
  中01:{name:'九靈 · 中01',minRank:2,pending:true},
  中02:{name:'九靈 · 中02',options:{
   war:{name:'競技天賦',pending:true},
   raid:{name:'副本天賦',pending:true}
  }},
  中03:{name:'九靈 · 中03',pending:true}
 },
 // 圖鑑已有說明、節點歸屬待核對。
 references:["破夢·殘星", "逐影·醉夢", "幽火如晝·妄", "鬼鳶·冥誅", "無夢·幽夢影", "長風·噬魂", "攝神·鎮煞", "如夢令·鳶夢", "引靈陣·獄靈"],
 pools:{
  north:[], // 上08、上09、上10
  side:[],  // 左10、右10
  south:[]  // 下08、下09、下10
 }
})
