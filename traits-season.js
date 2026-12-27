// 賽季特質與歷代紀錄。每筆首欄保留原圖鑑排序。
const seasonTraitEntries=[
  [40,{"t":"特質","g":"賽季","n":"弈策制變","tag":"副本 自動生效","a":"攻擊首領時，將溢出命中及會心收益較低的部分依屬性戰力轉為攻擊或元素攻擊，優先轉為較高者。預設開啟，可切換分支關閉。只影響當次最終傷害，不改角色面板。預設比例按等戰力推估，可在特質頁調整。","ref":"","ids":[],"order":40,"shot":1,"art":"截圖取圖","metrics":[["會心收益判斷","超過 65% 的部分"],["裝配","自動生效，不占格"],["每點溢出命中（估）","2 攻擊或 1.282051 元素攻擊"],["每點超額會心（估）","1.666667 攻擊或 1.068376 元素攻擊"]],"passive":true,"pic":6274,"verified":true}],
  [41,{"t":"特質","n":"萬鈞同鎧","ids":[],"ref":"","tag":"副本 流血","g":"賽季","a":"攻擊首領有機率使其流血，每秒造成目標氣血上限 3% 的傷害，有傷害上限。上限未確認，暫不計入木樁。 滄瀾破浪賽季期間生效（2026.11.27～2027.04.02）。","order":41,"shot":1,"art":"遊戲原圖","metrics":[["觸發機率","20%"],["每秒流血","目標氣血上限 3%"],["持續時間","3 秒"],["冷卻時間","5 秒"]],"asset":"skill_tz22new_sl2","pic":4592,"verified":true}],
  [42,{"t":"特質","n":"鋒鏑奪魄","ids":[],"ref":"","tag":"副本 會心","g":"賽季","a":"提高自身首領克制。攻擊首領觸發會心時，提高會心傷害，無冷卻。 滄瀾破浪賽季期間生效（2026.11.27～2027.04.02）。","order":42,"shot":1,"art":"截圖取圖","metrics":[["首領克制","+1200"],["會心傷害","+3%"],["持續時間","3 秒"],["冷卻時間","無"]],"pic":6275,"verified":true}],
  [43,{"t":"特質","n":"千嶂重圍","ids":[],"ref":"","tag":"競技 防禦","g":"賽季","a":"受到敵方玩家傷害時，依周圍友方人數獲得流派抵禦，每次衰減一層。 滄瀾破浪賽季期間生效（2026.11.27～2027.04.02）。","order":43,"shot":1,"art":"截圖取圖","metrics":[["每位友方","400 + 2%"],["最多生效","5 人"],["每 2 秒衰減","400 + 2%"],["冷卻時間","10 秒"],["公平模式每位友方","4%"],["公平模式上限","2 人"],["公平模式每 4 秒衰減","4%"]],"pic":6276,"verified":true}],
  [44,{"t":"特質","n":"守朔壁立","ids":[],"ref":"","tag":"競技 防禦","g":"賽季","a":"依滄瀾破浪版本最高裝備等階總和與身上裝備等階總和的差距，提升自身防禦與全元素抗性。公平模式下不生效。滄瀾破浪賽季期間生效（2026.11.27～2027.04.02）。","order":44,"shot":1,"art":"截圖取圖","metrics":[["每差 6 點防禦提升","+200"],["防禦提升上限","3400"],["每差 6 點全元素抗性提升","+70"],["全元素抗性提升上限","1190"],["1 級 → 2 級","數值相同"]],"pic":6277,"verified":true}],
  [77,{"t":"特質","g":"歷代賽季","n":"青龍借劍","tag":"舊版 首領","a":"首領克制提高 XX，已轉為賽季特質，換賽年失效。","ref":"0搭","ids":[]}],
  [78,{"t":"特質","g":"歷代賽季","n":"王者風華","tag":"舊版 首領","a":"提高首領克制 XX，進階後提高更多。換賽年失效。","ref":"0競","ids":[]}],
  [79,{"t":"特質","g":"歷代賽季","n":"乘風破浪","tag":"舊版 會心","a":"會心提高 XX，戰力和秒傷較低時另提高自身屬性 XX。換賽年失效。","ref":"08","ids":[]}],
  [80,{"t":"特質","g":"歷代賽季","n":"折荊化匕","tag":"舊版 元素","a":"攻擊怪物時忽視元素抗性提高 XX，換賽年失效。","ref":"08","ids":[]}],
  [81,{"t":"特質","g":"歷代賽季","n":"百川同流","tag":"舊版 副本","a":"打首領時會心 +XX，若其餘隊員的流派都與自己不同，會心傷害再提高 XX%。","ref":"2","ids":[]}],
  [82,{"t":"特質","g":"歷代賽季","n":"十蕩十決","tag":"舊版 競技","a":"流派克制與流派抵禦提高 XX，參與擊殺後兩項再提高 XX。","ref":"2","ids":[]}],
  [83,{"t":"特質","g":"歷代賽季","n":"孤鋒破勢","tag":"舊版 競技","a":"有 XX% 機率依附近敵方玩家人數，對這些玩家增傷 XX%。","ref":"2","ids":[]}],
  [84,{"t":"特質","g":"歷代賽季","n":"淩日橫空","tag":"舊版 副本","a":"首領克制提高 XX。對首領出手時依自身裝等與當季上限的差距提高破防 XX。","ref":"3","ids":[]}],
  [85,{"t":"特質","g":"歷代賽季","n":"玄元飛星","tag":"舊版 副本","a":"攻擊首領時把溢出的命中、忽視元素抗性和破防按 XX% 轉換為攻擊或元素攻擊。","ref":"3","ids":[]}],
  [86,{"t":"特質","g":"歷代賽季","n":"固壘禦遙","tag":"舊版 競技","a":"流派抵禦提高 XX，遠程抗性提高 XX%，適合應對遠距離集火。","ref":"3","ids":[]}],
  [87,{"t":"特質","g":"歷代賽季","n":"眾佑彌生","tag":"舊版 競技","a":"提高流派抵禦 XX。氣血低於 XX% 時受擊獲得護盾，吸收 XX 傷害。","ref":"3","ids":[]}],
  [88,{"t":"特質","g":"歷代賽季","n":"同心並力","tag":"舊版 育寵","a":"逆水逐潮版本起新增的戰鬥育寵技能冷卻縮短 XX 秒。","ref":"3","ids":[]}],
  [89,{"t":"特質","g":"歷代賽季","n":"振策連環","tag":"舊版 格擋","a":"格擋提高 XX，受傷且未格擋時再提高 XX。","ref":"4","ids":[]}],
  [90,{"t":"特質","g":"歷代賽季","n":"江練橫輝","tag":"舊版 抗會心","a":"會心抗性提高 XX，受到會心傷害時另提高會心防禦 XX%。","ref":"4","ids":[]}],
  [91,{"t":"特質","g":"歷代賽季","n":"目渺雲嶽","tag":"舊版 副本","a":"依全部裝備等階之和提高首領克制 XX。","ref":"5","ids":[]}],
  [92,{"t":"特質","g":"歷代賽季","n":"白日臨辰","tag":"舊版 元素","a":"元素攻擊提高 XX，依元素攻擊額外提高元素傷害 XX%。","ref":"5","ids":[]}],
  [93,{"t":"特質","g":"歷代賽季","n":"協力同心","tag":"舊版 育寵","a":"育寵技能冷卻縮短 XX 秒，當季取得後預設生效。","ref":"5","ids":[]}],
  [94,{"t":"特質","g":"歷代賽季","n":"臨危之怒","tag":"舊版 霸體","a":"氣血低於 30% 時擊退附近玩家，並獲得 XX 秒霸體。","ref":"5","ids":[]}]
]

