// 江湖特質。每筆首欄保留原圖鑑排序。
const jianghuTraitEntries=[
  [23,{"t":"特質","g":"江湖","n":"絕聖棄智","tag":"無念門 競技","a":"對男性玩家造成額外傷害。攻擊時有機率改變對方髮型並降低其攻擊，治療形態受擊也能觸發。與絕凡棄塵同裝時兩者均無效。","ref":"","ids":[],"order":23,"shot":54,"art":"遊戲原圖","metrics":[["對男性玩家傷害","+5%"],["對方攻擊","−5%"],["無念門弟子使對方攻擊","−6%"],["持續／冷卻","12 秒／30 秒"],["進階 · 淡然","解鎖絕凡棄塵"]],"asset":"icon_skill_jh_wugenmen","pic":2476,"verified":true}],
  [24,{"t":"特質","n":"縛虎屠龍","ids":[],"ref":"","tag":"丐幫 競技","g":"江湖","a":"對戰力較高的玩家增傷，治療形態改為對戰力較低的目標提升治療量。戰力差越大，效果越高。","order":24,"shot":54,"art":"遊戲原圖","metrics":[["增傷或治療上限","6%"],["達到上限所需戰力差","15%"],["丐幫弟子攻擊","+1%"],["進階 · 降龍","所需戰力差 −3%"]],"asset":"icon_skill_jh_gaibang_chuo1","pic":2366,"verified":true}],
  [25,{"t":"特質","n":"躍龍門·善","ids":[960678,960679],"ref":"","tag":"龍門客棧 競技","g":"江湖","a":"對已被通緝的玩家提高傷害，同時降低自身內外功防禦。善、惡同裝時兩者均無效。","order":25,"shot":54,"art":"遊戲原圖","metrics":[["對已被通緝玩家傷害","+7%"],["自身內外功防禦","−5%"],["龍門客棧弟子內外功防禦","−4%"],["進階 · 飛甲","少扣 1 個百分點"]],"asset":"icon_skill_jh_duanshengmen01","pic":2354,"verified":true}],
  [26,{"t":"特質","n":"躍龍門·惡","ids":[960678,960679],"ref":"","tag":"龍門客棧 競技","g":"江湖","a":"對未被通緝的玩家提高傷害，同時降低自身內外功防禦。善、惡同裝時兩者均無效。","order":26,"shot":54,"art":"遊戲原圖","metrics":[["對未被通緝玩家傷害","+5%"],["自身內外功防禦","−5%"],["龍門客棧弟子內外功防禦","−4%"],["進階 · 飛甲","少扣 1 個百分點"]],"asset":"icon_skill_jh_duanshengmen02","pic":2356,"verified":true}],
  [27,{"t":"特質","g":"江湖","n":"一線牽","tag":"相思門 通用","a":"與好友度大於 3000 的好友組隊，提高自身攻擊。施放相思門技能後可短暫連結一名隊友，為其分攤單次高額傷害。","ref":"","ids":[],"order":27,"shot":54,"art":"遊戲原圖","metrics":[["組隊好友度","> 3000"],["攻擊","+6%"],["分攤冷卻","40 秒"],["分攤最大距離","30"],["相思門弟子額外攻擊","+1%"],["進階 · 共赴","額外攻擊 +30 點"]],"asset":"icon_skill_jh_xiangsimen","pic":2490,"verified":true}],
  [28,{"t":"特質","n":"混元一氣","ids":[960680],"ref":"混","tag":"平天門 反擊","g":"江湖","a":"以攬雀尾反擊成功後，短時間提高內外功攻擊。檔案 960680 依門派代碼及階數取值，固定攻擊在不同輸出組重複出現，只取一次。","order":28,"shot":54,"art":"遊戲原圖","metrics":[["門派代碼 4／其他","攻擊 +7%／+6%"],["1 階起","另有攻擊 +30"]],"asset":"icon_skill_jh_pingtianmen","pic":2404}],
  [29,{"t":"特質","g":"江湖","n":"絕凡棄塵","tag":"無念門 競技","a":"對女性玩家造成額外傷害。與絕聖棄智同裝時兩者均無效。台服增幅待核對。","ref":"絕","ids":[],"order":29,"shot":54,"art":"遊戲原圖","metrics":[["舊版陸服參考","對女性玩家 +5%"]],"asset":"icon_skill_jh_wugenmen","pic":2476}],
  [30,{"t":"特質","n":"素心濟塵","ids":[960724],"ref":"濟","tag":"治療 素心","g":"江湖","a":"在素心狀態下依首領克制提高治療強度。檔案 960724 的兩個階段以 suxinjichen1、suxinjichen2 標識。定位 2 的用戶端計算在進階後另讀取命中，外部函式尚未確認。","order":30,"shot":1,"art":"遊戲原圖","metrics":[["0 階","每 60 點 M7 固定值取 1 組"],["1 階起","另取命中計算值 ÷ 20 的整數部分"]],"verified":true,"asset":"icon_skill_yxws","pic":3392}],
  [31,{"t":"特質","g":"江湖","n":"背水飲刀","tag":"競技 增傷","a":"提高對玩家的傷害。公平論武與比武大會另有隊友陣亡時的額外效果，該項增幅待核。","ref":"7競","ids":[960726],"order":31,"shot":1,"art":"遊戲原圖","metrics":[["0 階與 1 階以上","對玩家傷害 +2%"]],"asset":"icon_skill_xcz","pic":3338}],
  [32,{"t":"特質","g":"江湖","n":"金鼓博徒","tag":"競技 增傷 減傷","a":"擊敗玩家後可提高流派克制與抵禦。檔案依三項分數與階數選用一組，對玩家增傷與承受玩家傷害減免的幅度相同。數字依序為 0 階、1 階以上。","ref":"87","ids":[960728],"order":32,"shot":1,"art":"遊戲原圖","metrics":[["三項皆 ≤ 28","2.55% → 3.75%"],["任一項 > 28","2.805% → 4.125%"]],"asset":"icon_skill_dgy","pic":2212}],
  [33,{"t":"特質","g":"江湖","n":"孤身破陣","tag":"競技 防禦","a":"依附近敵方玩家情況提高流派抵禦。檔案按階數和輸出組分開回傳承受玩家傷害修正，不能直接相加。","ref":"7孤","ids":[960729],"order":33,"shot":1,"art":"遊戲原圖","metrics":[["輸出 1 · 0 階 → 進階","−5% → −7%"],["輸出 3 · 各階","−3%"]],"asset":"icon_skill_bbbq","pic":2184}],
  [34,{"t":"特質","g":"江湖","n":"雲中夢隱","tag":"防禦 副本","a":"抵擋怪物造成的高額傷害。台服 3.1.1 起移至江湖特質，取代縹緲訣並自動取得。觸發門檻、冷卻時間待核。","ref":"03","ids":[],"order":34,"shot":1,"art":"遊戲原圖","metrics":[],"asset":"icon_skill_911240","pic":74}],
  [35,{"t":"特質","n":"大道無為","ids":[],"ref":"道","tag":"逍遙門 防禦 副本","g":"江湖","a":"一鍵連招進入連招狀態時充能。每層可減免一次來自怪物的範圍技能、陷阱或飛行攻擊傷害。減免幅度待核。","order":35,"shot":54,"art":"遊戲原圖","metrics":[],"asset":"icon_skill_xiaoyao_03","pic":3348}],
  [36,{"t":"特質","n":"時雨茁芽","ids":[],"ref":"芽","tag":"副本 減傷","g":"江湖","a":"在單人或雙人模式進入副本時，降低自身受到的傷害，同時提高江湖友人的輸出。確切比例待核。","order":36,"shot":1,"art":"遊戲原圖","metrics":[],"asset":"icon_skill_syzy","pic":3288}],
  [37,{"t":"特質","g":"江湖","n":"重生之喵","tag":"競技 召喚","a":"氣血偏低時受擊，可召喚宅宅喵攻擊附近敵對玩家，並提高流派克制與流派抵禦。同號說明第 1 欄為 2%，尚未確定對應哪一項效果。","ref":"7","ids":[961059],"order":37,"shot":54,"art":"遊戲原圖","metrics":[],"asset":"icon_skill_jh_961059","pic":2300}],
  [38,{"t":"特質","g":"江湖","n":"奇想天開","tag":"江湖技能 副本 競技","a":"強化部分江湖技能，另有首領克制與流派抵禦加成。圖示編號和檔案 961060 一致，依門派代碼擇一生效。","ref":"7","ids":[961060],"order":38,"shot":54,"art":"遊戲原圖","metrics":[["門派代碼 9","首領克制 +3% · 玩家減傷 4%"],["其他門派","首領克制 +2% · 玩家減傷 3%"]],"asset":"icon_skill_jh_961060","pic":2302}],
  [39,{"t":"特質","n":"聲聲慢","ids":[],"ref":"","tag":"防禦 待核","g":"江湖","a":"遊戲標示為防禦特質。原圖檔名含 962360，現有數值表未列出可核對的防禦效果或觸發條件。","order":39,"shot":54,"art":"遊戲原圖","metrics":[],"asset":"icon_skill_962360","pic":2124}]
]

