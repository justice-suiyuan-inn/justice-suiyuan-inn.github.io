const statPairs=['怪物克制','首領克制','建築克制','流派克制','流派抵禦','怪物抵禦','首領抵禦','技能增強','技能減免']
function panelValue(a,k){
 if(elementStats.includes(k))return elementBase(a,k)
 if(k==='怪物克制'||k==='怪物克制%'){
  const unit=k.endsWith('%')?'%':''
  return ((a['首領克制'+unit]||0)+(a['建築克制'+unit]||0))/2
 }
 return a[k]||0
}
function displayStat(a,k){
 const val=x=>Number(panelValue(a,x)),pct=x=>val(x).toFixed(x==='傷害減免%'?2:1)+'%'
 if(statPairs.includes(k))return (k==='怪物克制'?String(+val(k).toFixed(2)):fmt(val(k)))+' / '+pct(k+'%')
 if(k.endsWith('攻擊區間')){
  const kind=k.slice(0,2)
  if(k==='攻擊區間'||kind+'攻擊'===attackKey(d.hero.job))return fmt(a.最小攻擊)+'–'+fmt(a.最大攻擊)
  return Number.isFinite(a[kind+'最小攻擊'])&&Number.isFinite(a[kind+'最大攻擊'])?fmt(a[kind+'最小攻擊'])+'–'+fmt(a[kind+'最大攻擊']):'—'
 }
 if(k==='攻擊速度'||k==='攻擊範圍')return val(k).toFixed(3)
 if(k.endsWith('%'))return pct(k)
 if(k==='移動速度')return val(k).toFixed(1)
 return Number.isInteger(val(k))?fmt(val(k)):val(k).toFixed(1)
}
function statSections(statPanel){
 const basicKeys=Object.keys(base)
 const iron=d.hero.job==='鐵衣',guard=iron&&d.hero.stance==='御'
 if(iron)basicKeys.splice(1,0,'怒氣')
 if(healing())basicKeys[basicKeys.indexOf('副本進攻能力')]='副本治療能力'
 if(guard)basicKeys[basicKeys.indexOf('副本進攻能力')]='防守能力'
 if(d.hero.job==='血河')basicKeys.splice(1,0,'不屈')
 return statPanel('◇　基礎',[...basicKeys,'氣血回復'])+
  statPanel('⚔　攻擊',['攻擊區間',...(healing()?['治療強度']:[]),...split('命中 會心 會心率% 會心傷害% 流派技能傷害% 流派技能冷卻縮減% 治療效果% 受到治療% 破盾 元素攻擊 控制增強 流派克制 內功克制 外功克制 怪物克制 技巧克制 忽視元素抗性 破防 技能增強 增傷%')])+
  statPanel('♢　防禦',split('防禦 格擋 會心抗性 會心防禦% 氣盾 元素抗性 控制抗性 流派抵禦 內功抵禦 外功抵禦 怪物抵禦 首領抵禦 傷害減免% 技能減免 技能傷害減免%'))
}
function statChildren(k){
 if(k==='元素攻擊')return elementStats
 if(k==='攻擊區間')return ['外功攻擊區間','內功攻擊區間','攻擊速度','攻擊範圍']
 if(k==='怪物克制')return ['首領克制','建築克制']
 if(k==='防禦'||k==='氣盾'||k==='元素抗性'||k==='格擋')return ['外功'+k,'內功'+k]
 if(k==='會心抗性')return ['抗外會心','抗內會心']
 return []
}
