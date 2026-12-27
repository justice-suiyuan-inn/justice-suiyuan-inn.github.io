const blankMove=()=>({...timing,mods:[],...move('',1)})
const lanes=[['百家','育寵','群俠'],['百家','育寵','群俠'],['絕技'],...array(4,()=>['本家','潛學']),['本家','潛學','百家','育寵']]
const sharedSkills=Object.fromEntries(['百家','育寵','群俠','絕技'].map(k=>[k,Object.keys(skillCatalogue[k])]))
function dbMove(n,count=0,arena=false){
 if(n==="旋風腿·掃境"&&d.hero.job==="鐵衣")return {...dbMove("旋風腿",count,arena),name:n}
 if(d.hero.job==='碎夢'&&n==='千刃一念')return {...move(n,count),rate:84.15,elem:84.15}
 if(d.hero.job==='碎夢'&&n==='一夢千一')return {...dreamStrike(),count}
 if(nativeGate(n))return {...move(n,count),...gateDefaults()}
 if(ult53[n])return {...move(n,count),...ultParams(n)}
 if(borrowed(n))return {...move(n,count),...studyDefaults(n)}
 const known=dreamForm(n)
 return {...move(n,count),...(known?dreamParams(known,arena):window.showSuiyuanAtlas.has(d.hero.job,n)?window.showSuiyuanAtlas.default67(n)||{rate:0,elem:0}:{})}
}

const specialsByJob=Object.fromEntries(Object.entries(skillPacks).filter(([,p])=>p.specials).map(([job,p])=>[job,p.specials]))
// 特殊技能的身分不因目前姿態改變，避免清單隱藏後又被當成本家技能。
function stanceAllows(job,name,mode=d?.hero?.suMode){
 const required=skillPacks[job]?.stances?.[name]
 return !required||required===(mode||'天問')
}
function suBasic(n){return n===skillPacks.素問.basicAttack.天問||n===skillPacks.素問.basicAttack.素心}
const specialsFor=(job,mode)=>(specialsByJob[job]||[]).filter(s=>stanceAllows(job,s.name,mode))
const specialOf=(job,name)=>(specialsByJob[job]||[]).find(v=>v.name===name||v.variants?.includes(name)||(v.name==='碎影'&&name==='碎影·斬'))
const ruinNames=['無盡·滅','無盡·寂滅']
const ruinIndex=name=>ruinNames.indexOf(name.replace(/[・．·\s]/g,'').replace(/^無盡(寂?滅)$/,'無盡·$1'))
const isRuin=name=>ruinIndex(name)>=0
function ruinReady(){
 return orbitHas('無盡·寂滅')
}
const soulNames=['影攝魂','影攝魂·遁']
const isSoul=n=>soulNames.includes(n)
const oldSoul=n=>['影攝魂·反照','影攝魂·虛'].includes(n)
function soulTalent(i){return i===2?orbitHas('影攝魂·遁'):i===3&&orbitHas('影攝魂·反照')}
function allowSoul(n,i){
 return !oldSoul(n)&&(!isSoul(n)||(n===soulNames[0]||soulTalent(2))&&!d.hero.skills.some((m,j)=>i!==j&&equipped(m)&&isSoul(m.name)))
}
// 本家清風、星海與約定隨當前武韻改名，原配置保留同一招的等級、次數與詞條。
function isQingfeng(n){return n==='清風垂露'||n==='清風·華筵'}
function linkedBase(n){
 if(n==='星落花海'||n==='星海·天隕')return '星落花海'
 return isQingfeng(n)?'清風垂露':n==='約定'||n==='約定·聚霓'?'約定':''
}
function linkedName(n){
 const base=linkedBase(n)
 if(!base)return n
 const talent=base==='星落花海'?'星海·天隕':base==='約定'?'約定·聚霓':'清風·華筵'
 return d?.hero.job==='素問'&&orbitHas(talent)?talent:base
}
function currentLinked(job,n){
 return job!=='素問'||n===linkedName(n)
}
function gatedBase(n){
 return orbitProfile().branchBase?.[n]
}
function branchLocked(n){
 return !!gatedBase(n)&&(n==='鐵壁·擎岳'||!orbitHas(n))
}
const branchState=()=>Object.keys(orbitProfile().branchBase||{}).reduce((bits,n,i)=>bits+(orbitHas(n)?128*2**i:0),0)+Number(shadowReady())+2*Number(ruinReady())+4*Number(soulTalent(2))+8*Number(soulTalent(3))+16*orbitData().lv+64*Number(!!orbitData().ranks.中03)
function allowRuin(name,i){
 if(!isRuin(name))return true
 return d.hero.job==='碎夢'&&(ruinIndex(name)===0||ruinReady())&&!d.hero.skills.some((m,j)=>j!==i&&equipped(m)&&isRuin(m.name))
}
const isBlade=n=>['荊軻現匕','荊軻·影絕'].includes(n)
const hasOtherBlade=i=>d.hero.skills.some((s,j)=>i!==j&&equipped(s)&&isBlade(s.name))
const specialProc=m=>schools.some(job=>{const s=specialOf(job,m.name);return s&&!s.displayOnly})
const procNames=['其餘傷害','一夢千一','一夢千一·斬滅','內功·灼鋒淨域']
function skillPools(job,mode){
 return {...sharedSkills,絕技:sharedSkills.絕技.filter(n=>classAllowed(n,job)),本家:split(book[job]).filter(n=>stanceAllows(job,n,mode)&&currentLinked(job,n)&&!specialOf(job,n)&&n!=='普通攻擊'),潛學:Object.entries(study).filter(([k])=>k!==job).flatMap(([,v])=>split(v))}
}
function category(m,job,mode){
 const name=commonName(m.name).trim().replace(/\s+/g,'').replace(/[・．]/g,'·')
 if(!name||name==='普通攻擊'||!classAllowed(name,job)||!stanceAllows(job,name,mode))return ''
 if(job==='素問'&&linkedBase(name))return '本家'
 for(const [k,v] of Object.entries(skillPools(job,mode)))if(v.includes(name))return k
 if(procNames.includes(name)||specialOf(job,name))return ''
 if(schools.some(j=>split(book[j]).includes(name)))return m.customType==='潛學'?'潛學':''
 return m.customJob&&m.customJob!==job?'':m.customType||''
}
function permits(list,i,k,job){
 return !!lanes[i]?.includes(k)&&(k!=='潛學'||!list.some((m,j)=>j!==i&&equipped(m)&&category(m,job)===k))
}
function readSkillLevels(raw){
 return Object.fromEntries(Object.entries(raw||{}).filter(([k,v])=>k.startsWith('lv:')&&k.length<=200&&Number.isSafeInteger(v)&&v>0&&v<=1e9))
}
// 0、2 為職業固定格，3～8 為下排，9 起為可切換區。
const smallName=(job,mode='天問')=>job==='素問'&&mode==='素心'?'素心':fixedSmall[job]||job+'專屬'
const traitLabel=i=>i===3?'下排第 1 格（防）':['本門大特質','第二大特質','本門小特質'][i]||(i<9?'下排第 '+(i-2)+' 格':'上排切換區第 '+(i-8)+' 格')
const closedTrait=i=>i===8
const lockedTrait=i=>i===0||i===2||closedTrait(i)
const majorName=n=>!!studyOwner(n)||Object.values(majorTraits).includes(n)
const traitType=x=>x.n==='極意'?'職業固定':(['天問','素心'].includes(x.n)||majorName(x.n))?'大特質':x.g==='江湖'?'江湖特質':x.g==='賽季'||x.g==='歷代賽季'?'賽季特質':x.g==='閒遊'?'閒遊':'流派特質'
const defenseTraits=new Set([...schoolTraitEntries,...seasonTraitEntries,...jianghuTraitEntries].filter(([,x])=>x.g!=='歷代賽季'&&x.tag?.split(' ').includes('防禦')).map(([,x])=>x.n))
function traitFits(h,i,n){
 if(h.job!=='碎夢'&&(n==='孤鴻影'||n==='刀意'))return false
 if(n==='一夢千一'||n==='一夢千一·斬滅'||n==='斬滅'||n==='弈策制變'||n==='弈策制變·關'||i===3&&!defenseTraits.has(n))return false
 if(suPinned(n)||Object.values(majorTraits).includes(n)||studyOwner(n)===h.job||n?.endsWith('專屬大特質')||h.job!=='素問'&&['清輝抱玉','惜花'].includes(n))return false
 if(!n||lockedTrait(i)||i<0||i>=h.load.特質.length||n===majorTraits[h.job]||Object.values(fixedSmall).includes(n))return false
 return majorName(n)===(i===1||i===9&&!h.traitSplit)
}
// 裝配上限只計算目前使用的格位。自動生效的分支與保留配置不占名額。
const traitLimits={賽季:1,江湖:2}
const limitedTraits=new Map([...seasonTraitEntries,...jianghuTraitEntries]
 .filter(([,x])=>!x.passive).map(([,x])=>[x.n,x.g==='歷代賽季'?'賽季':x.g]))
const traitKey=n=>n.trim().replace(/[・．]/g,'·').replace(/^背水引刀$/,'背水飲刀').replace(/^奕策制變/,'弈策制變')
function traitCount(h,group,skip=-1){
 return h.load.特質.filter((v,j)=>j!==skip&&equipped(v)&&limitedTraits.get(traitKey(v.name))===group).length
}
function traitAvailable(h,i,n,replace=true){
 if(!n)return false
 const key=traitKey(n),group=limitedTraits.get(key),skip=replace?i:-1
 return traitFits(h,i,key)&&(!group||traitCount(h,group,skip)<traitLimits[group])&&
  !h.load.特質.some((v,j)=>j!==skip&&equipped(v)&&traitKey(v.name)===key)
}
function arrangeTraits(h){
 const prev=h.load.特質,legacy=typeof h.traitSplit!=='boolean'
 if(legacy)h.traitSplit=prev.filter(v=>equipped(v)&&!majorName(v.name)&&v.name!==smallName(h.job,h.suMode)).length>5
 // 移除舊存檔的候補與另一組格位，僅保留目前可裝配的特質。
 delete h.traitAlt
 delete h.traitSpare
 const cells=array(h.traitSplit?11:10,()=>item())
 h.load.特質=cells
 const waiting=[]
 const pins=[nativeMajor(h.job),null,smallName(h.job,h.suMode)]
 for(const i of [0,2]){
  const n=pins[i],v=prev.find(x=>x.name===n)
  cells[i]=v||item(n)
  if(cells[i].name.endsWith('專屬'))cells[i].mods=[]
  delete cells[i].off
 }
 prev.forEach((v,i)=>{
  if(cells.includes(v)||v.name==='弈策制變')return
  if(!legacy&&lockedTrait(i)&&!closedTrait(i))return
  if(v.off||!v.name||Object.values(fixedSmall).includes(v.name)||pins.includes(v.name))return
  if(!legacy&&traitAvailable(h,i,v.name))cells[i]=v
  else waiting.push(v)
 })
 for(const v of waiting){
  const i=cells.findIndex((x,j)=>!x.name&&traitAvailable(h,j,v.name))
  if(i>=0){cells[i]=v;continue}
  // 舊配裝已滿時，讓其他位置的防禦特質移到防禦格，移位後仍占原類別名額。
  const j=cells.findIndex((x,k)=>!cells[3].name&&equipped(x)&&traitFits(h,3,x.name)&&traitAvailable(h,k,v.name,false))
  if(j>=0){cells[3]=cells[j];cells[j]=v}
 }
}
function switchTraitMode(h,splitMode){
 if(h.traitSplit===splitMode)return
 h.load.特質.splice(9)
 h.traitSplit=splitMode
 arrangeTraits(h)
}

