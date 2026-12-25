// 一般元素攻擊是獨立欄位。職業表若未列單系基礎值，先以一般元素攻擊起算。
const elementStats=[...'火雷冰金木土水風'].map(k=>k+'攻擊')
const scaledAttacks=['最小攻擊','最大攻擊','元素攻擊',...elementStats]
function elementBase(a,key){
 return Number.isFinite(a[key])?a[key]:(a.元素攻擊||0)
}
function skillElement(a,m){
 const type=m.element||window.showSuiyuanAtlas.elementOf(m)
 const key=type+'攻擊'
 const element=elementStats.includes(key)?type:''
 return {element,elementValue:element?elementBase(a,key):a.元素攻擊||0}
}

// SOJ_Marginal_14 的等級換算。89 是展示設定，非已核實的賽季參數。
const combatModels=['等級公式 14（推估）','固定常數（舊版）']
const modelDefaults={攻防模型:combatModels[0],賽季係數:89,我方等級:89,目標等級:89,競技會心等級:89}
function restoreModel(z){
 const custom=z.防禦常數!==50000||z.抗性常數!==20000||z.會心常數!==3136||z.克制常數!==50000
 if(!combatModels.includes(z.攻防模型))z.攻防模型=combatModels[custom?1:0]
 for(const [k,v] of Object.entries(modelDefaults))if(typeof v==='number'&&!(Number.isFinite(z[k])&&z[k]>=1))z[k]=v
}
function combat14(z,pve,gap,extra,defense,pierce,resist,ignore,defPct,resPct){
 const S=Math.max(1,z.賽季係數),l1=Math.max(1,z.我方等級),l2=Math.max(1,z.目標等級)
 const level=pve?Math.max(l2,69):Math.max(1,z.競技會心等級)
 const kc=.46*Math.max(S,level)**1.8
 const c=cap(Math.max(.05,Math.min(1,1.15*gap/(gap+kc)))+extra)
 const high=S>69&&l1>69&&l2>69
 const power=Math.max(S,l2)**1.8
 const kd=!pve&&l1===69?1.4*l1**1.8:(high?3.2:1.4)*power
 const kr=(S>69?.8:.26)*power
 const def=Math.max(0,defense*Math.max(.5,1-defPct/100)-pierce)
 const res=Math.max(0,resist*Math.max(0,1-resPct/100)-ignore)
 const P=1-Math.min(.8,def/(def+kd)+(high?.1:0))
 const Q=1-Math.min(.75,res/(res+kr))
 return {c,P,Q}
}
function splitDamage14(parts,net,P,Q){
 const rate=parts.atkRate
 const a=rate>0?parts.physical/rate:parts.physical
 const phys=parts.physical===0&&rate===0?0:Math.max(Math.max(1,a+net)*P,.15*a)*(rate||1)
 const E=parts.elementValue
 const elem=Math.max(Math.max(1,E)*Q,.15*E)*parts.elemRate
 return {phys,elem}
}
