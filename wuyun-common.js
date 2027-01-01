// 全職業共用盤面與小天賦。專屬節點由 wuyun-職業.js 登記。
// 星位編號也是舊存檔的索引，調整座標時不要改動編號。
const starIcons=["var(--starIcons0)","var(--starIcons1)","var(--starIcons2)","var(--starIcons3)","var(--starIcons4)","var(--starIcons5)","var(--starIcons6)","var(--starIcons7)","var(--starIcons8)","var(--starIcons9)","var(--starIcons10)","var(--starIcons11)","var(--starIcons12)","var(--starIcons13)","var(--starIcons14)","var(--starIcons15)","var(--starIcons16)","var(--starIcons17)","var(--starIcons18)","var(--starIcons19)","var(--starIcons20)","var(--starIcons21)","var(--starIcons22)","var(--starIcons23)","var(--starIcons24)","var(--starIcons25)","var(--starIcons26)","var(--starIcons27)","var(--starIcons28)","var(--starIcons29)","var(--starIcons30)","var(--starIcons31)","var(--starIcons32)","var(--starIcons33)","var(--starIcons34)","var(--starIcons35)","var(--starIcons36)","var(--starIcons37)","var(--starIcons38)"]
const compassNodes={
 中:[[767,307,0,116,116],[864,382,2,60,64],[669,270,1,60,64]],
 上:[[767,224,3],[767,165,4],[655,180,5],[879,180,5],[767,109,6],[616,131,7],[918,131,7],[565,62,8,115,72],[767,36,9,115,72],[985,62,10,115,72]],
 左:[[600,327,11],[504,327,12],[404,327,13],[537,254,14],[521,405,15],[452,228,5],[434,430,5],[371,201,5],[340,460,5],[249,327,16,155,117]],
 右:[[935,327,17],[1032,327,18],[1132,327,19],[998,254,20],[1011,405,21],[1083,228,5],[1102,430,5],[1162,201,5],[1197,460,5],[1276,327,22,155,117]],
 下:[[767,439,23],[767,506,24],[767,575,25],[644,486,5],[890,486,5],[598,547,26],[938,547,26],[518,635,27,135,96],[767,664,28,135,96],[1014,635,29,135,96]]
}
const constellation=Object.entries(compassNodes).flatMap(([dir,list])=>list.map(([x,y,icon,w=81,h=55],i)=>({id:dir+String(i+1).padStart(2,'0'),x,y,icon,w,h})))
const starPlans=()=>Object.fromEntries(schools.flatMap(job=>['競技','副本'].map(mode=>[job+mode,''])))
const orbitBranches={
 上03:{name:'絕電',stats:{攻擊:160,元素攻擊:40},extra:'額外攻擊',step:100,trigger:'氣血大於 80% 時額外提升攻擊。'},
 上04:{name:'刃影',stats:{元素攻擊:100,攻擊:60},extra:'額外元素攻擊',step:65,trigger:'氣血大於 80% 時額外提升元素攻擊。'},
 下04:{name:'武耀',stats:{流派克制:250,氣血上限:3000},extra:'額外流派克制',step:75,trigger:'造成傷害或治療時，依附近友方人數額外提升流派克制，最多計 5 人。'},
 下05:{name:'奔星',stats:{流派抵禦:250},extra:'額外流派抵禦',step:250,trigger:'受到強控時額外獲得流派抵禦和護盾，持續 5 秒，冷卻 20 秒。比武大會的護盾為原值的 25%。'}
}
const starStats={
 ...Object.fromEntries(Object.entries(orbitBranches).map(([id,t])=>[id,[t.name,t.stats]])),
 上01:['禦敵',{首領克制:250,首領抵禦:520}],上02:['枕戈',{首領克制:250,首領抵禦:520}],上05:['百戰',{首領克制:250,氣血上限:4800}],
 上06:['不動',{會心:105,氣血上限:3800}],上07:['鐵壁',{會心:105,氣血上限:3800}],
 下01:['星曜',{流派克制:250,流派抵禦:520}],下02:['風華',{流派克制:250,流派抵禦:520}],下03:['天瑞',{流派克制:250,氣血上限:4800}],
 下06:['墨攻',{會心:105,氣血上限:3800}],下07:['碎瓊',{會心:105,氣血上限:3800}],
 右01:['禍斗',{命中:165,格擋:105}],右02:['護佑',{忽視元素抗性:85,氣血上限:4500}],右03:['萬鈞',{會心:70,防禦:470}],
 右04:['歸心',{元素攻擊:105,全元素抗性:150}],右05:['速刃',{攻擊:170,防禦:420}],
 左01:['御心',{命中:165,會心抗性:90}],左02:['化解',{元素攻擊:105,氣血上限:4500}],左03:['矯準',{會心:70,防禦:470}],
 左04:['困鬥',{破防:250,氣血上限:4500}],左05:['沉舟',{忽視元素抗性:85,氣血上限:4500}]
}

