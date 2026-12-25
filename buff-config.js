const buffConfig=(()=>{
 const statGroups=[
 ['基礎','氣血上限 氣血回復 力量 氣海 根骨 身法 耐力 移動速度 輕功 輕功回復速度%'],
 ['攻擊','最小攻擊 最大攻擊 攻擊速度 攻擊範圍 命中 會心 會心率% 會心傷害% 破防 破盾 元素攻擊 忽視元素抗性 忽視防禦% 忽視全元素抗性% 忽視減傷% 增傷% 流派技能傷害% 流派技能冷卻縮減% 技能增強 技能增強% 控制增強 技巧克制 治療強度 治療效果% 受到治療%'],
 ['克制','首領克制 首領克制% 建築克制 建築克制% 流派克制 流派克制% 內功克制 外功克制'],
 ['防禦','外功防禦 內功防禦 外功格擋 內功格擋 格擋比例% 抗外會心 抗內會心 會心防禦% 內功抵禦 外功抵禦 內功氣盾 外功氣盾 內功元素抗性 外功元素抗性 氣盾 護盾 元素抗性 遠程抗性% 控制抗性 技能減免 技能減免% 技能傷害減免% 傷害減免% 內外功減傷%'],
 ['抵禦','流派抵禦 流派抵禦% 首領抵禦 首領抵禦% 怪物抵禦 怪物抵禦%']
 ].map(([name,s])=>[name,split(s)])
 const flat=[...elementStats,'攻擊','防禦','格擋','會心抗性',...statGroups.flatMap(r=>r[1])]
 const scale=split('攻擊 元素攻擊 會心 命中 破防 破盾 防禦 格擋 會心抗性 氣血上限 移動速度 攻擊速度 治療強度 力量 氣海 根骨 身法 耐力').map(k=>'×'+k)
 const allowed=new Set([...flat,...scale])
 function read(raw){
  const picks=Object.create(null)
  for(const [k,v] of Object.entries(raw?.picks||{}).slice(0,800))if(k.length<240&&Number.isInteger(v)&&v>=-1&&v<50)picks[k]=v
  const custom=(Array.isArray(raw?.custom)?raw.custom:[]).filter(x=>typeof x?.src==='string'&&x.src.length<200&&allowed.has(x.k)&&Number.isFinite(x.val)&&Math.abs(x.val)<=1e7&&x.val!==0&&Number.isFinite(x.sec)&&x.sec>=0&&x.sec<=3600).slice(0,180).map(({src,k,val,sec,start,off})=>({src,k,val,sec,start:!!start,off:!!off}))
  return {picks,custom,opening:!!raw?.opening,elapsed:Number.isFinite(raw?.elapsed)?Math.min(3600,Math.max(0,raw.elapsed)):0}
 }
return {statGroups,flat,scale,allowed,read}
})()
