// 江湖特質。每筆首欄保留原圖鑑排序。
const jianghuTraitEntries=[
  [23,{"t":"特質","g":"江湖","n":"絕聖棄智","tag":"無念門 競技","a":"對男性玩家造成額外傷害。攻擊時有機率改變對方髮型並降低其攻擊，治療形態受擊也能觸發。與絕凡棄塵同裝時兩者均無效。","ref":"","ids":[],"order":23,"shot":54,"art":"遊戲原圖","metrics":[["對男性玩家傷害","+5%"],["對方攻擊","−5%"],["無念門弟子使對方攻擊","−6%"],["持續／冷卻","12 秒／30 秒"],["進階 · 淡然","解鎖絕凡棄塵"]],"asset":"icon_skill_jh_wugenmen","pic":2476,"verified":true}],
  [24,{"t":"特質","n":"縛虎屠龍","ids":[],"ref":"","tag":"丐幫 競技","g":"江湖","a":"對戰力較高的玩家增傷，治療形態改為對戰力較低的目標提升治療量。戰力差越大，效果越高。","order":24,"shot":54,"art":"遊戲原圖","metrics":[["增傷或治療上限","6%"],["達到上限所需戰力差","15%"],["丐幫弟子攻擊","+1%"],["進階 · 降龍","所需戰力差 −3%"]],"asset":"icon_skill_jh_gaibang_chuo1","pic":2366,"verified":true}],
  [25,{"t":"特質","n":"躍龍門·善","ids":[960678,960679],"ref":"","tag":"龍門客棧 競技","g":"江湖","a":"對已被通緝的玩家提高傷害，同時降低自身內外功防禦。善、惡同裝時兩者均無效。","order":25,"shot":54,"art":"遊戲原圖","metrics":[["對已被通緝玩家傷害","+7%"],["自身內外功防禦","−5%"],["龍門客棧弟子內外功防禦","−4%"],["進階 · 飛甲","少扣 1 個百分點"]],"asset":"icon_skill_jh_duanshengmen01","pic":2354,"verified":true}],
  [26,{"t":"特質","n":"躍龍門·惡","ids":[960678,960679],"ref":"","tag":"龍門客棧 競技","g":"江湖","a":"對未被通緝的玩家提高傷害，同時降低自身內外功防禦。善、惡同裝時兩者均無效。","order":26,"shot":54,"art":"遊戲原圖","metrics":[["對未被通緝玩家傷害","+5%"],["自身內外功防禦","−5%"],["龍門客棧弟子內外功防禦","−4%"],["進階 · 飛甲","少扣 1 個百分點"]],"asset":"icon_skill_jh_duanshengmen02","pic":2356,"verified":true}],
  [27,{"t":"特質","g":"江湖","n":"一線牽","tag":"相思門 通用","a":"與好友度大於 3000 的好友組隊，提高自身攻擊。施放相思門技能後可短暫連結一名隊友，為其分攤單次高額傷害。","ref":"","ids":[],"order":27,"shot":54,"art":"遊戲原圖","metrics":[["組隊好友度","> 3000"],["攻擊","+6%"],["分攤冷卻","40 秒"],["分攤最大距離","30"],["相思門弟子額外攻擊","+1%"],["進階 · 共赴","額外攻擊 +30 點"]],"asset":"icon_skill_jh_xiangsimen","pic":2490,"verified":true}],
  [28,{"t":"特質","n":"混元一氣","ids":[],"ref":"","tag":"平天門 競技 反擊","g":"江湖","a":"反擊成功後提高攻擊與防禦，持續 4 秒。使用平天門技能成功反制目標時，所有技能的剩餘冷卻減少 2 秒。","order":28,"shot":54,"art":"遊戲原圖","metrics":[["反擊成功 · 攻擊","+5%"],["內外功防禦","+7%"],["持續時間","4 秒"],["成功反制 · 全技能冷卻","−2 秒"],["平天門弟子額外攻擊","+2%"],["進階 · 武道","反擊額外攻擊 +2%"]],"asset":"icon_skill_jh_pingtianmen","pic":2404,"verified":true,"legacyIds":[960680]}],
  [29,{"t":"特質","g":"江湖","n":"絕凡棄塵","tag":"無念門 競技","a":"對女性玩家增傷。攻擊時有機率改變對方髮型並降低其攻擊，治療形態受擊也可觸發。與絕聖棄智同裝時兩者均無效。","ref":"","ids":[],"order":29,"shot":54,"art":"遊戲原圖","metrics":[["對女性玩家傷害","+5%"],["對方攻擊","−5%"],["無念門弟子使對方攻擊","−6%"],["持續／冷卻","12 秒／30 秒"]],"asset":"icon_skill_jh_wugenmen","pic":2476,"verified":true}],
  [30,{"t":"特質","n":"素心濟塵","ids":[960724],"ref":"","tag":"副本 治療 素心","g":"江湖","a":"限素問素心狀態。首領克制與進階命中各取完整組數，再合併計算治療強度，上限 792 點。","order":30,"shot":1,"art":"遊戲原圖","metrics":[["每 60 點首領克制","治療強度 +8"],["進階 · 無拘","每 20 點命中再 +8"],["治療強度合計上限","792 點"]],"verified":true,"asset":"icon_skill_yxws","pic":3392}],
  [31,{"t":"特質","g":"江湖","n":"背水飲刀","tag":"競技 增傷 減傷","a":"對敵方玩家增傷。公平競技與比武大會依被擊敗的隊友人數額外增傷。進階後同時降低來自敵方玩家的傷害。","ref":"","ids":[960726],"order":31,"shot":1,"art":"遊戲原圖","metrics":[["對敵方玩家傷害","+2%"],["公平競技 · 每名隊友被擊敗","傷害 +6%"],["比武大會 · 每名隊友被擊敗","傷害 +3%"],["無拘 · 公平競技每人","承受玩家傷害 −6%"],["無拘 · 比武大會每人","承受玩家傷害 −3%"]],"asset":"icon_skill_xcz","pic":3338,"verified":true}],
  [32,{"t":"特質","g":"江湖","n":"金鼓博徒","tag":"競技 增傷 減傷","a":"戰鬥中每 8 秒判定一次，成功時提高流派克制與流派抵禦。任一競技段位達「蓋世絕倫」以上，效果期間擊敗玩家可再提升兩項屬性。","ref":"","ids":[],"order":32,"shot":1,"art":"遊戲原圖","metrics":[["判定間隔／成功率","8 秒／20%"],["流派克制","+5%"],["流派抵禦","+5%"],["符合段位並擊敗玩家","兩項各再 +0.5%"],["持續時間","25.1 秒"],["進階 · 無拘","效果期間成功率提升 30%"]],"asset":"icon_skill_dgy","pic":2212,"verified":true,"legacyIds":[960728]}],
  [33,{"t":"特質","g":"江湖","n":"孤身破陣","tag":"競技 防禦","a":"提升流派抵禦。周圍每名敵方玩家提供額外抵禦，6 人達到上限。","ref":"","ids":[960729],"order":33,"shot":1,"art":"遊戲原圖","metrics":[["基礎流派抵禦","+2%"],["每名敵方玩家","+0.5%"],["人數加成上限","+3%"],["進階 · 無拘","流派抵禦再 +2%"]],"asset":"icon_skill_bbbq","pic":2184,"verified":true}],
  [34,{"t":"特質","g":"江湖","n":"雲中夢隱","tag":"通用 防禦","a":"格擋時有機率觸發完美格擋，免除該次傷害。另獲得化影，可替自身抵擋一次怪物的高額傷害並短暫無敵。化影在幫會聯賽、領地戰不生效。","ref":"","ids":[],"order":34,"shot":1,"art":"遊戲原圖","metrics":[["格擋時觸發完美格擋","25%"],["化影觸發傷害比例","30%"],["化影恢復時間","90 秒"],["化影無敵時間","1 秒"],["進階 · 無拘","化影冷卻 −10 秒"]],"asset":"icon_skill_911240","pic":74,"verified":true}],
  [35,{"t":"特質","n":"大道無為","ids":[],"ref":"","tag":"副本 防禦 逍遙門","g":"江湖","a":"一鍵連招時充能。受到怪物的子彈、陷阱或範圍技能傷害時消耗 1 層，減免該次傷害。低傷害、特定技能或自身為首領第一仇恨目標時不觸發。逍遙可免於被無念門人攝取神元。公平論武前 30 秒內，使用技能少於 3 次時，首次氣血低於 50% 可觸發無欲無求。","order":35,"shot":54,"art":"遊戲原圖","metrics":[["一鍵連招充能","30 秒／層"],["單次減傷","50%"],["累計上限","2 層"],["逍遙門弟子充能","27 秒／層"],["無欲無求回復","最大氣血的 35%"],["進階 · 淡然","每層充能 −2 秒"]],"asset":"icon_skill_xiaoyao_03","pic":3348,"verified":true}],
  [36,{"t":"特質","n":"時雨茁芽","ids":[],"ref":"","tag":"副本 減傷","g":"江湖","a":"僅在單人、雙人副本生效。提高江湖遊俠隊友的傷害，同時降低自身承受的傷害。","order":36,"shot":1,"art":"遊戲原圖","metrics":[["江湖遊俠隊友傷害","+4.5%"],["自身受到傷害","−20%"]],"asset":"icon_skill_syzy","pic":3288,"verified":true}],
  [37,{"t":"特質","g":"江湖","n":"重生之喵","tag":"競技 召喚 宅宅門","a":"氣血降至 15% 時受擊，召喚宅宅喵攻擊周圍的敵對玩家。周圍有超過 3 名敵方玩家時，宅宅喵會提早離場。附近已有超過 5 隻宅宅喵時，牠會拒絕出戰。","ref":"","ids":[961059],"order":37,"shot":54,"art":"遊戲原圖","metrics":[["流派克制與流派抵禦","各 +2%"],["宅宅喵持續時間","20 秒"],["應激反應 · 敵方超過 3 人","持續 10 秒"],["孤傲 · 其他宅宅喵超過 5 隻","拒絕出戰"],["觸發血量","15%"],["觸發冷卻","20 秒"],["宅宅門弟子","宅宅喵傷害 +10%"]],"asset":"icon_skill_jh_961059","pic":2300,"verified":true}],
  [38,{"t":"特質","g":"江湖","n":"奇想天開","tag":"通用 宅宅門","a":"強化心鋒、一笑人間掌與攬雀尾。同時提升首領克制與流派抵禦，宅宅門弟子獲得額外加成。","ref":"","ids":[961060],"order":38,"shot":54,"art":"遊戲原圖","metrics":[["心鋒新增攻擊","338% 內功金傷害"],["心鋒截圖 · 54 → 55 級","118281 → 118557"],["一笑人間掌冷卻","減少 4 秒"],["攬雀尾","可對遠距離空中目標觸發"],["首領克制","+2%"],["流派抵禦","+3%"],["宅宅門弟子","首領克制、流派抵禦各再 +1%"]],"asset":"icon_skill_jh_961060","pic":2302,"verified":true}],
  [39,{"t":"特質","n":"聲聲慢","ids":[],"ref":"","tag":"競技 防禦 蓮花樓","g":"江湖","a":"受到減速或封脈時，驅散自身的減速和封脈效果。蓮花樓弟子額外縮短受到冰凍和定身的時間。","order":39,"shot":54,"art":"遊戲原圖","metrics":[["驅散觸發間隔","3 秒"],["蓮花樓弟子","冰凍、定身時間 −50%"],["進階 · 無拘","驅散成功後移速 +15%，持續 2 秒"]],"asset":"icon_skill_962360","pic":2124,"verified":true}]
]