// 未確認的共通小節點只記錄點數。
const orbitLayout={
 north:{title:'副本天賦池',slots:['上08','上09','上10'],labels:['左上','正上','右上']},
 side:{title:'通用進階天賦池',slots:['左10','右10'],labels:['最左','最右']},
 south:{title:'競技天賦池',slots:['下08','下09','下10'],labels:['左下','正下','右下']}
}
const wuyunJobs=new Map()
function defineWuyun(job,profile){
 if(wuyunJobs.has(job))throw Error('武韻職業重複 '+job)
 const groups=Object.entries(orbitLayout).map(([key,layout])=>{
  const list=profile.pools[key]
  return {...layout,list,defaults:profile.defaults?.[key]||[],art:list.map(t=>t.art||'')}
 })
 wuyunJobs.set(job,{...profile,groups})
 return groups
}
function orbitProfile(job=d.hero.job){
 const profile=wuyunJobs.get(job)
 if(!profile)throw Error('未載入武韻設定 '+job)
 return profile
}
function groupForStar(id,job){
 return orbitProfile(job).groups.find(g=>g.slots.includes(id)&&g.list.length)
}
const talentOwner=(p,g,i)=>g.slots.find(id=>p.ranks[id]&&p.pools[id]===g.list[i].name)
const starParent={},outerPools=Object.fromEntries(Object.values(orbitLayout).flatMap(g=>g.slots.map(id=>[id,true])))
for(const side of ['上','下','左','右']){
 const parents=side==='上'?[0,1,2,2,2,5,5,6,5,7]:side==='下'?[0,1,2,2,2,3,3,6,3,7]:[0,1,2,2,2,3,3,6,7,3]
 const code=i=>side+String(i).padStart(2,'0')
 parents.forEach((v,i)=>{
  const id=code(i+1)
  starParent[id]=v?code(v):'中01'
 })
}
starParent.中02=starParent.中03='中01'
const starMax=id=>id==='中01'?2:id[0]==='中'||outerPools[id]?1:3
function opposed(ids,id){return ids.some(x=>x[0]==='上'&&id[0]==='下'||x[0]==='下'&&id[0]==='上')}

for(const {id} of constellation)if(starMax(id)===3&&!(id in starStats))starStats[id]=null