function arrangeSkills(x){
 arrangeTraits(x.hero)
 syncInnerRegion(x)
 const h=x.hero,old=h.skills,chosen=old[x.choice],slots=array(8,blankMove)
 h.reserve??=[];h.procs??=[]
 for(const m of [...old,...h.reserve,x.duel,x.manual?.['m:潛學:立闕為牢'],x.manual?.['m:立闕為牢']]){
  if(m?.name!=='立闕為牢'||m.gate57)continue
  const cross=m===x.manual?.['m:潛學:立闕為牢']||m.studyMode==='潛學'||m.customType==='潛學'
  if(m.rate===m.elem&&!m.flat&&!m.ref&&m.hits===1){
   if(cross&&m.rate===216)m.rate=m.elem=144
   if(!cross&&h.job==='滄瀾'&&[0,100].includes(m.rate))Object.assign(m,gateDefaults())
  }
  m.gate57=true
 }
 const retired=m=>nativeOnly54.has(m?.name)&&(m.studyMode==='潛學'||m.customType==='潛學')
 old.forEach((m,i)=>{if(retired(m))old[i]=blankMove()})
 h.reserve=h.reserve.filter(m=>!retired(m))
 h.procs=h.procs.filter(m=>!retired(m))
 if(retired(x.duel)||!classAllowed(x.duel?.name,h.job)){
  if(x.group!=='攜帶技能')x.group=h.job
  x.duel=move(split(book[h.job])[0])
 }
 for(const n of nativeOnly54.keys())if(x.manual)delete x.manual['m:潛學:'+n]
 h.skillLevels=readSkillLevels(h.skillLevels)
 // 舊存檔優先保留當前姿態的逐招等級，之後只保存一份。
 if(h.skillLevels['lv:素問:靈犀']){
  if(!h.skillLevels['lv:素問:彩翼']||h.job==='素問'&&h.suMode==='天問')h.skillLevels['lv:素問:彩翼']=h.skillLevels['lv:素問:靈犀']
  delete h.skillLevels['lv:素問:靈犀']
 }
 if(h.skillLevels['lv:素問:點絳']){
  if(!h.skillLevels['lv:素問:飄絮']||h.job==='素問'&&h.suMode==='素心')h.skillLevels['lv:素問:飄絮']=h.skillLevels['lv:素問:點絳']
  delete h.skillLevels['lv:素問:點絳']
 }
 // 舊版若曾儲存分支等級，以江月見重山為準。
 if(h.skillLevels['lv:素問:江月·遺光']){
  h.skillLevels['lv:素問:江月見重山']??=h.skillLevels['lv:素問:江月·遺光']
  delete h.skillLevels['lv:素問:江月·遺光']
 }
 if(h.skillLevels['lv:素問:翩飛·舞絛']){
  h.skillLevels['lv:素問:翩飛']??=h.skillLevels['lv:素問:翩飛·舞絛']
  delete h.skillLevels['lv:素問:翩飛·舞絛']
 }
 for(const branch of ['清風·華筵','約定·聚霓','星海·天隕']){
 const oldKey='lv:素問:'+branch,baseKey='lv:素問:'+linkedBase(branch)
 if(h.skillLevels[oldKey]){
  if(!h.skillLevels[baseKey]||h.job==='素問'&&old.some(m=>m.name===branch&&equipped(m)))h.skillLevels[baseKey]=h.skillLevels[oldKey]
  delete h.skillLevels[oldKey]
 }
 }
 for(const [sky,heal] of [['翩飛','扶風'],['星落花海','約定']]){
  const owner='lv:素問:'+(sky==='翩飛'?sky:heal),alt='lv:素問:'+(sky==='翩飛'?heal:sky)
  if(!h.skillLevels[alt])continue
  if(!h.skillLevels[owner]||h.job==='素問'&&alt==='lv:素問:'+(h.suMode==='素心'?heal:sky))h.skillLevels[owner]=h.skillLevels[alt]
  delete h.skillLevels[alt]
 }
 if(!h.skillLevels['lv:meta:base63']){
  for(const k of Object.keys(h.skillLevels)){
   const [,job,n]=k.split(':')
   h.skillLevels[k]=Math.max(1,h.skillLevels[k]-craftLevel63(n,h,job))
  }
  h.skillLevels['lv:meta:base63']=1
 }
 // 舊存檔的「覺」共用群俠原招的倍率、等級與自訂設定。
 for(const m of [...old,...h.reserve,x.duel])if(m?.name)m.name=commonName(m.name)
 for(const [prefs,prefix] of [[h.skillLevels,/^lv:[^:]+:/],[x.manual,/^m:/]]){
  for(const k of Object.keys(prefs||{})){
   const start=k.match(prefix)?.[0]
   if(!start)continue
   const n=start+commonName(k.slice(start.length))
   if(n===k)continue
   prefs[n]??=prefs[k]
   if(prefs[n]?.name)prefs[n].name=commonName(prefs[n].name)
   delete prefs[k]
  }
 }
 h.draw=[1,2,3].includes(h.draw)?h.draw:1
 h.blades=Number.isInteger(h.blades)&&h.blades>=0&&h.blades<=5?h.blades:5
 for(const m of [...old,...h.reserve,x.duel])if(m&&studyOwners.has(m.name)){
  const cross=borrowed(m.name,h.job)
  if(cross&&(m.studyMode!=='潛學'||(['蔽日','攝神追命','飛鯊','立闕為牢','剎那'].includes(m.name)&&!m.rate&&!m.elem&&!m.flat&&!m.ref)))Object.assign(m,studyDefaults(m.name),{interval:0,file56:true})
  if(!cross&&m.studyMode==='潛學')Object.assign(m,move(m.name,m.count),{rate:0,elem:0,interval:0},m.name==='立闕為牢'?gateDefaults():{})
 }
 // 只補舊名錄留下的空白倍率，保留手動設定及參照傷害。
 if(h.job==='素問')for(const m of [...old,...h.reserve,x.duel]){
  if(['翩飛','翩飛·舞絛','星落花海','星海·天隕','花間','靈犀','驚羽','江月見重山','江月·遺光','落花舞風輕','落花·引風遊'].includes(m?.name)&&!m.rate&&!m.elem&&!m.flat&&!m.ref&&m.hits===1&&!x.manual?.['m:'+m.name]&&m.mode!=='圖 5 參照')
   m.rate=m.elem=skillPacks.素問.nativeCards[m.name].rate
 }
 for(const m of [...old,...h.reserve,x.duel])if(m&&ult53[m.name]&&m.rate===100&&m.elem===100&&!m.flat&&!m.ref&&m.hits===1&&!x.manual?.['m:'+m.name])Object.assign(m,ultParams(m.name))
 for(const m of [...old,...h.reserve,x.duel]){
  if(!m||m.file56||m.rate!==m.elem||m.flat||m.ref||x.manual?.['m:'+m.name]||x.manual?.['m:潛學:'+m.name])continue
  const prev=({劍破乾坤:[176],劍魂沖霄:[79,317],蒼冥無晝:[75,510,51],天遁白虹:[100],燼海焚蓮:[100],金剛鐵壁:[298],七擒索:[41],蛟龍震海:[40,137],蔽日:[129],攝神追命:[490],飛鯊:[52]})[m.name]
  const i=prev?.indexOf(m.rate)
  if(i>=0&&(ult53[m.name]||borrowed(m.name,h.job)))m.rate=m.elem=fileRates56[m.name][i]
  m.file56=true
 }
 for(const m of [...old,...h.reserve,x.duel])if(['狂發一怒','冰火絕滅','蝶舞清夢','流風輕雲','長歌獻君','九天雷引','大鬧天宮','萬想鷹揚','劍霄飛流'].includes(m?.name)&&m.rate===0&&m.elem===0&&!m.flat&&!m.ref&&!x.manual?.['m:'+m.name])Object.assign(m,ultParams(m.name))
 const used41=new Set(),usedShared=new Set()
 if(h.job==='碎夢'){
  for(const m of [...h.reserve,...h.procs,x.duel])if(m?.name){
   if(m.name==='斬滅'){
    if(m===x.duel)Object.assign(m,move('荊軻現匕'),{rate:273.9,elem:273.9})
    else m.name='一夢千一·斬滅'
   }
   else if(stages41.has(m.name))m.name=main41(m.name)
  }
 }
 let seenRuin=false,seenSoul=false
 for(const m of h.reserve)if(oldSoul(m.name))Object.assign(m,move(soulNames[0],m.count),{rate:150,elem:150})
 // 姿態互換時保留各自的次數、倍率和詞條。沒有對應招式時暫存原格位。
 if(h.job==='素問')old.forEach((m,i)=>{
  if(!equipped(m)||stanceAllows(h.job,m.name,h.suMode))return
  const next=skillPacks.素問.counterparts[m.name]
  if(!next){
   if(['花間','初綻','落霞','江月見重山','江月·遺光','落花舞風輕','落花·引風遊'].includes(m.name)){h.reserve.push({...m,stanceSlot:i});old[i]=blankMove()}
   return
  }
  const matches=v=>equipped(v)&&((linkedBase(v.name)||v.name)===next||next==='翩飛'&&v.name==='翩飛·舞絛')
  if(old.some(matches))return
  const saved=h.reserve.findIndex(matches),rate=skillPacks.素問.nativeCards[next]?.rate||0
  h.reserve.push(m)
  old[i]=saved>=0?h.reserve.splice(saved,1)[0]:{...blankMove(),...move(next,1),rate,elem:rate}
 })
 const pending=[]
 old.forEach((m,i)=>{
  if(!equipped(m)){if(m.name.trim()||m.mods.length)h.reserve.push(m);return}
  if(baiVersions(m.name)||Object.hasOwn(skillCatalogue.群俠,m.name)){
   if(m.name==='善惡斷')m.name=baiBase(m.name)
   const id=baiBase(m.name)
   if(usedShared.has(id)){h.reserve.push(m);return}
   usedShared.add(id)
  }
  if(h.job==='碎夢'&&m.name==='斬滅')m.name='一夢千一·斬滅'
  if(['鐵衣','素問'].includes(h.job)){
   const family=wuyunJobs.get(h.job).branchBase
   const base=family[m.name]||m.name
   if(Object.values(family).includes(base)){
    if(used41.has(base)){h.reserve.push(m);return}
    used41.add(base)
   }
  }
  if(h.job==='碎夢'&&merged41(m.name)){
   const family=main41(m.name)
   if(used41.has(family)||stages41.has(m.name)&&old.some(v=>equipped(v)&&!stages41.has(v.name)&&main41(v.name)===family)){
    h.reserve.push(m);return
   }
   used41.add(family)
   if(stages41.has(m.name))m.name=family
  }
  if(specialOf(h.job,m.name)?.displayOnly){h.reserve.push(m);return}
  if(procNames.includes(m.name)||specialProc(m)){h.procs.push(m);return}
  if(oldSoul(m.name)){
   const keep=old.some(v=>isSoul(v.name)&&equipped(v))
   Object.assign(m,move(soulNames[0],m.count),{rate:150,elem:150})
   if(keep){h.reserve.push(m);return}
  }
  if(isSoul(m.name)&&seenSoul){h.reserve.push(m);return}
  if(isSoul(m.name))seenSoul=true
  if(isRuin(m.name)){
   m.name=ruinNames[ruinIndex(m.name)]
   if(seenRuin){h.reserve.push(m);return}
   seenRuin=true
   if(m.mode==='手填倍率'&&m.rate===100&&m.elem===100&&!m.flat&&m.hits===1)m.rate=m.elem=276
  }
  const k=category(m,h.job,h.suMode)
  if(permits(slots,i,k,h.job))slots[i]=m
  else pending.push(m)
 })
 for(const m of pending){
  const k=category(m,h.job,h.suMode)
  const i=slots.findIndex((s,j)=>!equipped(s)&&permits(slots,j,k,h.job))
  if(i<0)h.reserve.push(m)
  else slots[i]=m
 }
 if(h.job==='素問'){
  const card=skillPacks.素問.nativeCards.飄絮
  const prior=h.procs.find(m=>m.name==='飄絮')
  h.procs=h.procs.filter(m=>!suBasic(m.name))
  const m=prior||{...blankMove(),...move('飄絮',0)}
  if(!card.parts.some(([,p])=>p===m.rate&&p===m.elem))m.rate=m.elem=card.rate
  Object.assign(m,{mode:'手填倍率',flat:0,hits:1})
  h.procs.push(m)
 }
 if(h.job==='碎夢'&&!h.procs.some(m=>m.name==='一夢千一'))h.procs.push({...dreamStrike(),count:0})
 if(h.job==='碎夢'&&!h.procs.some(m=>m.name==='碧血丹青'))h.procs.push({...blankMove(),...move('碧血丹青',0),rate:673.2,elem:673.2})
 if(h.job==='素問')h.reserve=h.reserve.filter(m=>{
  const i=m.stanceSlot
  if(!Number.isInteger(i)||!['花間','初綻','落霞','江月見重山','江月·遺光','落花舞風輕','落花·引風遊'].includes(m.name)||!stanceAllows(h.job,m.name,h.suMode))return true
  delete m.stanceSlot
  if(!lanes[i]?.includes('本家')||equipped(slots[i])||slots.some(s=>samePick(s.name,m.name)))return true
  slots[i]=m
  return false
 })
 h.skills=slots
 x.choice=Math.max(0,slots.indexOf(chosen)>=0?slots.indexOf(chosen):slots.findIndex(equipped))
 return x
}
function skillPicker(m,i){
 const h=d.hero,pools=skillPools(h.job),allowed=k=>permits(h.skills,i,k,h.job)
 const stored=n=>h.job==='素問'&&linkedBase(n)&&linkedBase(n)!==linkedBase(m.name)?h.reserve.findIndex(s=>linkedBase(s.name)===linkedBase(n)&&equipped(s)):-1
 const groups=lanes[i].map(k=>{
  const locked=!allowed(k)
  return '<optgroup label="'+k+(locked?'（已攜帶）':'')+'" '+(locked?'disabled':'')+'>'+pools[k].filter(n=>linkedBase(n)||!gatedBase(n)||n===m.name&&!branchLocked(n)).filter(n=>!Object.values(orbitProfile().branchBase||{}).includes(n)||gatedBase(m.name)!==n||branchLocked(m.name)).filter(n=>k!=='百家'||!baiVersions(n)||n===(samePick(n,m.name)?m.name:baiBase(n))).filter(n=>!occupiedElsewhere(h.skills,i,n)).filter(n=>allowSoul(n,i)&&(!isSoul(n)||n===(isSoul(m.name)?m.name:soulNames[0]))).filter(n=>!isRuin(n)||allowRuin(n,i)&&n===(isRuin(m.name)?m.name:ruinNames[0])).filter(n=>!isBlade(n)||!hasOtherBlade(i)&&n===(isBlade(m.name)?m.name:'荊軻現匕')).map(n=>'<option '+(stored(n)>=0?'value="@'+stored(n)+'" ':'')+(n===m.name?'selected':'')+'>'+esc(n)+'</option>').join('')+'</optgroup>'
 }).join('')
 const custom=m.name&&!Object.values(pools).flat().includes(m.name)
 const saved=h.reserve.map((s,j)=>!(h.job==='素問'&&linkedBase(s.name))&&!gatedBase(s.name)&&!baiVersions(s.name)&&!occupiedElsewhere(h.skills,i,s.name)&&!merged41(s.name)&&s.name!=='斬滅'&&allowSoul(s.name,i)&&allowRuin(s.name,i)&&(!isBlade(s.name)||!hasOtherBlade(i))&&(s.name!=='荊軻·影絕'||shadowReady())&&allowed(category(s,h.job))?'<option value="@'+j+'">'+esc(s.name)+'</option>':'').join('')
 return '<label>技能名稱<select data-slot="'+i+'" aria-label="技能名稱"><option value="">不攜帶</option>'+(custom?'<option selected>'+esc(m.name)+'</option>':'')+groups+(saved?'<optgroup label="保留的配置">'+saved+'</optgroup>':'')+'</select></label>'
}
function swapSkill(i,m){
 const h=d.hero
 if(branchLocked(m.name)||!allowSoul(m.name,i)||!allowRuin(m.name,i)||occupiedElsewhere(h.skills,i,m.name))return
 if(h.job==='碎夢'&&merged41(m.name)&&h.skills.some((v,j)=>i!==j&&equipped(v)&&main41(v.name)===main41(m.name)))return
 if(isBlade(m.name)&&(hasOtherBlade(i)||m.name==='荊軻·影絕'&&!shadowReady()))return
 if(m.name&&!permits(h.skills,i,category(m,h.job,h.suMode),h.job))return
 h.skills[i]=m
 if(equipped(m)&&h.skills.filter(equipped).length===1)resetChoice()
 render();save()
}
function customSkill(i){
 return '<details><summary>自訂技能</summary><div class="two"><label>技能類別<select id="customClass">'+opt(lanes[i].filter(k=>permits(d.hero.skills,i,k,d.hero.job)),'')+'</select></label><label>招式名稱<input id="customName" maxlength="40"></label></div>'+btn('裝入此格','customMove:'+i)+'<small id="skillError" role="alert"></small></details>'
}
const dreamProc=m=>m.name==='一夢千一'||m.name==='一夢千一·斬滅'
function skillNotes(){
 const h=d.hero
 const sources=h.procs.map((m,i)=>{
  if(specialProc(m)||dreamProc(m)&&h.job!=='碎夢')return ''
  const prefix='hero.procs.'+i
  const count=field(prefix+'.count',m.name+' · 次數')
  const option=m.name!=='一夢千一'?btn('移除','procRemove:'+i):
   m.ref?field(prefix+'.mode','千一傷害來源',['圖 5 參照','240% 試算']):'<small>千一 · 240% 外功金傷害</small>'
  return '<div class="row">'+count+option+'</div>'
 }).join('')
 const procs=sources?fold('副本額外傷害 · 不佔技能格',sources+(h.job==='碎夢'?'<small>千一填實際觸發次數，每 4 次快速技能連擊可觸發一次。將斬滅參照次數設為 0，可改按符合條件的技能估算。</small>':''),'procList'):''
 const visibleReserve=h.reserve.map(m=>h.job==='素問'&&linkedBase(m.name)?liveBranch(m):m).filter(m=>classAllowed(m.name,h.job)&&stanceAllows(h.job,m.name)&&!['普通攻擊','百裂千擊·連擊'].includes(m.name))
 const saved=visibleReserve.length?fold('未裝備 · '+visibleReserve.length+' 招','<p>不計入試算。在相容格的技能清單底部可重新裝入，未分類的招式請用自訂技能指定類別。</p>'+visibleReserve.map(m=>'<p>'+esc(m.name)+'　'+m.count+' 次 · 倍率 '+m.rate+'%</p>').join(''),'skillReserve'):''
 return saved+procs
}
// 追加觸發按戰鬥紀錄填寫，不以充能、持續秒數或影數猜測命中次數。
function dreamSettings(){
 return {漫天次數:0,刃反次數:0,入夢持續:0,百裂目標:'靜止',回響範圍:'僅第三段',鎖魂附加:0,鎖魂終結:0,鎖魂層數:4,反照次數:0,寂滅次數:0,寂滅倍率:420,影刃消耗:5,
  ...Object.fromEntries(['攝魂','滅影'].flatMap(group=>dreamCopies(group).map(([key])=>[group+key,0])))}
}
function dreamCopies(group){
 const common=[['百裂千擊'],['荊軻現匕'],['荊軻·影絕'],['月輪','月起'],['月輪·漫天','漫天']]
 return group==='攝魂'?[['碎影','碎影三段'],['荊軻三現','荊軻三現（三刀）'],...common,...[0,1,2].map(i=>['拔刀'+(i+1),'無盡·絕第'+(i+1)+'刀',i])]:common
}
function dreamExtraHit(a,t,pve,name,rate){
 const source=name==='反照'?'影攝魂':name==='鎖魂'?'剎那':'無盡·寂滅'
 const m={...move(name),rate,elem:rate,element:name==='反照'?'':'金',levelSource:source}
 return hit(a,t,pve,m).avg
}
function dreamCopyHit(a,t,pve,name,drawIndex,pct){
 const shadow={...a}
 for(const k of scaledAttacks)if(Number.isFinite(a[k]))shadow[k]=a[k]*pct/100
 const v=dreamForm(name)
 return hit(shadow,t,pve,{...move(name),...dreamParams(v,!pve),drawIndex},d.calc,false).avg*(orbitData().ranks.中03?1.04:1)
}
function dreamExtraPanel(){
 const a=total(),names=new Set(d.hero.skills.filter(equipped).map(m=>liveBranch(m).name))
 const sections=[]
 const line=(k,label,list)=>field('calc.'+k,label,list)
 const count=(k,label)=>field('calc.'+k,label,null,'min="0"')
 const addGroup=(name,fields,note)=>sections.push('<h3>'+name+'</h3><div class="grid">'+fields.join('')+'</div><small>'+note+'</small>')
 const follow=[]
 if(names.has('月輪'))follow.push(count('漫天次數','月輪·漫天 331.2%'))
 if(names.has('剎那'))follow.push(count('刃反次數','剎那·刃反 對怪 720%'))
 if(names.has('入夢之光'))follow.push(count('入夢持續','入夢之光 5 秒總傷 346.5%'))
 if(follow.length)addGroup('流派技能 · 追加段',follow,'主技能使用預設首段時才計入。入夢之光每完整 5 秒算一次。')
 if(a.副本天賦?.[0])addGroup('無盡·回響',[line('回響範圍','對怪物增傷 80%',['僅第三段','整招估算'])],'預設僅第三刀。充能不直接換算為施放。')
 if(a.副本天賦?.[3])addGroup('百裂·涯夢',[line('百裂目標','木樁狀態',['靜止','移動'])],'僅移動目標多計 5%。千一請填在副本額外傷害，避免重複。')
 if(a.通用進階?.[0]&&names.has('剎那'))addGroup('剎那·回斬',[count('鎖魂附加','附加單層總次數'),count('鎖魂終結','終結次數'),line('鎖魂層數','每次終結層數',[1,2,3,4,5,6,7,8,9,10])],'回斬施加 4 層。每層 90%，終結合計最多 900%。附加與終結請分開記錄。')
 if(a.通用進階?.[3]&&names.has('影攝魂'))addGroup('影攝魂·反照',[count('反照次數','觸發反擊次數')],'單次 420%，按一般元素攻擊估算。')
 if(names.has('無盡·寂滅'))addGroup('無盡·寂滅',[count('寂滅次數','二段終結次數'),line('寂滅倍率','每次終結倍率 %',[420,660])],'僅提供已知的最低與最高倍率。若主技能已改算終結，這裡請留 0。')
 for(const [group,source] of [['攝魂','影攝魂'],['滅影',ruinNames.find(n=>names.has(n))]]){
  if(!source||!names.has(source))continue
  const inputs=group==='攝魂'?[]:[line('影刃消耗','召喚消耗無盡刃',[1,2,3,4,5])]
  for(const [key,label] of dreamCopies(group))if(key!=='荊軻·影絕'||shadowReady())inputs.push(count(group+key,label||key))
  addGroup(source+' · 影模仿',inputs,'填所有影實際打出的總次數。僅縮放攻擊與元素攻擊，點出影刃時另加 4%。')
 }
 return fold('碎夢追加傷害 · 240 秒','<p>次數預設 0，對應主技能必須至少施放一次。選用圖 5 參照時不另計該招。切換配置會保留輸入值。</p>'+(sections.join('')||'<small>目前沒有可另計的武韻或召喚技能。</small>'),'dreamExtras')
}
function dreamExtraRows(a,t,rows,b){
 const z=d.calc
 const used=n=>rows.find(m=>m.name===n&&m.count>0&&m.mode!=='圖 5 參照')
 const addRow=(name,key,unit)=>{
  const count=Math.max(0,Math.trunc(z[key]||0))
  if(count)rows.push({...move(name,count),north:1,value:unit()*count*b,extraDream:true})
 }
 for(const [source,name,key,rate] of [['月輪','月輪·漫天','漫天次數',331.2],['剎那','剎那·刃反','刃反次數',720],['入夢之光','入夢之光·持續','入夢持續',346.5]]){
  const main=used(source)
  if(main&&main.rate===dreamForm(source).rate&&main.elem===main.rate&&!main.flat)
   addRow(name,key,()=>hit(a,t,true,{...move(source),rate,elem:rate,element:'金'}).avg)
 }
 if(a.通用進階?.[0]&&used('剎那')){
  const layers=Math.min(10,Math.max(1,Math.trunc(z.鎖魂層數||4)))
  addRow('鎖魂·附加','鎖魂附加',()=>dreamExtraHit(a,t,true,'鎖魂',90))
  addRow('鎖魂·終結（'+layers+' 層）','鎖魂終結',()=>dreamExtraHit(a,t,true,'鎖魂',90*layers))
 }
 if(a.通用進階?.[3]&&used('影攝魂'))addRow('影攝魂·反照','反照次數',()=>dreamExtraHit(a,t,true,'反照',420))
 const ruin=ruinNames.find(used)
 if(ruin===ruinNames[1]&&ruinReady()){
  const rate=z.寂滅倍率===660?660:420
  addRow('寂滅·終結（'+rate+'%）','寂滅次數',()=>dreamExtraHit(a,t,true,ruin,rate))
 }
 for(const [group,source] of [['攝魂','影攝魂'],['滅影',ruin]]){
  if(!source||!used(source))continue
  const blades=Math.min(5,Math.max(1,Math.trunc(z.影刃消耗||5)))
  const pct=group==='攝魂'?(a.通用進階?.[3]?65:45):(source===ruinNames[1]?[30,33,36,39,42]:[15,19,23,27,30])[blades-1]
  for(const [key,label,i] of dreamCopies(group)){
   if(key==='荊軻·影絕'&&!shadowReady())continue
   addRow(source+'·影 '+pct+'% · '+(label||key),group+key,()=>dreamCopyHit(a,t,true,i==null?key:'無盡·絕',i??0,pct))
  }
 }
}