// 目標與組隊條件視為成立，只保存身分、進階和戰力差。舊存檔缺少的欄位沿用預設值。
const jiangDefaults=Object.freeze({
 無念門:false,淡然:true,
 戰力差:'15%',丐幫:false,降龍:true,
 龍門客棧:false,飛甲:true,
 相思門:false,共赴:true
})
const jiangGaps=Array.from({length:16},(_,i)=>i+'%')
function readJiang(x){
 const out={...jiangDefaults}
 for(const k in out)if(k==='戰力差'?jiangGaps.includes(x?.[k]):typeof x?.[k]==='boolean')out[k]=x[k]
 return out
}
const jiangPairs={'絕聖棄智':'絕凡棄塵','絕凡棄塵':'絕聖棄智','躍龍門·善':'躍龍門·惡','躍龍門·惡':'躍龍門·善'}
function jiangEffects(h){
 const names=new Set(h.load.特質.filter((v,i)=>equipped(v)&&traitFits(h,i,v.name)).map(v=>traitKey(v.name)))
 const j=readJiang(h.jianghu),out=new Map()
 for(const n of names){
  const r={atk:0,flat:0,pvp:0,def:0,heal:0,reduce:0}
  if(names.has(jiangPairs[n])){
   r.note='與「'+jiangPairs[n]+'」同時裝配，兩項均不生效。'
   r.conflict=true
  }else if(n==='絕聖棄智'){
   r.pvp=5
   r.reduce=j.無念門?6:5
   r.note='對玩家傷害 +'+r.pvp+'%  ·  對方攻擊 −'+r.reduce+'%'+(j.淡然?'  ·  淡然解鎖絕凡棄塵':'')
  }else if(n==='絕凡棄塵'){
   r.pvp=5
   r.note='對玩家傷害 +'+r.pvp+'%（舊版暫估）'
  }else if(n==='縛虎屠龍'){
   const heal=h.job==='素問'&&h.suMode==='素心',max=j.降龍?12:15
   const bonus=6*Math.min(1,parseInt(j.戰力差,10)/max)
   if(heal)r.heal=bonus
   else r.pvp=bonus
   r.atk=j.丐幫?1:0
   r.note=(heal?'治療量':'對玩家傷害')+' +'+bonus.toFixed(1)+'%  ·  自身攻擊 +'+r.atk+'%  ·  滿效戰力差 '+max+'%（估）'
  }else if(n==='躍龍門·善'||n==='躍龍門·惡'){
   r.pvp=n==='躍龍門·善'?7:5
   r.def=5-Number(j.龍門客棧)-Number(j.飛甲)
   r.note='對玩家傷害 +'+r.pvp+'%  ·  自身內外功防禦 −'+r.def+'%'
  }else if(n==='一線牽'){
   r.atk=j.相思門?7:6
   r.flat=j.共赴?30:0
   r.note='自身攻擊 +'+r.atk+'%'+(r.flat?'，另加 30 點':'')
  }else continue
  out.set(n,r)
 }
 return out
}
function applyJiangTraits(h,s){
 let atk=0,flat=0
 for(const r of jiangEffects(h).values()){
  atk+=r.atk;flat+=r.flat
  if(r.def){
   for(const key of ['外功防禦','內功防禦'])s[key]*=1-r.def/100
   s.防禦=(s.外功防禦+s.內功防禦)/2
  }
  if(r.pvp)add(s,'對玩家增傷%',r.pvp)
  if(r.heal)add(s,'治療效果%',r.heal)
  if(r.reduce)add(s,'降低對手攻擊%',r.reduce)
 }
 if(atk||flat)for(const k of ['最小攻擊','最大攻擊'])s[k]=s[k]*(1+atk/100)+flat
}