// 目標與組隊條件視為成立，只保存身分、進階和戰力差。舊存檔缺少的欄位沿用預設值。
const jiangDefaults=Object.freeze({
 無念門:false,淡然:true,
 戰力差:'15%',丐幫:false,降龍:true,
 龍門客棧:false,飛甲:true,
 相思門:false,共赴:true,平天門:false,武道:true,
 濟塵無拘:true,飲刀無拘:true,金鼓無拘:true,被擊敗隊友:0,
 破陣無拘:true,敵方人數:'6 人以上',夢隱無拘:true,逍遙門:false,大道淡然:true,
 宅宅門:false,蓮花樓:false,聲慢無拘:true,附近宅喵:'0 隻',宅喵傷害:10000,
 格擋承傷:10000,怪物承傷:10000,副本承傷:10000,遊俠傷害:10000
})
const jiangGaps=Array.from({length:16},(_,i)=>i+'%')
function jiangCount(x){
 return Number.isSafeInteger(x)&&x>=0&&x<=1e9?x:0
}
const nearbyJiang=['0 人','1 人','2 人','3 人','4 人','5 人','6 人以上']
const nearbyCats=['0 隻','1 隻','2 隻','3 隻','4 隻','5 隻','6 隻以上']
const jiangSamples=['宅喵傷害','格擋承傷','怪物承傷','副本承傷','遊俠傷害']
function readJiang(x){
 const out={...jiangDefaults}
 for(const k in out)if(typeof out[k]==='boolean'&&typeof x?.[k]==='boolean')out[k]=x[k]
 if(jiangGaps.includes(x?.戰力差))out.戰力差=x.戰力差
 if(nearbyCats.includes(x?.附近宅喵))out.附近宅喵=x.附近宅喵
 if(nearbyJiang.includes(x?.敵方人數))out.敵方人數=x.敵方人數
 for(const k of jiangSamples)if(jiangCount(x?.[k])===x?.[k])out[k]=x[k]
 out.被擊敗隊友=jiangCount(x?.被擊敗隊友)
 return out
}
// 960724 先分別取整，再以 99 組為合計上限。沿用網站統一命中欄位。
function suxinJiang(s,advanced){
 const groups=(v,size)=>Math.floor(Math.max(0,Number(v)||0)/size)
 const boss=groups(s.首領克制,60),hit=advanced?groups(s.命中,20):0
 return {boss,hit,value:Math.min(99,boss+hit)*8}
}
const jiangPairs={'絕聖棄智':'絕凡棄塵','絕凡棄塵':'絕聖棄智','躍龍門·善':'躍龍門·惡','躍龍門·惡':'躍龍門·善'}
function catDuration(j){
 if(parseInt(j.附近宅喵,10)>5)return 0
 return parseInt(j.敵方人數,10)>3?10:20
}
function jiangEffects(h){
 const names=new Set(h.load.特質.filter((v,i)=>equipped(v)&&traitFits(h,i,v.name)).map(v=>traitKey(v.name)))
 const j=readJiang(h.jianghu),out=new Map()
 for(const n of names){
  const r={atk:0,flat:0,pvp:0,def:0,heal:0,reduce:0}
  if(names.has(jiangPairs[n])){
   r.note='與「'+jiangPairs[n]+'」同時裝配，兩項均不生效。'
   r.conflict=true
  }else if(n==='絕聖棄智'||n==='絕凡棄塵'){
   r.pvp=5
   r.reduce=j.無念門?6:5
   r.note='對玩家傷害 +'+r.pvp+'%  ·  對方攻擊 −'+r.reduce+'%'+(n==='絕聖棄智'&&j.淡然?'  ·  淡然解鎖絕凡棄塵':'')
  }else if(n==='重生之喵'){
   r.resist=r.playerCtrl=2
   r.catTime=catDuration(j)
   r.note='流派克制、抵禦各 +2%  ·  '+(r.catTime?(r.catTime===10?'應激反應':'正常出戰')+' '+r.catTime+' 秒':'孤傲 · 拒絕出戰')+(j.宅宅門?'  ·  宅宅喵傷害 +10%':'')
  }else if(n==='奇想天開'){
   r.bossCtrl=2+Number(j.宅宅門)
   r.resist=3+Number(j.宅宅門)
   r.note='首領克制 +'+r.bossCtrl+'%  ·  流派抵禦 +'+r.resist+'%'
  }else if(n==='聲聲慢'){
   r.speed=j.聲慢無拘?15:0
   r.note='每 3 秒可驅散一次'+(j.蓮花樓?'  ·  冰凍、定身時間減半':'')+(r.speed?'  ·  驅散後移速 +15%，持續 2 秒':'')
  }else if(n==='孤身破陣'){
   const bonus=Math.min(3,parseInt(j.敵方人數,10)*0.5)
   r.resist=2+bonus+(j.破陣無拘?2:0)
   r.note='流派抵禦 +'+r.resist+'%  ·  基礎 2% ＋ 人數 '+bonus+'%'+(j.破陣無拘?' ＋ 無拘 2%':'')
  }else if(n==='雲中夢隱'){
   r.shadowCd=90-(j.夢隱無拘?10:0)
   r.note='完美格擋 25%  ·  化影恢復 '+r.shadowCd+' 秒  ·  無敵 1 秒'
  }else if(n==='大道無為'){
   r.charge=(j.逍遙門?27:30)-(j.大道淡然?2:0)
   r.note='每層 '+r.charge+' 秒  ·  充滿 2 層需 '+(2*r.charge)+' 秒  ·  單次減傷 50%'
  }else if(n==='時雨茁芽'){
   r.note='單／雙人副本  ·  遊俠傷害 +4.5%  ·  自身承傷 −20%'
  }else if(n==='混元一氣'){
   r.counter=5+(j.平天門?2:0)+(j.武道?2:0)
   r.note='反擊成功 · 攻擊 +'+r.counter+'%  ·  雙防 +7%  ·  持續 4 秒'
  }else if(n==='素心濟塵'){
   r.suxin=h.job==='素問'&&h.suMode==='素心'
   r.note=r.suxin?'素心生效':'未生效 · 需切換至素問的素心狀態'
  }else if(n==='背水飲刀'){
   const per=h.suFair==='公平模式'?6:h.suFair==='比武大會'?3:0
   const extra=j.被擊敗隊友*per
   r.pvp=2+extra
   r.playerDown=j.飲刀無拘?extra:0
   r.note='對玩家傷害 +'+r.pvp+'%  ·  承受玩家傷害 −'+r.playerDown+'%'
  }else if(n==='金鼓博徒'){
   r.chance=j.金鼓無拘?50:20
   r.note='判定成功率 20%  ·  效果期間 '+r.chance+'%'+(j.金鼓無拘?'（估）':'')+'  ·  持續 25.1 秒'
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
  if(r.suxin)add(s,'治療強度',suxinJiang(s,readJiang(h.jianghu).濟塵無拘).value)
  if(r.bossCtrl)add(s,'首領克制%',r.bossCtrl)
  if(r.playerCtrl)add(s,'流派克制%',r.playerCtrl)
  if(r.resist)add(s,'流派抵禦%',r.resist)
  if(r.playerDown)add(s,'受到玩家傷害降低%',r.playerDown)
  if(r.pvp)add(s,'對玩家增傷%',r.pvp)
  if(r.heal)add(s,'治療效果%',r.heal)
  if(r.reduce)add(s,'降低對手攻擊%',r.reduce)
 }
 if(atk||flat)for(const k of ['最小攻擊','最大攻擊'])s[k]=s[k]*(1+atk/100)+flat
}

// 以下為符合條件的一次事件，不能直接當成角色常駐減傷或玩家增傷。
function jiangExample(n,settings,hp){
 const j=readJiang(settings)
 const fmt=v=>Number(v.toFixed(1))
 switch(n){
  case '重生之喵':{
   const damage=catDuration(j)?fmt(j.宅喵傷害*(j.宅宅門?1.1:1)):0
   return '氣血門檻約 '+fmt(hp*0.15)+' 點  ·  宅宅喵對玩家單次傷害 '+damage
  }
  case '雲中夢隱':
   return '完美格擋承傷 0，已格擋的攻擊平均承傷 '+fmt(j.格擋承傷*0.75)+'。化影門檻暫按最大氣血 30% 估算，約 '+fmt(hp*0.3)+' 點。'
  case '大道無為':
   return '消耗 1 層後承傷 '+fmt(j.怪物承傷*0.5)+'。公平論武觸發無欲無求時，回復 '+fmt(hp*0.35)+' 點氣血。'
  case '時雨茁芽':
   return '自身承傷 '+fmt(j.副本承傷*0.8)+'  ·  江湖遊俠傷害 '+fmt(j.遊俠傷害*1.045)
  default:return ''
 }
}