// 以職業及競技／副本分開儲存，每個職業共用同一套小天賦定義。
function normalizeOrbit(raw){
 const ranks={},pools={},choices={},ids=[]
 for(const id in outerPools){const list=raw.choices?.[id];if(Array.isArray(list))choices[id]=[...new Set(list.filter(x=>typeof x==='string').map(x=>x.trim().slice(0,32)).filter(Boolean))].slice(-32)}
 for(const {id} of constellation){
  if(starParent[id]&&!ranks[starParent[id]]||opposed(ids,id))continue
  const rank=Number(raw.ranks?.[id])
  if(!Number.isInteger(rank)||rank<=0)continue
  if(id==='中02'&&!['war','raid','pending'].includes(raw.talent))continue
  ranks[id]=Math.min(starMax(id),rank)
  ids.push(id)
  if(outerPools[id]&&typeof raw.pools?.[id]==='string')pools[id]=raw.pools[id].trim().slice(0,32)
 }
 return {ranks,pools,choices,ids,lv:ranks.中01||0,talent:ranks.中02?raw.talent:''}
}
function decodeOrbit(raw){
 if(typeof raw==='string'&&raw.startsWith('{')){try{return normalizeOrbit(JSON.parse(raw))}catch{}}
 const tokens=typeof raw==='string'?raw.split(','):[],ranks={}
 if(tokens[0]==='v2')for(const {id} of constellation)if(tokens.includes(id))ranks[id]=id==='中01'&&tokens.includes('max')?2:1
 return normalizeOrbit({ranks,talent:tokens.includes('war')?'war':tokens.includes('raid')?'raid':'pending'})
}
function packOrbit(p){const {ranks,talent,pools,choices}=normalizeOrbit(p);return JSON.stringify({ranks,talent,pools,choices})}
function usedOrbit(p){return p.ids.reduce((sum,id)=>sum+(id[0]==='中'?0:outerPools[id]?2:p.ranks[id]),0)}
function effectRank(p,id){const n=p.ranks[id]||0;return n+(n&&p.lv===2&&starMax(id)===3?1:0)}
function orbitStats(p){
 const stats={}
 for(const id of p.ids)for(const [key,value] of Object.entries(starStats[id]?.[1]||{}))stats[key]=(stats[key]||0)+value*effectRank(p,id)
 return stats
}
function addOrbitStats(s){
 for(const [key,value] of Object.entries(orbitStats(orbitData())))add(s,key==='全元素抗性'?'元素抗性':key,value)
}
function readStarPlans(raw){
 const out=starPlans()
 for(const k in out)out[k]=packOrbit(decodeOrbit(raw?.[k]))
 return out
}
function orbitData(){
 const p=decodeOrbit(d.starPlans?.[d.hero.job+d.starMode])
 for(const g of orbitProfile().groups.filter(g=>g.list.length))for(const id of g.slots){
  if(!p.ranks[id])continue
  const name=p.pools[id]?.replace(/[・．]/g,'·').replace(/\s/g,'').replace('刹那','剎那')
  const i=g.list.findIndex(t=>t.name===name)
  if(i>=0)p.pools[id]=g.list[i].name
  if(i<0||talentOwner(p,g,i)!==id){delete p.ranks[id];delete p.pools[id]}
 }
 return normalizeOrbit(p)
}

function selectedTalents(p,job=d.hero.job){
 const {center,groups}=orbitProfile(job)
 const active=[]
 for(const id of ['中01','中02','中03']){
  const node=center[id],talent=node.options?node.options[p.talent]:node
  if(talent&&!talent.pending&&p.ranks[id]>=(talent.minRank||1))active.push(talent)
 }
 for(const g of groups)for(const [i,t] of g.list.entries())if(!t.pending&&talentOwner(p,g,i))active.push(t)
 return active
}
function starBonuses(stats){
 const p=orbitData()
 let hp=0
 for(const t of selectedTalents(p)){
  for(const [key,v] of Object.entries(t.stats||{}))add(stats,key,v)
  hp+=t.hpPct||0
 }
 orbitProfile().apply?.(stats,p)
 return hp
}
function orbitHas(key,p=orbitData()){
 return selectedTalents(p).some(t=>t.key===key)
}
function skillStatus(name,job=d.hero.job){
 const owner=job==='百家'||(job==='追加效果'&&name==='一夢千一')?d.hero.job:job
 return wuyunJobs.get(owner)?.skillStatus?.(name,owner)||''
}
function northFactor(...args){return orbitProfile().northFactor?.(...args)??1}
function sideReport(...args){return orbitProfile().sideReport?.(...args)||''}
function arenaBuffs(...args){return orbitProfile().arenaBuffs?.(...args)||''}
function bladeReport(...args){return orbitProfile().bladeReport?.(...args)||''}
function goldSkills(html){return orbitProfile().highlight?.(html)??html}
const northText=f=>f===1?'':' · 武韻 ×'+Number(f.toFixed(4))
let talentPreview=-1
let starSelect='',starNumbers=false,starFit=true,starPanel=''
