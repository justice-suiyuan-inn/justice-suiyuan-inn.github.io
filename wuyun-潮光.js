// 潮光專屬武韻。僅記錄未核對的選擇，不加入試算。
// 確認後移除 pending，依照碎夢檔填入 name、desc、stats 或專屬效果。
defineWuyun('潮光',{
 center:{
  中01:{name:'潮光 · 中01',minRank:2,pending:true},
  中02:{name:'潮光 · 中02',options:{
   war:{name:'競技天賦',pending:true},
   raid:{name:'副本天賦',pending:true}
  }},
  中03:{name:'潮光 · 中03',pending:true}
 },
 // 圖鑑已有說明、節點歸屬待核對。
 references:["碧劍·破霄", "水月·幻身", "戲浪·聚音", "驚濤·裂浪", "鑄鏡·流影", "汐歌·故夢謠", "傾河·卷浪", "滄溟遠·化刃"],
 pools:{
  north:[], // 上08、上09、上10
  side:[],  // 左10、右10
  south:[]  // 下08、下09、下10
 }
})