const fitScopes=['舊版荊軻現匕與連擊','擴大至碎夢已知倍率（推估）','關閉校正',skillGrowth.revised,skillGrowth.original]
function migrate(x){
 loadYiCe(x.hero)
 x.hero.jianghu=readJiang(x.hero.jianghu)
 x.hero.dreamRestores=/^(0|[1-9][0-9]?)$/.test(x.hero.dreamRestores)?String(x.hero.dreamRestores):'0'
 x.hero.suHP??='高於 70%'
 x.hero.suFair??='一般模式'
 for(const k of ['shuoMax','shuoWorn'])x.hero[k]=String(shuoInput(x.hero[k])??'')
 for(const n of Object.keys(schoolGrowthRules))x.hero['等級'+n]=schoolGrowth(n,x.hero['等級'+n]).level+' 級'
 x.hero.suFlower=flowerGrowth(x.hero.suFlower).level+' 級'
 if(x.calc){
  if(x.hero.job==='碎夢'&&!Object.hasOwn(x.calc,'回響範圍')){
   for(const m of [...x.hero.skills,x.duel])if(m?.name==='千刃一念'&&!m.rate&&!m.elem&&!m.flat&&!m.ref&&!m.customType&&!x.manual?.['m:千刃一念'])m.rate=m.elem=84.15
  }
  x.calc={...dreamSettings(),...x.calc}
  restoreModel(x.calc)
 }
 if(x.calc&&!fitScopes.includes(x.calc.面板校正))x.calc.面板校正=skillGrowth.revised
 x.zhou=readZhou(x.zhou);x.counts42=counts42(x.counts42)
 x.hero.workshop=workshopData(x.hero.workshop,x.hero.job)
 delete x.hero.mastery
 x.starPlans=readStarPlans(x.starPlans)
 x.starMode=x.starMode==='副本'?'副本':'競技'
 if(x.enemy?.stats&&!x.enemy.splitDef){
  const v=x.enemy.stats
  if(Number.isFinite(v.防禦)&&v.防禦!==def.防禦)v.外功防禦=v.內功防禦=v.防禦
  x.enemy.splitDef=true
 }
 for(const side of [x.hero,x.enemy])for(const v of side?.load?.裝備||[])if(v.id==='base-手鐲'){v.id='base-飾品';v.name='固定飾品（待補）'}
 if(!x.hero.locked){
  for(const items of Object.values(x.hero.load))for(const v of items)if(!v.name.trim()&&(v.mods.length||v.gem))v.name=v.gem?.name||'自訂配置'
 }
 x.hero.stance=x.hero.stance==='破'?'破':'御'
 x.hero.suMode=x.hero.suMode==='素心'?'素心':'天問'
 x.hero.stats={...baseFor(x.hero.job,x.hero.stance,x.hero.suMode)}
 x.hero.locked=true

 x.hero.skills=x.hero.skills.map(m=>({...timing,mods:[],...m}))
 return arrangeSkills(x)
}
const template=()=>ref.map(r=>({...timing,mods:[],...move(...r),baseCount:r[1],original:r[0]})),setup=()=>({workshop:workshopData(),job:'碎夢',stance:'御',suMode:'天問',suHP:'高於 70%',suFair:'一般模式',jianghu:{...jiangDefaults},dreamRestores:'0',shuoMax:'',shuoWorn:'',suFlower:'53 級',弈策制變:'開啟',yiCeVersion:1,...yiCeDefaults,...Object.fromEntries(Object.keys(schoolGrowthRules).map(n=>['等級'+n,schoolGrowth(n).level+' 級'])),locked:true,stats:{...naked},load:{...gear(),特質:array(7,()=>item())},points:{力量:0,氣海:0,根骨:0,身法:0,耐力:0},skills:template()})
const fresh=()=>arrangeSkills({version:3,zhou:readZhou(),counts42:counts42(),starPlans:starPlans(),starMode:'競技',hero:setup(),raid:{...dummy},custom:{...dummy,名稱:'自訂木樁'},target:'團本木樁，淨土',buff:{名稱:'入夢之光·悟',增傷:0,覆蓋率:100},enemy:{job:'鐵衣',splitDef:true,stats:{氣血上限:997143,...def,抵禦:0},load:gear(),額外減傷:0,額外元素抗性:0,額外會心抗性:0},group:'攜帶技能',choice:0,manual:{},duel:move(),gems:[gem('逢虛'),gem('熔甲')],replace:'額外加入',compare:'競技木樁',calc:{...modelDefaults,...dreamSettings(),星海命中:'僅本體',靈犀隕星:0,約定計算:'其他',擒龍段數:'整招或其他段',崩山印:'未生效',防禦常數:50000,抗性常數:20000,克制常數:50000,會心常數:3136,命中常數:20000,技能常數:30000,競技倍率:100,面板校正:skillGrowth.revised}})
let d,mode='主要屬性'
const key='tide-character-3'
function save(){try{localStorage.setItem(key,JSON.stringify(d));$('toast').textContent='已儲存於本機'}catch{$('toast').textContent='無法儲存，請匯出備份'}}
const path=(p,o=d)=>p.split('.').reduce((a,k)=>a[k],o)
function put(p,v){let a=p.split('.'),k=a.pop();(a.length?path(a.join('.')):d)[k]=v}
function field(p,label='',opts=null,more=''){
 let val=path(p),attr=' data-path="'+esc(p)+'" aria-label="'+esc(label||p)+'" '+more
 let el=Array.isArray(opts)?'<select'+attr+'>'+opts.map((o,i)=>'<option value="'+esc(o)+'" '+(o===val?'selected':'')+'>' +esc(String(o).replace('副本進攻能力','進攻能力'))+'</option>').join('')+'</select>':'<input'+attr+' value="'+esc(val)+'" '+(typeof val==='number'?'type="number" step="any"':'maxlength="60" '+(opts?'list="'+opts+'"':''))+'>'
 return label?'<label>'+esc(label)+el+'</label>':el
}
const group=(p,keys)=>'<div class="grid">'+keys.map(k=>field(p+'.'+k,k)).join('')+'</div>',btn=(label,action,cls='')=>'<button class="'+cls+'" data-act="'+esc(action)+'">'+esc(label)+'</button>',metric=(n,v)=>'<div class="metric"><small>'+esc(n)+'</small><b>'+esc(v)+'</b></div>',fold=(n,content,id='',open=false)=>'<details id="'+id+'" '+(open?'open':'')+'><summary>'+esc(n)+'</summary>'+content+'</details>'
const unique=a=>[...new Set(a)],dl=(id,a)=>'<datalist id="'+id+'">'+unique(a).map(x=>'<option value="'+esc(x)+'"></option>').join('')+'</datalist>'
function add(s,k,v){
 if(k==='全元素攻擊')k='元素攻擊'
 if(k==='元素攻擊')for(const name of elementStats)if(Object.hasOwn(s,name))s[name]+=v
 if(k==='攻擊'){s.最小攻擊=(s.最小攻擊||0)+v;s.最大攻擊=(s.最大攻擊||0)+v}else{if(k==='全元素抗性')k='元素抗性';s[k]=(s[k]||0)+v}}