Object.assign(suTraitArt,{"弈策制變": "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", "萬鈞同鎧": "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", "鋒鏑奪魄": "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", "千嶂重圍": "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"})
// 等戰力換算假設，非遊戲實測。計算保留原始精度。
const yiCeDefaults=Object.freeze({命中轉攻擊:6/3,會心轉攻擊:5/3,命中轉元素:6/4.68,會心轉元素:5/4.68})
function loadYiCe(h){
 const legacy=h.yiCeVersion!==1
 h.弈策制變=h.弈策制變==='關閉'?'關閉':'開啟'
 for(const [key,v] of Object.entries(yiCeDefaults)){
  if(!Number.isFinite(h[key])||h[key]<0||(legacy&&h[key]===0))h[key]=v
 }
 h.yiCeVersion=1
}

function seasonOverflow(a,t,z,h=d.hero){
 if(h.弈策制變==='關閉')return null
 const hit=Math.max(0,a.命中-t.格擋+Math.max(1,z.命中常數)*(a['命中率%']||0)/100)
 const gap=Math.max(0,a.會心+(a.定瀾?Math.min(666,hit):0)-t.會心抗性)
 const extra=(a['會心率%']||0)/100
 const modern=z.攻防模型===combatModels[0]
 const kc=modern ? .46*Math.max(69,z.賽季係數,z.目標等級)**1.8:Math.max(1,z.會心常數)
 const factor=modern?1.15:1
 const limit=Math.max(0,.65-extra)
 const crit=limit>=factor?0:Math.max(0,gap-kc*limit/(factor-limit))
 return {hit,crit}
}
function yiCeBossBonus(a,t,z,parts){
 const o=seasonOverflow(a,t,z)
 if(!o)return 0
 const k=parts.elementValue>(a.最小攻擊+a.最大攻擊)/2?'元素':'攻擊'
 return o.hit*d.hero['命中轉'+k]+o.crit*d.hero['會心轉'+k]
}

// 守朔壁立。自動上限取各部位收錄最高階，可用遊戲總和校正。
function shuoTier(e){
 return Number(e?.tier)||Number(e?.name?.match(/(\d+)\s*階/)?.[1])||0
}
function shuoInput(v){
 const n=Number(v)
 return v!==''&&v!=null&&Number.isSafeInteger(n)&&n>=0?n:null
}
function shuoBonus(h){
 const estimate=slots.reduce((sum,_,i)=>sum+Math.max(0,...equipmentBook.filter(e=>e.slot===part(i)).map(shuoTier)),0)
 let worn=0,unknown=0,empty=0
 h.load.裝備.forEach((v,i)=>{
  if(!equipped(v)){empty++;return}
  const tier=shuoTier(lookup(i,v.id))||shuoTier(v)
  if(tier)worn+=tier
  else unknown++
 })
 const ceiling=shuoInput(h.shuoMax)??estimate
 const current=shuoInput(h.shuoWorn)??(unknown?null:worn)
 const gap=current===null?null:Math.max(0,ceiling-current)
 const fair=h.suFair==='公平模式'
 const stacks=fair||gap===null?0:Math.min(17,Math.floor(gap/6))
 return {estimate,worn,unknown,empty,ceiling,current,gap,fair,stacks,defense:200*stacks,resist:70*stacks}
}