function apply(s,mods){for(let m of mods)add(s,m.key,m.val)}
function active(g){return 3+Math.floor(g.lv/5)}
function attackKey(job){return ['九靈','素問','龍吟','潮光','神相'].includes(job)?'內功攻擊':'外功攻擊'}
const pairs=[['防禦','外功防禦','內功防禦'],['格擋','外功格擋','內功格擋'],['會心抗性','抗外會心','抗內會心']]
// 以 215 點前後差值換算，基礎五維已反映在空裝面板。
const observed={力量:{最大攻擊:1170,最小攻擊:836,破防:430},氣海:{最大攻擊:1170,最小攻擊:836,破防:430},根骨:{氣血上限:20640,氣血回復:71},身法:{格擋:179,命中:179,會心:344},耐力:{防禦:1290,會心抗性:172}}
const unused=job=>attackKey(job)==='外功攻擊'?'氣海':'力量'
const gains=(key,n)=>Object.entries(observed[key]).map(([stat,v])=>[stat,n*v/215])
function innerPassive37(s,slots){
 const pick=n=>slots.find(x=>x.name.trim()===n)
 const has=x=>spiritOn(x.lines?x:x.gem)
 const ember=pick('墜虛燼')
 if(ember&&!ember.mods.some(m=>m.key==='技能增強%'&&m.val))add(s,'技能增強%',ember227(has(ember)).skill)
 const p=pick('破戟'),f=pick('逢虛'),j=pick('汲川'),l=pick('靈犀')
 if(l&&!l.mods.some(m=>m.key==='會心傷害%'&&m.val))add(s,'會心傷害%',has(l)?10:8)
 if(f)for(const k of ['增傷%','治療效果%'])if(!f.mods.some(m=>m.key===k&&m.val))add(s,k,has(f)?2.5:2)
 if(j&&has(j))add(s,'會心',Math.min(1250,s.會心*.09))
 if(p){
  for(const k of scaledAttacks)s[k]*=has(p)?1.04:1.03
  s['破戟承傷%']=has(p)?3.5:3
 }
}
function hasStudy(h,n){
 return !!studyOwner(n)&&studyOwner(n)!==h.job&&[1,9].some(i=>h.load.特質[i]?.name===n&&equipped(h.load.特質[i])&&traitFits(h,i,n))
}
function suAwake(){return d.hero.job==='素問'&&orbitData().lv>=1&&d.hero.suHP==='高於 70%'}
function suHealingCount(h){
 return Math.min(5,new Set(h.skills.filter(equipped).map(m=>m.name.match(/^(山盟|扶風|初綻|落霞|彩翼|約定|清風)/)?.[1]).filter(Boolean)).size)
}
function total(who='hero',g=null){
 let a=d[who],origin=who==='hero'?baseFor(a.job):a.stats,s={...origin}
 for(const name of elementStats)s[name]=elementBase(origin,name)
 if(who==='hero')for(const skill of a.skills.concat(a.procs.filter(m=>specialOf(a.job,m.name))))if(skill.name.trim()&&stanceAllows(a.job,skill.name,a.suMode))apply(s,skill.mods)
 for(let [t,items] of Object.entries(a.load))if(t!=='武蘊'||who!=='hero')items.forEach((x,i)=>{if(t==='裝備'){if(who==='hero'?equipped(x):!x.off)apply(s,equipmentMods(x,i,a.job).map(m=>m.key==='攻擊'?{...m,key:attackKey(a.job)}:m));return}if(who==='hero'&&(t==='特質'||!equipped(x)))return;if(g&&t==='內功'&&d.replace==='第 '+(i+1)+' 格')return;apply(s,x.mods);if(t==='內功'&&equipped(x))innerApply(s,x.gem,a.job)})

 let passiveSlots=[]
 if(who==='hero'){
  applyWorkshop(s,a.workshop);addOrbitStats(s)
  const slots=a.load.內功.filter((x,i)=>equipped(x)&&!(g&&d.replace==='第 '+(i+1)+' 格'))
  if(g&&g.name.trim())slots.push(g)
  passiveSlots=slots
  const wind=slots.find(x=>['凜風絕刃','凛風絕刃'].includes(x.name.trim()))
  if(wind&&!wind.mods.some(m=>m.key==='會心'&&m.val))add(s,'會心',spiritOn(wind.lines?wind:wind.gem)?600:400)
  for(const [name,key,v] of [['楚狂歌',healing()?'治療效果%':'增傷%',1],['止水訣','傷害減免%',2],['御千山','會心防禦%',15]]){
   const items=slots.filter(x=>x.name.trim()===name)
   if(items.length&&!items.some(x=>x.mods.some(m=>m.key===key&&m.val)))add(s,key,v)
  }
 }
 apply(s,bond(a.load.裝備)?.mods||[])
 const clothes=robeStats(a.load.裝備)
 for(const k of Object.keys(observed))if(clothes.points)add(s,k,clothes.points)
 if(clothes.think)add(s,robeStat(a),600)
 const season=seasonBonus(a.load.裝備)+clothes.pct
 if(season)add(s,'首領克制%',season)
 const suit=baiState(a.load.裝備,a.job)
 apply(s,suit.mods)
 if(suit.mods.length)s.百鍊加成=suit.rows.filter(r=>r.active&&r.effect).map(r=>r.side+r.tier+'階 '+r.n+'件').join('、')
 if(suit.winner?.use==='副本'&&suit.mods.length)s.百鍊首領=suit.mods.filter(m=>m.key==='首領克制%').reduce((v,m)=>v+m.val,0)
 for(const i of [0,1]){
  const x=a.load.裝備[i],e=lookup(i,x.id)
  if(e?.bossKey&&equipped(x))s['對首領'+e.bossKey]=bossBonus(a.load.裝備,e)
 }
 const resistance=umbrellaBonus(a.load.裝備)
 if(resistance)s['首領抵禦%']=resistance
 if(g&&g.name.trim()){apply(s,g.mods);innerApply(s,g,a.job)}
 if(a.points)for(let k in a.points)add(s,k,a.points[k])
 const su=who==='hero'&&a.job==='素問'
 const wears=n=>su&&a.load.特質.some(x=>equipped(x)&&x.name===n)
 const jade=wears('清輝抱玉')&&a.suFair!=='公平模式'
 if(su&&suAwake()){add(s,'技能增強',1500);add(s,'技能減免',1500)}
 if(su&&a.suMode==='素心')add(s,'治療效果%',[0,5,10,15,20,30][suHealingCount(a)])
 const delta=k=>(s[k]||0)-(origin[k]||0)
 const attack=attackKey(a.job)
 add(s,'攻擊',s[attack]||0)
 for(const key of Object.keys(observed)){
  if(key===unused(a.job))continue
  for(const [stat,v] of gains(key,delta(key)))if(!(jade&&key==="氣海"&&stat==="破防"))add(s,stat,v)
 }
 if(who==='enemy'){add(s,'傷害減免%',a.額外減傷);add(s,'元素抗性',a.額外元素抗性);add(s,'會心抗性',a.額外會心抗性)}
 if(who==='hero'&&a.load.特質.some((v,i)=>equipped(v)&&v.name==='守朔壁立'&&traitFits(a,i,v.name))){
  const guard=shuoBonus(a)
  add(s,'防禦',guard.defense)
  add(s,'全元素抗性',guard.resist)
 }
 for(const [k,x,y] of pairs){
  if(who==='hero'){
   s[x]+=delta(k);s[y]+=delta(k)
   s[k]=(s[x]+s[y])/2
  }else{
   const specific=delta(attackKey(d.hero.job)==='外功攻擊'?x:y)
   s[x]+=delta(k);s[y]+=delta(k)
   if(k==='防禦')s[k]=s[attackKey(d.hero.job)==='外功攻擊'?x:y]
   else s[k]+=specific
  }
 }
 if(who==='hero'){
  const rates=craftStats(a.workshop.belt,a.job,'belt').fixed
  const hp=(rates['氣血上限%']||0)+starBonuses(s),defPct=(rates['防禦%']||0)+(d.zhou.土===3?5:0)
  applyZhou(s,d.zhou)
  if(hp)s.氣血上限=Math.round(s.氣血上限*(100+hp)/100)
  if(defPct){
   for(const key of ['外功防禦','內功防禦'])s[key]=Math.round(s[key]*(100+defPct)/100)
   s.防禦=(s.外功防禦+s.內功防禦)/2
  }
 }
 for(const x of a.load.裝備.slice(8,10).filter(equipped)){
  if(x.id==='daiyu-137')s.氣血回復=0
  if(x.id==='tianhou-137')s.定瀾=true
  if(x.id==='xifeng-137'&&x.scenario===1)s.藏機=true
  if(x.scenario===1&&['jinyu-139','zhuang-139'].includes(x.id))s.競技特效=[...(s.競技特效||[]),x.id==='jinyu-139'?'簪刃':'遊義']
 }
 const helm=a.load.裝備[0]
 if(helm.id==='lion-137'&&equipped(helm)&&helm.scenario===1){
  s.喝彩=true
  if(Number.isFinite(s.移動速度))s.移動速度*=1.3
 }
 innerPassive37(s,passiveSlots)
 if(who==='hero')riverApply42(s,passiveSlots)
 if(who==='hero'&&a.job==='碎夢')applyDreamSchool(a,s)
 if(who==='hero'&&hasStudy(a,'穿雲滅')){
  s.會心*=1.03
  add(s,'技能增強%',2)
 }
 if(who==='hero'&&hasStudy(a,'瀚海流深')){
  add(s,'流派技能傷害%',8)
  add(s,'流派技能治療%',8)
 }
 if(su&&a.suMode==='天問')add(s,'流派技能傷害%',6)
 if(jade){add(s,'氣盾',s.氣海*2.5);add(s,'破防',-origin.氣海*2)}
 if(who==='hero'&&a.load.特質.some((v,i)=>equipped(v)&&v.name==='鋒鏑奪魄'&&traitFits(a,i,v.name)))add(s,'首領克制',1200)
 if(who==='hero'){applySchoolTraits(a,s);applyJiangTraits(a,s)}
 if(wears('惜花')){
  const flower=flowerGrowth(a.suFlower)
  for(const k of ['氣盾','內功氣盾','外功氣盾'])if(s[k])s[k]*=1+flower.pct/100
  add(s,'氣盾',flower.flat)
 }
 for(const k of ['氣盾','元素抗性'])for(const side of ['內功','外功'])s[side+k]=(s[side+k]||0)+(s[k]||0)
 return s
}
function target(){return d.target==='自訂木樁'?d.custom:d.raid}
const drawRates=[180.25194,266.79246,326.81814]
// 53 級荊軻現匕。以同一斜率和等效攻擊基值擬合三個整數讀值。
const bladeSamples=[[9221,5194,50505],[9221,5614,51655],[9901,5194,52367]]
const bladeFit={slope:2.739,offset:4024}
const isDagger=n=>n==='荊軻現匕'||n==='荊軻現匕·連擊'
const daggerStep=52591-52367
function skillFamily(n){
 if(d.hero.job==='素問'){
  if(n==='靈犀')return '彩翼'
  if(n==='扶風')return '翩飛'
  if(linkedBase(n)==='星落花海')return '約定'
 }
 if(d.hero.job==='素問'&&suBasic(n))return '飄絮'
 const parent=skillPacks[d.hero.job]?.nativeCards?.[n]?.levelFrom
 if(parent)return parent
 if(d.hero.job==='素問'&&linkedBase(n))return linkedBase(n)
 if(baiVersions(n))return baiBase(n)
 if(d.hero.job!=='碎夢')return n
 if(['荊軻現匕·連擊','荊軻三現','荊軻·影絕'].includes(n))return '荊軻現匕'
 if(['碎影·斬','碧血丹青'].includes(n))return '碎影'
 if(isSoul(n))return soulNames[0]
 if(isRuin(n))return ruinNames[0]
 return n.replace(/·(連擊|刃反|漫天)$/,'')
}
function levelKey(n){
 const family=skillFamily(n)
 // 善惡斷舊存檔的共用等級以白分支為鍵，保留既有值。
 // 天魔嘯原先只收錄希聲，沿用既有存檔的等級。
 // 鳴梟指沿用原有唳天分支的等級。
 // 金剛通臂原先只收錄匡世，兩個分支共用原有等級。
 const saved=family==='千機馭器'?'千機馭器·迅':family==='金剛通臂'?'金剛通臂·匡世':family==='鳴梟指'?'鳴梟指·唳天':family==='天魔嘯'?'天魔嘯·希聲':family==='善惡斷·黑'?'善惡斷·白':family
 return 'lv:'+d.hero.job+':'+saved
}
function unified63(){return d.hero.skillLevels['lv:all:base']}
function skillLevel(n){return specialOf(d.hero.job,n)?.noLevel||skillPacks[d.hero.job]?.nativeCards?.[n]?.previewPair?null:base63(n)+craftLevel63(linkedBase(n)||n)}
function base63(n){const special=specialOf(d.hero.job,n)
 const native=skillPacks[d.hero.job]?.nativeCards?.[n]
 if(native?.previewPair)return null
 if(native)return unified63()??d.hero.skillLevels[levelKey(n)]??native.refLevel
 if(special?.page?.heals)return unified63()??d.hero.skillLevels[levelKey(n)]??special.level
 const pet=window.showSuiyuanAtlas?.baiRecord?.(n)?.petLevel
 if(pet)return unified63()??d.hero.skillLevels[levelKey(n)]??pet
 if(n==='千機馭器'||n==='千機馭器·迅')return d.hero.skillLevels[levelKey(n)]??1
 return unified63()??d.hero.skillLevels[levelKey(n)]??(window.showSuiyuanAtlas?.baiRecord?.(baiBase(n))||window.showSuiyuanAtlas?.baiRecord?.(n)?54:window.showSuiyuanAtlas?.companionLevel?.(n))??ult53[n]?.refLevel??(ult53[n]||n==='追魂'||borrowed(n)&&study54[n]?54:53)}


const labels62={"911000":["碎夢","碎影"],"911020":["碎夢",""],"911040":["碎夢","百裂千擊"],"911045":["碎夢","百裂千擊"],"911060":["碎夢","荊軻現匕"],"911063":["碎夢","荊軻三現"],"911080":["碎夢","剎那"],"911100":["碎夢","月輪"],"911120":["碎夢","無盡·滅"],"911160":["碎夢","無盡·絕"],"911180":["碎夢","影攝魂"],"911220":["碎夢","流星追月"],"911240":["碎夢","碧血丹青"],"911260":["碎夢",""],"911280":["碎夢",""],"911310":["碎夢","追魂"],"911330":["碎夢","入夢之光"],"911400":["碎夢",""],"911500":["碎夢",""],"911501":["碎夢",""],"911504":["碎夢",""],"911507":["碎夢",""],"911520":["碎夢",""],"911521":["碎夢","元素傷害"],"911524":["碎夢","會心"],"911527":["碎夢",""],"911528":["碎夢","元素傷害"],"911600":["碎夢","無盡·寂滅"],"911601":["碎夢",""],"911602":["碎夢",""],"911620":["碎夢","荊軻·影絕（候選）"],"911633":["碎夢",""],"911640":["碎夢",""],"911645":["碎夢",""],"911653":["碎夢",""],"911691":["碎夢",""],"912000":["鐵衣",""],"912025":["鐵衣",""],"912060":["鐵衣",""],"912081":["鐵衣",""],"912111":["鐵衣",""],"912120":["鐵衣","旋風腿"],"912130":["鐵衣",""],"912150":["鐵衣","無影拳"],"912161":["鐵衣",""],"912190":["鐵衣","力劈"],"912250":["鐵衣",""],"912260":["鐵衣","開山拳／一以貫之"],"912270":["鐵衣","遊龍盤打"],"912280":["鐵衣",""],"912310":["鐵衣","獅吼"],"912370":["鐵衣",""],"912402":["鐵衣",""],"912490":["鐵衣",""],"912710":["鐵衣","金剛鐵壁"],"912730":["鐵衣",""],"912740":["鐵衣",""],"912750":["鐵衣",""],"912765":["鐵衣","防禦"],"912767":["鐵衣","承受 M7 傷害修正"],"912769":["鐵衣",""],"912772":["鐵衣","防禦"],"912800":["鐵衣",""],"913000":["玄機",""],"913010":["玄機","鷹掠"],"913040":["玄機",""],"913050":["玄機",""],"913100":["玄機",""],"913110":["玄機",""],"913120":["玄機","萬象玄樞"],"913210":["玄機","歸燕"],"913230":["玄機",""],"913320":["玄機","九宮八卦"],"913325":["玄機",""],"913360":["玄機",""],"913369":["玄機",""],"913372":["玄機",""],"913400":["玄機","赤壁金烏"],"913410":["玄機","傘·無懈"],"913430":["玄機",""],"913505":["玄機",""],"913530":["玄機",""],"913600":["玄機","星河落瀑"],"913800":["玄機",""],"913810":["玄機","七擒索"],"913962":["玄機","命中"],"913963":["玄機","命中"],"913964":["玄機",""],"913965":["玄機",""],"913966":["玄機",""],"914040":["血河",""],"914100":["血河",""],"914290":["血河",""],"914291":["血河",""],"914293":["血河",""],"914300":["血河",""],"914340":["血河",""],"914341":["血河",""],"914342":["血河",""],"914470":["血河",""],"914500":["血河",""],"914520":["血河",""],"914560":["血河",""],"914580":["血河",""],"914600":["血河",""],"914700":["血河",""],"914747":["血河",""],"914760":["血河",""],"914761":["血河",""],"914770":["血河",""],"914771":["血河",""],"914772":["血河",""],"914773":["血河",""],"914774":["血河",""],"914780":["血河",""],"914781":["血河",""],"914782":["血河",""],"914783":["血河",""],"914784":["血河",""],"914785":["血河",""],"914807":["血河","蛟龍震海"],"914811":["血河",""],"914822":["血河",""],"914823":["血河",""],"914824":["血河",""],"914967":["血河","氣血上限"],"914971":["血河",""],"914972":["血河",""],"915000":["神相",""],"915010":["神相",""],"915020":["神相",""],"915030":["神相",""],"915040":["神相",""],"915044":["神相",""],"915060":["神相",""],"915080":["神相",""],"915120":["神相",""],"915140":["神相",""],"915160":["神相",""],"915180":["神相",""],"915183":["神相",""],"915200":["神相",""],"915219":["神相",""],"915220":["神相",""],"915240":["神相",""],"915260":["神相",""],"915300":["神相",""],"915320":["神相",""],"915340":["神相",""],"915360":["神相",""],"915370":["神相",""],"915380":["神相",""],"915390":["神相",""],"915411":["神相",""],"915412":["神相",""],"915420":["神相",""],"915440":["神相",""],"915480":["神相","高山流水"],"915500":["神相",""],"915560":["神相",""],"915673":["神相","元素攻擊"],"915675":["神相",""],"915681":["神相","元素攻擊"],"916001":["素問",""],"916011":["素問",""],"916020":["素問",""],"916030":["素問",""],"916040":["素問",""],"916050":["素問",""],"916065":["素問",""],"916075":["素問",""],"916100":["素問",""],"916105":["素問",""],"916140":["素問",""],"916160":["素問",""],"916405":["素問",""],"916410":["素問",""],"916450":["素問",""],"916500":["素問","格擋"],"916504":["素問",""],"916507":["素問",""],"916514":["素問",""],"916515":["素問",""],"916530":["素問",""],"916537":["素問",""],"916540":["素問",""],"916562":["素問",""],"917001":["龍吟",""],"917010":["龍吟",""],"917020":["龍吟",""],"917030":["龍吟",""],"917050":["龍吟",""],"917060":["龍吟",""],"917070":["龍吟",""],"917080":["龍吟",""],"917100":["龍吟",""],"917110":["龍吟",""],"917111":["龍吟",""],"917112":["龍吟",""],"917120":["龍吟",""],"917128":["龍吟",""],"917130":["龍吟",""],"917131":["龍吟",""],"917132":["龍吟",""],"917133":["龍吟",""],"917134":["龍吟",""],"917135":["龍吟",""],"917136":["龍吟",""],"917137":["龍吟",""],"917140":["龍吟",""],"917141":["龍吟",""],"917142":["龍吟",""],"917150":["龍吟",""],"917152":["龍吟",""],"917160":["龍吟",""],"917170":["龍吟",""],"917180":["龍吟",""],"917182":["龍吟",""],"917190":["龍吟",""],"917210":["龍吟",""],"917213":["龍吟",""],"917220":["龍吟",""],"917230":["龍吟",""],"917240":["龍吟",""],"917251":["龍吟",""],"917255":["龍吟","蔽日"],"917265":["龍吟",""],"917285":["龍吟",""],"917320":["龍吟",""],"917350":["龍吟",""],"917360":["龍吟",""],"917361":["龍吟",""],"917365":["龍吟",""],"917853":["龍吟","攻擊"],"917856":["龍吟","攻擊"],"918000":["九靈","蝕骨銷魂"],"918050":["九靈","刺魂擊"],"918055":["九靈",""],"918060":["九靈",""],"918100":["九靈","靈犀三現"],"918150":["九靈","長風散魂"],"918160":["九靈",""],"918200":["九靈","破夢"],"918250":["九靈","環靈訣"],"918300":["九靈","引靈陣"],"918330":["九靈","攝神追命"],"918402":["九靈",""],"918420":["九靈",""],"918470":["九靈",""],"918500":["九靈","碧落凝珠"],"918507":["九靈",""],"918600":["九靈",""],"918630":["九靈",""],"918700":["九靈","對 M6 傷害修正"],"918701":["九靈","會心傷害修正"],"918703":["九靈",""],"918705":["九靈","對 M6 傷害修正"],"918706":["九靈",""],"919000":["鴻音",""],"919030":["鴻音",""],"919031":["鴻音",""],"919040":["鴻音",""],"919090":["鴻音","鹿鳴"],"919120":["鴻音","掠浮光"],"919150":["鴻音","霸王卸甲"],"919180":["鴻音",""],"919190":["鴻音","珠音碎玉"],"919210":["鴻音","溯清影"],"919240":["鴻音","九霄落影"],"919340":["鴻音","塞上曲"],"919370":["鴻音",""],"919480":["鴻音","大音希聲"],"919821":["鴻音",""],"919825":["鴻音",""],"922000":["潮光",""],"922027":["潮光",""],"922035":["潮光",""],"922060":["潮光",""],"922070":["潮光",""],"922080":["潮光","飛花濺淚"],"922140":["潮光","汐海遙歌"],"922170":["潮光",""],"922200":["潮光",""],"922210":["潮光",""],"922240":["潮光",""],"922270":["潮光",""],"922295":["潮光","元素抗性"],"922298":["潮光",""],"922420":["潮光",""],"922430":["潮光",""],"922435":["潮光",""],"922470":["潮光","飛鯊"],"923000":["滄瀾",""],"923004":["滄瀾","劈波"],"923050":["滄瀾",""],"923100":["滄瀾",""],"923110":["滄瀾",""],"923120":["滄瀾",""],"923126":["滄瀾",""],"923150":["滄瀾","狂濤"],"923200":["滄瀾","斷滄浪"],"923250":["滄瀾","雪浪麟風"],"923350":["滄瀾","嘯海"],"923400":["滄瀾",""],"923450":["滄瀾","麟甲"],"923500":["滄瀾","立闕"],"923550":["滄瀾",""],"923600":["滄瀾",""],"923610":["滄瀾",""],"923611":["滄瀾",""],"923624":["滄瀾",""],"923650":["滄瀾",""],"923670":["滄瀾",""],"923675":["滄瀾",""],"923680":["滄瀾",""],"923690":["滄瀾",""],"923700":["滄瀾",""],"923811":["滄瀾",""],"923813":["滄瀾","抗會心"],"923816":["滄瀾","抗會心"],"923860":["滄瀾","立闕為牢"],"912198":["鐵衣","全技能增強相關原值"]}
function increments62(k,native=window.showSuiyuanAtlas.nativeId67(k)){
 const steps=(fileValues.source[k]?.steps||[]).filter(r=>!native||r[3]==='一致'||+r[3]===2)
 if(!steps.length)return ''
 return (String(k)==='911060'?'<small>早期樣本反推 53 級 N[1] 約 4024，53 → 54 級觀測差值 +224。</small>':'')+'<small>ΔN 代表下級減本級的查表差值。階數固定時，依下列公式計算，轉接欄需另查來源。</small>'+fileValues.table(['階數','欄位與分支','升一級的變化'],steps.map(([a,b,c,t,u,v,w])=>[t==='一致'?'各階':t+' 階',esc(a+b+(c==='通用分支'?'':' · '+c)+(w==='1'?' · 轉接':'')),esc(v)+'<small>'+esc(u)+'</small>']))
}
function sample65(lv){
 const row=({53:[23610,23610,118048],60:[28059,28059,140293]})[lv]
 return row?[...row,row.reduce((a,b)=>a+b,0)]:null
}
function compare65(lv,open=false){
 const section=(from,to)=>Array.from({length:to-from+1},(_,j)=>from+j)
 const levels=[...new Set([...section(53,60),...(lv<53||lv>60?[Math.max(1,lv-1),lv,lv+1]:[])])].sort((a,b)=>a-b)
 const rows=levels.map(l=>{
  const hit=sample65(l)
  return [(l===lv?'◆ ':'')+l+' 級',...(hit?hit.map(x=>x.toFixed(1)):['—','—','—','—'])]
 })
 const diff=sample65(60).map((x,i)=>'+'+(x-sample65(53)[i]).toFixed(1))
 const a=total(),shadowDamage=r=>skillParts(a,{name:'荊軻·影絕',rate:r,elem:r,flat:0},d.calc,lv).panel
 return '<details class="growth62 shadow65" '+(open?'open':'')+'><summary>荊軻·影絕 · 逐級比較</summary>'+
 '<p>兩段斬擊各 60.0%，流血 4 秒共 300.0%。完整命中 420.0%，對怪物 840.0%。</p>'+
 '<small>目前 '+lv+' 級。下表為遊戲截圖的外功金傷害，合計為三欄相加。破折號表示沒有該級紀錄。</small>'+
 fileValues.table(['等級','第一段','第二段','流血','合計'],[...rows,['兩圖差值',...diff]]).replace('<tr><td>◆','<tr class="current65"><td>◆')+
 '<small>53 級（IMG_0720）總修為 165463，60 級（IMG_0508）總修為 171507。無法確認兩次攻擊面板相同，差值不作升級增量。</small>'+
 (d.hero.job==='碎夢'?'<p>目前角色 · 依所選模型推估</p>'+fileValues.table(['斬擊每段','流血合計','整招'],[[60,300,420].map(shadowDamage)])+'<small>各項分別取整，不含目標防禦與增減傷。</small>':'')+
 '<p>檔案 911620 的三階倍率相同。每升一級的固定值須另查 N[1]～N[7]，兩次斬擊分別使用前兩項，流血使用後五項。技能編號依三段倍率配對，檔案未標招名。</p></details>'
}
function growthTable62(k){
 const f=fileValues.source[k]
 if(!f)return ''
 if(+k===911620)return compare65(skillLevel('荊軻·影絕'),true)+increments62(k)
 return (f.levels?'<small>特質比例 · 固定項另查。最後一列為公式封頂級。</small>'+fileValues.table(['等級','總值','增加百分點'],f.levels.map(([l,v,x])=>[l,v+'%',x==null?'—':x])):'')+(f.obs?'<small>只比較相同面板與情境的數字。</small>'+fileValues.table(['情境','等級','總值','增量'],f.obs.map(([scene,l,v,x])=>[esc(scene),l,v,x||'—'])):'')+increments62(k)
}
let query62='911060'
function directory62(){
 const ids=Object.keys(labels62)
 const group=(title,test)=>'<optgroup label="'+title+'">'+ids.filter(test).map(k=>'<option value="'+k+'" '+(k===query62?'selected':'')+'>'+esc(labels62[k].join(' · '))+'　'+k+'</option>').join('')+'</optgroup>'
 return '<details class="growth62" id="directory62"><summary>逐級數值與升級公式</summary><small>331 筆逐級與情境資料，另有 321 個編號的同階增量公式。部分名稱為候選，請以編號核對。這裡只查資料，不更動配裝。</small><select aria-label="查詢等級資料" id="query62">'+group('特質、面板與防禦情境',k=>fileValues.source[k]?.levels||fileValues.source[k]?.obs)+group('同階升級公式',k=>fileValues.source[k]?.steps&&!fileValues.source[k].levels&&!fileValues.source[k].obs)+'</select><div id="table62">'+growthTable62(query62)+'</div></details>'
}
document.addEventListener('change',ev=>{
 if(ev.target.id==='query62'){ev.stopPropagation();query62=ev.target.value;$('table62').innerHTML=growthTable62(query62)}
},true)
function healGrowth(s){
 const first=s.level,last=first+1
 const rows=s.page.growth.map(({label,from,to,delta})=>'<div>'+esc(label)+'<b>'+from+' → '+to+'（+'+delta+'）</b></div>').join('')
 const rates=s.page.growth.map(({label,exact,rate})=>'<div>'+esc(label)+'<b>'+exact+'%（顯示 '+rate+'%）</b></div>').join('')
 const formula=s.page.formula.map(text=>'<p>'+esc(text)+'</p>').join('')
 return '<div class="moveBrief"><strong>'+esc(s.name)+' · '+first+' → '+last+' 級治療成長</strong>'+rows+'</div>'+
  '<details class="growth62"><summary>檔案倍率與等級公式</summary><div class="moveBrief">'+rates+'</div>'+formula+
  '<small>H ＝ 治療強度 ＋ ⌊內功均攻 × 0.6⌋。G 為治療加成的合併係數，N 為各段的等級基值。⌊ ⌋ 無條件捨去，⌈ ⌉ 無條件進位。</small>'+
  '<small>兩級倍率相同。檔案 '+s.id+' 的逐級基值尚未齊全，僅列出已驗證的兩級。</small></details>'
}
function nativeGrowth(n,c,lv,live=true,move){
 const row=(label,a,b)=>'<div><span>'+esc(label)+'</span><b>'+a+' → '+b+'（+'+(b-a)+'）</b></div>'
 const group=(label,rows)=>'<small>'+label+'</small><div class="moveBrief">'+rows+'</div>'
 const ref=group(esc(c.sampleNote||'素心截圖')+(c.previewPair?' · 預覽 → 下一級':' · '+c.refLevel+' → '+(c.refLevel+1)+' 級'),c.fixedCompare?c.rows.map(([k,v])=>'<div><span>'+esc(k)+'</span><b>'+esc(v)+'（不變）</b></div>').join(''):c.samples.map(r=>row(...r)).join(''))
 // 將檔案倍率、同面板校準值與截圖分開。未標等級的技能只列預覽差值。
 let audit='',example='',build=''
 if(c.project){
  const from=c.project(c.refLevel),to=c.project(c.refLevel+1)
  const checks=c.samples.map(([label,a,b],i)=>{
   const da=from[i]-a,db=to[i]-b
   const pct=Array.isArray(c.ratio)?c.ratio[i]:c.ratio
   const rate=c.roundedTotal?c.parts[i+1][1]:c.rate
   // 額外比較遊戲顯示的整數倍率。翩飛落地在遊戲百分比頁只有傷害值。
   let compare=''
   if(c.curve&&!(c.id===916011&&i===0)){
    const rounded=Math.round(rate)
    const ref=c.curve===skillPacks.素問.skyCurve?40361:30725
    const test=l=>Math.ceil((ref+c.curve.anchor+(l-c.curve.start)*c.curve.step)*rounded/100-1e-9)
    compare='<small>若採 '+rounded+'%　'+test(c.refLevel)+' → '+test(c.refLevel+1)+'</small>'
   }
   return '<div><span>'+esc(label)+(pct?' · '+esc(pct):'')+'</span><b>'+from[i]+' → '+to[i]+'</b></div>'+
    '<small>與截圖差值　'+da+' ／ '+db+'</small>'+compare
  })
  const match=c.samples.every(([,a,b],i)=>from[i]===a&&to[i]===b)
  audit='<details class="growth62" data-check-growth><summary>截圖驗算 · '+c.refLevel+' → '+(c.refLevel+1)+' 級 · '+(match?'兩級吻合':'有差異')+'</summary>'+
   '<small>使用同一參考面板與檔案倍率回算，部分等級基值由截圖校準。差值為試算減截圖。</small>'+ref+group('公式回算',checks.join(''))+'</details>'
  const now=c.project(lv),next=c.project(lv+1)
  example=group('技能卡參考面板 · '+lv+' → '+(lv+1)+' 級 · 推估',c.samples.map(([k],i)=>row(k,now[i],next[i])).join(''))
 }else audit=ref
 if(live&&c.project&&!branchLocked(n)){
  const a=total()
  if(c.rate){
   const selectedRate=move?.name===n&&!move.flat&&move.rate===move.elem?move.rate:null
   const parts=c.parts||[[c.samples[0][0],c.rate]]
   const active=move?parts.find(([,p])=>p===selectedRate):parts[0]
   const calc=([label,rate])=>{
    const x=skillGrowth.estimate(a,{name:n,rate,elem:rate,element:c.element||'水'},d.calc,lv)
    if(!x)return ''
    return row(label+' · '+rate+'%',x.panel,x.next)
   }
   const chosen=active?calc(active):''
   if(chosen){
    const more=parts.filter(p=>p!==active).map(calc).join('')
    build=group('目前配裝推估 · '+lv+' → '+(lv+1)+' 級 · 內功'+(c.element||'水')+'傷害',chosen)+
     (more?'<details class="growth62"><summary>其他分段與命中情境</summary><div class="moveBrief">'+more+'</div></details>':'')
   }else if(move&&!active){
    build='<small>目前為自訂數值，未套用本招的分段成長。</small>'
   }
  }else if(Number.isFinite(a.治療強度)){
   const mean=(a.最小攻擊+a.最大攻擊)/2
   const now=c.project(lv,mean,a.治療強度),next=c.project(lv+1,mean,a.治療強度)
   if(now.every(Number.isFinite))build=group('目前配裝推估 · '+lv+' → '+(lv+1)+' 級',c.samples.map(([key],i)=>row(key,now[i],next[i])).join(''))
  }
 }
 return example+build+audit+
  '<details class="growth62"><summary>'+esc(n)+(c.branchOnly?' · 武韻分支公式':' · 本家 2 階公式')+'</summary><p>'+esc(c.formula)+'</p><small>原始欄位 '+c.id+(c.branchOnly?' · 未套用本體進階效果。':' · 已含進階效果。')+'</small></details>'
}
function growth62(n,lv,m){
 const native=skillPacks[d.hero.job]?.nativeCards?.[n]
 if(native)return '<div data-native-growth>'+nativeGrowth(n,native,lv,true,m||d.hero.procs.find(p=>p.name===n))+'</div>'
 const special=specialOf(d.hero.job,n)
 if(special?.noLevel)return ''
 if(special?.page?.growth)return healGrowth(special)
 if(window.showSuiyuanAtlas?.baiRecord?.(n)&&!m)return ''
 const family=skillFamily(n),rec=files53[n]||files53[family]
 const k=n==='剎那'?(borrowed(n)?null:911080):nativeGate(n)?923500:studyOwners.has(n)&&borrowed(n)!==!!study54[n]?null:rec?.[0]||(d.hero.job==='碎夢'?n==='碎影'?'911000':null:null)
 const formulas=k?increments62(k,window.showSuiyuanAtlas.native67(n)):''
 let result='<div data-level-growth>'+skillGrowth.info(n,lv,m)+'</div>'
 if(!skillGrowth.active(d.calc)&&d.hero.job==='碎夢'&&isDagger(n)){
  const x=skillParts(total(),m||{name:n,rate:273.9,elem:273.9,flat:0},d.calc,lv)
  if(x.calibrated)result='<div class="moveBrief"><div>第 '+lv+' 級 · 單段面板估值<b>'+fmt(x.panel)+'</b></div>'+levelPreview(x)+'</div>'
  else result='<small>目前倍率、固定傷害或校正設定未套用等級增量。</small>'
 }
 return result+(formulas?'<details class="growth62"><summary>'+esc(n)+' · '+lv+' → '+(lv+1)+' 級公式（候選 '+k+'）</summary>'+formulas+'</details>' :k||n==='花繁凌波'||n==='長歌獻君'?formula53(n):'')
}
function levelPicker(n,m){
 const special=specialOf(d.hero.job,n)
 if(!n||special?.noLevel)return ''
 const lv=skillLevel(n),family=skillFamily(n),dagger=d.hero.job==='碎夢'&&isDagger(n)
 const bai=window.showSuiyuanAtlas?.baiRecord?.(n)
 const curve=skillGrowth.sharedCurve(bai)
 const native=skillPacks[d.hero.job]?.nativeCards?.[n]
 if(native?.previewPair)return '<div class="skillLevel">'+nativeGrowth(n,native,lv)+'</div>'
 const note=d.hero.job==='素問'&&suBasic(n)?(n==='飄絮'?'天問 · 連擊傷害':'素心 · 單體治療')+'。切換姿態時共用等級，無需裝配。':native?.levelFrom?'與'+esc(family)+'共用等級及打造加成。須點出對應武韻才能使用。其他等級為推估。':native?.curve===skillPacks.素問.skyCurve?'技能卡採用天問參考面板，其他等級為校準推估。':native?.curve?'技能卡採用江月參考面板，其他等級為校準推估。':native?(native.project?'技能卡以素心參考面板顯示。':'僅列同面板核對過的等級。'):special?.page?.heals?'僅顯示同面板實測等級的治療量。':bai?(bai.heldRate&&m?.rate===bai.heldRate?'此段僅計倍率，成長待核對。':
  bai.observedOnly?'數值依當級截圖。木樁只計倍率。':
  curve&&d.calc.面板校正===skillGrowth.revised?(lv===curve.start||lv===curve.start+1?'依目前角色面板估算。':'依已核對的相鄰等級線性推估。')+(bai.heldRate?'未核對的分段僅顯示截圖值。':''):
  curve&&bai.sampleBases?'切換至修正版可套用成長公式。':''):skillGrowth.active(d.calc)?(family!==n?'與'+esc(family)+'共用等級 · ':'')+'依有效等級與攻擊係數推估，特殊效果另計。':n==='荊軻·影絕'?'與荊軻現匕共用等級 · 53、60 級有截圖，固定項待補':dagger?(lv===53||lv===54?'53 → 54 級實測 +224':'超出 53～54 級，沿用每級 +224 線性推估'):(family!==n?'與'+esc(family)+'共用 · ':'')+'缺逐級原值，沿用原倍率與參考數值'
 const bonus=craftLevel63(linkedBase(n)||n),base=base63(n)
 const extra=bonus?'<strong class="up63">'+base+' ＋ 打造 '+bonus+' ＝ '+lv+' 級</strong>':''
 if(unified63())return '<div class="skillLevel"><span>'+esc(n)+' · '+lv+' 級</span>'+extra+'<small>'+note+'</small>'+(tab!==5&&window.showSuiyuanAtlas.has(d.hero.job,n)?'<button type="button" data-guide-name="'+esc(n)+'">查圖鑑</button>':'')+'</div>'+growth62(n,lv,m)
 return '<div class="skillLevel" data-level-name="'+esc(n)+'"><span>'+esc(n)+' · 基礎等級</span><button type="button" data-shift="-1" aria-label="降低技能等級" '+(base<=1?'disabled':'')+'>−</button><input aria-label="技能等級" type="number" inputmode="numeric" min="1" step="1" value="'+base+'"><button type="button" data-shift="1" aria-label="提升技能等級">＋</button>'+extra+'<small>'+note+'</small>'+(tab!==5&&window.showSuiyuanAtlas.has(d.hero.job,n)?'<button type="button" data-guide-name="'+esc(n)+'">查圖鑑</button>':'')+'</div>'+growth62(n,lv,m)
}
function changeLevel(box,value){
 const n=box.dataset.levelName
 const lv=Number.isFinite(value)?Math.max(1,Math.min(1e9,Math.trunc(value))):base63(n)
 box.querySelector('input').value=lv
 if(lv===base63(n))return
 d.hero.skillLevels[levelKey(n)]=lv
 render();save()
}
function levelPreview(x){
 if(x.growth)return skillGrowth.preview(x)
 if(!x.calibrated)return ''
 const net=x.levelDelta
 return '<div>相對 53 級<b>'+(net>0?'+':'')+net+'</b></div><div>下級預估 · '+(x.level+1)+' 級<b>'+fmt(Math.max(0,Math.ceil(x.physical+x.elemental+daggerStep-1e-9)))+'</b></div><small>53 → 54 級實測 +224，其他等級按等差推估。</small>'
}
function skillParts(a,m,z=d.calc,level=skillLevel(m.name)){
 const growth=skillGrowth.estimate(a,m,z,level)
 if(growth)return growth
 const preview=skillPacks[d.hero.job]?.nativeCards?.[m.name]?.previewPair
 const mean=(a.最小攻擊+a.最大攻擊)/2,attack=(preview||m.name==='荊軻·影絕'||ult53[m.name]||nativeGate(m.name)||borrowed(m.name)&&study54[m.name])?Math.floor(mean):mean
 const standard=!skillGrowth.active(z)&&d.hero.job==='碎夢'&&z.面板校正!==fitScopes[2]&&!m.flat&&m.rate>0&&m.elem===m.rate&&m.mode!=='圖 5 參照'
 const calibrated=standard&&isDagger(m.name)&&[273.9,274].includes(m.rate)
 const v=standard&&!calibrated&&m.name!=='荊軻·影絕'&&z.面板校正===fitScopes[1]&&dreamForm(m.name)
 const projected=!!v&&(m.rate===v.rate||m.rate===v.monster||m.name==='無盡·絕'&&drawRates.includes(m.rate))
 const atkRate=calibrated?bladeFit.slope:m.rate/100,elemRate=calibrated?bladeFit.slope:m.elem/100
 const levelDelta=calibrated?(level-53)*daggerStep:0
 const fixed=calibrated?bladeFit.offset*atkRate+levelDelta:projected?4031*atkRate:m.flat
 const {element,elementValue}=skillElement(a,m)
 const physical=(calibrated?Math.floor(attack):attack)*atkRate+fixed,elemental=elementValue*elemRate
 return {level,levelDelta,element,elementValue,attack,atkRate,elemRate,fixed,physical,elemental,panel:Math.max(0,calibrated||preview?Math.ceil(physical+elemental-1e-9):Math.round(physical+elemental)),calibrated,projected}
}
function daggerSummary(a,m){
 const x=skillParts(a,m)
 return '<div class="moveBrief"><div>面板傷害估值<b>'+fmt(x.panel)+'</b></div>'+levelPreview(x)+'<small>'+(x.growth?'依目前技能等級推估':x.calibrated?'依 53 級實測校正 · 攻擊、元素每點各 +2.739':'依目前倍率試算，等級增幅未套用')+'</small></div>'
}
function panelLine(a,m,parts){
 const x=parts||skillParts(a,m)
 if(!x.atkRate&&!x.elemRate&&!x.fixed)return ''
 const num=v=>Number(v.toFixed(10))
 return '<div class="moveBrief"><div>技能面板估值 · 單段<b>'+fmt(x.panel)+'</b></div>'+levelPreview(x)+'<div>平均攻擊 '+num(x.attack)+'<b>每點 +'+num(x.atkRate)+'</b></div><div>'+(x.element||'元素')+'攻擊 '+num(x.elementValue??a.元素攻擊)+'<b>每點 +'+num(x.elemRate)+'</b></div>'+
 (x.fixed?'<div>'+(x.growth||x.calibrated||x.projected?'推估基礎傷害':'固定傷害')+'<b>'+num(x.fixed)+'</b></div>':'')+
 '<small>'+(x.growth?'按目前等級計算，基值計入攻擊項。':x.calibrated?'依 53 級荊軻現匕校正，採檔案倍率 273.9%。'+(m.name==='荊軻現匕·連擊'?'連擊沿用同倍率推估。':''):x.projected?'沿用荊軻等效基值推估，尚無本招實測。':isDagger(m.name)?'依目前倍率試算，等級增幅未套用。':'依目前攻擊與元素倍率試算。')+'尚未套用目標防禦、抗性、命中、會心及額外增減傷。</small></div>'
}
function hit(a,t,pve,m=move(),z=d.calc,single=true){
 const card=window.showSuiyuanAtlas?.baiRecord?.(m.name)
 const playerHit=card?.playerRate&&m.rate===card.playerRate&&m.elem===m.rate&&!m.flat&&m.mode!=='圖 5 參照'
 if(card?.monsterRate&&m.rate===m.elem&&!m.flat&&m.mode!=='圖 5 參照'&&[card.monsterRate,card.playerRate].includes(m.rate)){
  const rate=pve?card.monsterRate:card.playerRate
  m={...m,rate,elem:rate}
 }else if(pve&&playerHit)m={...m,rate:card.rates[0].p,elem:card.rates[0].q}
 if(borrowed(m.name)&&(m.studyMode!=='潛學'||m.name==='清風垂露'))m={...m,...studyDefaults(m.name)}
 const slash=d.hero.job==='碎夢'&&m.name==='無盡·絕'
 if(d.hero.job==='碎夢'&&isSoul(m.name)){
  const rate=m.name===soulNames[0]?150:0
  m={...m,rate,elem:rate,hits:1,flat:0}
 }
 if(slash){
  const rate=drawRates[m.drawIndex??((d.hero.draw||1)-1)]
  m={...m,drawIndex:m.drawIndex??((d.hero.draw||1)-1),rate,elem:rate,hits:1,flat:0}
 }
 if(d.hero.job==='碎夢'&&m.name==='鎖魂')m={...m,element:'金'}
 let f=(x,k)=>+x[k]||0,K=k=>Math.max(1,z[k]),shield=(v,k)=>K(k)/(K(k)+Math.max(0,v))
 if(!pve&&f(t,'降低對手攻擊%')){
  const ratio=1-f(t,'降低對手攻擊%')/100
  a={...a,最小攻擊:a.最小攻擊*ratio,最大攻擊:a.最大攻擊*ratio}
 }
 const mountain=a.鐵衣天賦?.includes('開山拳·戰天下')
 if(mountain&&z.崩山印==='生效中')t={...t,防禦:Math.max(0,t.防禦-1000)}
 const blood=d.hero.job==='碎夢'&&m.name==='碧血丹青'
 const excess=a.命中-t.格擋+K('命中常數')*f(a,'命中率%')/100
 const converted=a.定瀾?Math.min(666,Math.max(0,excess)):0
 let h=cap(1+excess/K('命中常數')),gap=Math.max(0,a.會心+converted-t.會心抗性)
 let c=cap(gap/(gap+K('會心常數'))+f(a,'會心率%')/100)
 const pierce=pve?f(a,'對首領破防'):0,ignore=pve?f(a,'對首領忽視元素抗性'):0
 const parts=skillParts(a,m,z,skillLevel(m.levelSource||m.name))
 const bonus142=pve&&a!==sample?yiCeBossBonus(a,t,z,parts):0
 const toElem=parts.elementValue>(a.最小攻擊+a.最大攻擊)/2
 const effective=bonus142>0?{...parts,physical:parts.physical+(toElem?0:bonus142*parts.atkRate),elementValue:parts.elementValue+(toElem?bonus142:0),elemental:parts.elemental+(toElem?bonus142*parts.elemRate:0)}:parts
 let phys=Math.max(0,effective.physical-Math.max(0,f(t,'氣盾')-a.破盾))*shield(t.防禦-a.破防-pierce,'防禦常數')
 let elem=Math.max(0,effective.elemental)*shield(t.元素抗性-a.忽視元素抗性-ignore,'抗性常數')
 let ctrl=pve?a.首領克制:a.流派克制+f(a,attackKey(d.enemy.job).slice(0,2)+'克制'),res=f(t,'抵禦')+(pve?0:f(t,'流派抵禦'))
 let adj=(K('克制常數')+Math.max(0,ctrl))/(K('克制常數')+Math.max(0,res))
 if(z.攻防模型===combatModels[0]){
  const {P,Q,c:chance}=combat14(z,pve,gap,f(a,'會心率%')/100,t.防禦,a.破防+pierce,t.元素抗性,a.忽視元素抗性+ignore,f(a,'忽視防禦%'),f(a,'忽視全元素抗性%'))
  const net=ctrl-res-Math.max(0,f(t,'氣盾')-a.破盾)
  const split=splitDamage14(effective,net,P,Q)
  c=chance
  phys=split.phys
  elem=split.elem
  adj=1
 }
 elem*=1+f(a,'元素傷害%')/100
 const cyclePct=pve?f(a,'首領克制%'):0
 let up=Math.max(0,1+(cyclePct+a['增傷%']+a['技能增強%']+(pve?a['怪物克制%']:a['流派克制%']+f(a,'對玩家增傷%')))/100)
 let down=cap(1-(f(t,'傷害減免%')+f(t,'技能減免%')+f(t,'技能傷害減免%')+(pve?0:f(t,'流派抵禦%')+f(t,'受到玩家傷害降低%')))/100)
 const rule=card?.targetRule&&window.showSuiyuanAtlas.targetRule(m)
 // 同一技能的「忽視」與「無視」先視為同一效果，只折減一次。
 const bypass=pve&&card?.monsterRate?0:!pve&&playerHit&&card.playerIgnore?card.playerIgnore:typeof rule?.ignore==='number'?rule.ignore:rule?.ignore?.[m.baiTarget]
 if(Number.isFinite(bypass))down=cap(1-(1-down)*(1-bypass))
 if(blood)down=cap(1-(1-down)*.8)
 let normal=(phys+elem)*(1+f(t,"破戟承傷%")/100)*adj*up*down*(K('技能常數')+Math.max(0,a.技能增強))/(K('技能常數')+Math.max(0,f(t,'技能減免')))*(pve?(a.藏機?1.05:1):z.競技倍率/100*(1+.05*(a.競技特效?.length||0)))
 const neck=necklaceBonus(a,m)
 const north=northFactor(a,m,pve,single,z)
 const native=skillPacks[d.hero.job]?.nativeCards?.[m.name]
 if(native&&!native.rate||!stanceAllows(d.hero.job,m.name)||native?.branchOnly&&branchLocked(m.name))normal=0
 if(pve&&native?.monsterPct&&native.parts.some(([,p])=>p===m.rate&&m.elem===p)&&!m.flat&&m.mode!=='圖 5 參照')normal*=1+native.monsterPct/100
 if(pve&&native&&m.name==='驚羽'&&m.rate===native.rate&&m.elem===m.rate&&!m.flat&&m.mode!=='圖 5 參照')normal*=2
 if(pve&&isRuin(m.name))normal*=ruinIndex(m.name)===1?3:3.15
 if(blood)normal*=(1+.05*d.hero.blades)*(pve?1.5:1)
 // 911160 的二階倍率已逐段含 1.10 × 1.06，鎖魂另依 911691 的金傷害倍率。
 if(m.name==='花繁凌波'||m.name==='長歌獻君'||m.name==='流風輕雲'||m.name==='狂發一怒'||d.hero.job==='碎夢'&&['夢隱','無盡·閃'].includes(m.name))normal=0
 if(m.name==='心鋒'&&m.extraHeart&&m.rate===338&&m.elem===338&&!m.flat&&!card?.parts.some(r=>r.extraHeart))normal=0
 normal*=(1+neck/100)*(1+woodBonus(a,m)/100)*north
 // 每次只試算選定的傷害欄位。命中次數按同一目標計算。
 const bonus=card?.monsterBonus
 if(pve&&bonus&&m.rate===m.elem&&(bonus.rates?rule&&bonus.rates.includes(m.rate):m.rate===bonus.rate))normal*=1+bonus.pct/100
 if(rule&&(pve||!rule.pveOnly)){
  if(rule.unblockable)h=1
  if((!pve||!rule.playerOnly||m.baiTarget!==rule.playerOnly)&&Object.hasOwn(rule.factors,m.baiTarget))normal*=rule.factors[m.baiTarget]
 }
 if(m.name==='千刃一念'&&card&&!m.flat&&m.mode!=='圖 5 參照'&&m.rate===m.elem){
  const part=card.rates.findIndex(r=>r.p===m.rate)
  if(part>=0){
   const heart=orbitHas('千刃歸心')
   if(pve)normal*=4
   if(part===5&&!heart)normal=0
   else if(heart&&part>0)normal*=1.1
  }
 }
 if(pve&&card?.petMonster&&card.rates.some(r=>r.p===m.rate&&r.q===m.elem)&&!m.flat&&m.mode!=='圖 5 參照')normal*=card.petMonster
 if(card?.guaranteedCrit)c=1
 const hits=card?.falloff?Math.min(m.hits,1)+.5*cap(m.hits-1)+.1*Math.max(0,m.hits-2):m.hits
 if(mountain&&m.name==='開山拳·戰天下')h=1
 let crit=normal*Math.max(1,(a['會心傷害%']-f(t,'會心防禦%'))/100),avg=h*(normal+(crit-normal)*c)*hits
 return {h,c,normal,crit,avg,parts,converted,neck,north,shoe:pve?a.鞋子首領:0,cyclePct:Math.round((cyclePct-(pve?f(a,'鞋子首領'):0)-(pve?f(a,'百鍊首領'):0))*100)/100,bai:a.百鍊加成,pierce,ignore,teamResist:pve?f(a,'首領抵禦%'):0,mirror:pve&&a.藏機,arena:!pve&&a.競技特效}
}
// 用相同的施放次數和木樁血線，將低血量區間與自訂傷害區間交集分開計價。
function executeValue(m,a,affected,firstAffected,subtotal){
 if(m.mode==='圖 5 參照'||!window.showSuiyuanAtlas.dreamExecute(m.name))return 0
 const low=casts({...m,hpWhen:'低於',hpLimit:30,hpBonus:18},a)
 if(!low.affected)return 0
 const i=low.firstAffected,end=i+low.affected,l=Math.max(i,firstAffected),r=Math.min(end,firstAffected+affected)
 const extra=r>l?(subtotal(r)-subtotal(l))*Math.max(-100,m.hpBonus)/100:0
 return .18*(subtotal(end)-subtotal(i)+extra)
}
function raid(a=total()){
 if(a.喝彩)a={...a,首領克制:a.首領克制-200+200*5/duration}
 let t=target(),s=hit(a,t,true,move(),{...d.calc,面板校正:fitScopes[2]}),baseHit=hit(sample,dummy,true,move(),{...freshSettings,面板校正:fitScopes[2]}),factor=s.avg/baseHit.avg,b=1+d.buff.增傷*cap(d.buff.覆蓋率/100)/100
 const dream=d.hero.job==='碎夢'
 const hasLog=dream&&d.hero.procs.some(m=>equipped(m)&&m.name==='一夢千一·斬滅'&&m.count>0)
 let rows=d.hero.skills.map(liveBranch).concat(d.hero.procs.filter(m=>(!dreamProc(m)||dream)&&(!specialProc(m)||specialOf(d.hero.job,m.name)))).filter(m=>equipped(m)&&(m.name!=='飄絮'||m.count>0||m.interval>0)&&stanceAllows(d.hero.job,m.name)&&!(skillPacks[d.hero.job]?.nativeCards?.[m.name]?.branchOnly&&branchLocked(m.name))).map(m=>{
  if(dream&&m.name==='一夢千一'&&m.mode!=='圖 5 參照')m={...m,mode:'手填倍率',rate:240,elem:240,element:'金',flat:0,hits:1}
  if(isRuin(m.name)&&m.mode==='圖 5 參照')m={...m,mode:'手填倍率',rate:276,elem:276,hits:1,flat:0}
  if(d.hero.job==='碎夢'&&m.name==='碧血丹青')m={...m,mode:'手填倍率',rate:673.2,elem:673.2,hits:1,flat:0,interval:0}
  if(m.name===soulNames[1])return {...m,count:0,affected:0,neck:0,north:1,value:0}
  if(charged(m.name)||isSoul(m.name))m={...m,mode:'手填倍率'}
  const {count,affected,firstAffected}=casts(m,a)
  const execute=prefix=>dream&&!hasLog?b*executeValue(m,a,affected,firstAffected,prefix):0
  const neck=necklaceBonus(a,m)
  const north=m.mode==='圖 5 參照'&&m.name==='荊軻·影絕'?1:northFactor(a,m,true,false)
  if(charged(m.name)&&m.name==='無盡·絕'){
   const units=drawRates.map((_,drawIndex)=>hit(a,t,true,{...m,drawIndex},d.calc,false).avg)
   const prefix=n=>Math.floor(n/3)*sum(units)+sum(units.slice(0,n%3))
   const bonus=(prefix(firstAffected+affected)-prefix(firstAffected))*Math.max(-100,m.hpBonus)/100
   return {...m,count,affected,neck,north,echoThird:!!a.副本天賦?.[0]&&d.calc.回響範圍!=='整招估算',execute:execute(prefix),value:b*(prefix(count)+bonus)}
  }
  const support=skillPacks[d.hero.job]?.nativeCards?.[m.name]
  const unit=support&&!support.rate?0:m.mode==='圖 5 參照'?m.ref*10000/(m.baseCount||1)*factor*(1+neck/100)*(1+woodBonus(a,m)/100)*north:hit(a,t,true,m,d.calc,false).avg
  return {...m,count,affected,neck,north,execute:execute(n=>n*unit),value:unit*b*(count+affected*Math.max(-100,m.hpBonus)/100)}
 })
 if(dream)dreamExtraRows(a,t,rows,b)
 const extra=sum(rows.map(r=>r.execute||0))
 if(extra>0)rows.push({...move('一夢千一·斬滅'),derived:true,north:1,value:extra})
 return {...s,lion:a.喝彩,rows,hasLog,total:sum(rows.map(r=>r.value))}
}
let freshSettings
function shadowReady(){return orbitHas('荊軻·影絕')}
// 換分支保留次數、詞條與自訂間隔。套用招式冷卻者隨分支更新。
function branchMove(m,name){
 const old=dreamForm(m.name),next=dreamForm(name)
 const auto=m.interval&&(m.interval===old?.cd||m.name===soulNames[1]&&m.interval===4)
 const interval=['翩飛','江月見重山','落花舞風輕'].includes(talentBase(name))?m.interval:next?(auto?next.cd||0:m.interval):0
 return {...m,...dbMove(name,m.count),interval}
}
function liveBranch(m){
 if(d.hero.job==='素問'&&linkedBase(m.name)){
  const name=linkedName(m.name)
  return name===m.name?m:{...m,name}
 }
 if(branchLocked(m.name))return branchMove(m,gatedBase(m.name))
 if(oldSoul(m.name)||m.name===soulNames[1]&&!soulTalent(2))return branchMove(m,soulNames[0])
 if(m.name===ruinNames[1]&&!ruinReady())return branchMove(m,ruinNames[0])
 if(m.name==='荊軻·影絕'&&!shadowReady())return branchMove(m,'荊軻現匕')
 return m
}
function selected(){return liveBranch(d.group==='攜帶技能'?d.hero.skills[d.choice]||d.duel:d.duel)}

function valid(a){return a.最小攻擊<=a.最大攻擊&&a.氣血上限>0&&a['會心傷害%']>=100}
function mods(p){
 return path(p).map((m,i)=>'<div class="mod">'+field(p+'.'+i+'.key','',aff)+field(p+'.'+i+'.val','','','title="增減數值"')+btn('−','drop:'+p+':'+i)+'</div>').join('')+btn('＋ 詞條','plus:'+p)
}
