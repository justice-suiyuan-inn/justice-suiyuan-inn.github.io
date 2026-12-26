// 已核對的本家絕技。未列入者維持原名錄的可用範圍。
const ultimateOwners=skillPacks.絕技.ultimateOwners
const nativeOnly54=new Map(Object.entries(skillPacks).flatMap(([k,v])=>(v.nativeOnly||[]).map(n=>[n,k])))
function classAllowed(n,job){
 const native=nativeOnly54.get(n?.replace(/\s/g,''))
 if(native)return job===native
 const owner=ultimateOwners.get(n?.replace(/\s/g,''))
 return !owner||owner===job
}
// 介紹共用，初傳的倍率、冷卻和效果只在跨流派使用。
const study=Object.fromEntries(["鐵衣","玄機","血河","神相","素問","龍吟","九靈","潮光","滄瀾","碎夢"].map(k=>[k,skillPacks[k].study]))
const studyOwners=new Map(Object.entries(study).flatMap(([job,names])=>names.split(' ').map(n=>[n,job])))
function borrowed(n,job=d.hero.job){return studyOwners.has(n)&&studyOwners.get(n)!==job}
const files53=skillSection('files53')
const skillFormulaNotes=skillSection('formulaNotes')
function formula53(n){
 if(n==='花繁凌波')return '<details class="file53"><summary>59級花海增益與冷卻</summary><p>破防1483點、元素攻擊593點為截圖固定值，尚無逐級公式。盛放是否已計入畫面待核，預設不重複加成。千機紀年可在入戰屬性另選。</p><p>清幽只縮短鼓舞冷卻至50秒，小隊公共冷卻仍為60秒。</p></details>'
 if(n==='長歌獻君')return '<details class="file53"><summary>截圖公式・59級絕塵</summary><p>以隊友人數 n 計算，不含自己。自身攻速增加 (20＋5n)%，隊友攻速增加 (10＋4n)%。攻擊與全元素攻擊各增加 (5＋n)%。</p><p>尚未找到完整對應的檔案算式。入戰屬性可選人數與受益對象，摧破的浮動增幅未計入。</p></details>'
 if(n==='立闕為牢'){
 const main=nativeGate(n)
 return '<details class="file53"><summary>檔案公式・'+(main?'滄瀾本家 923500':'潛學 923860')+'</summary>'+(main?'<p>滄瀾技能音效 liqueweilao 與編號相符。百分比欄及說明算式一致。</p><p>傷害＝⌈（外功均攻＋水元素值）× 2.16 ＋ N[1]⌉</p><p>持續傷害＝⌈（外功均攻＋水元素值）× 0.39 ＋ N[2]⌉</p>':'<p>潛學的百分比欄與54級截圖一致，首擊採144%，持續傷害每0.5秒39%。說明算式首擊係數與本家相同，未套入潛學。</p>')+'<small>試算採外功均攻或目前流派均攻（向下取整）與面板元素攻擊，未計未知固定項。來源為技能說明與百分比、攻擊元素完整係數、全職業同號來源對照。</small></details>'
 }
 const rec=borrowed(n)&&n==='剎那'?[911633,['（均攻 ＋ N[1] ＋ 金攻擊）× 1.8']]:files53[n]
 if(!rec||(n!=='剎那'&&studyOwners.has(n)&&borrowed(n)!==!!study54[n]))return ''
 const [id,lines]=rec
 const info=skillFormulaNotes[n]||''
 return '<details class="file53"><summary>檔案公式・候選 '+id+'</summary><p>'+info+'</p>'+((ult53[n]||study54[n])?.compare?'<p>截圖對照・'+(ult53[n]||study54[n]).compare+'</p>':'')+lines.map(x=>'<p>'+x+'</p>').join('')+'<small>依技能段落、倍率或同號線索比對。均攻取上下限平均後無條件捨去。元素值依各列屬性。N 為未解出的查表值，未自動套入。'+(borrowed(n)?'僅列潛學分支。':'')+'來源為攻擊元素完整係數及 Android12 技能算式表，列出匹配格位的化簡式。</small></details>'
}
const ult53=skillPacks.絕技.ult53

const fileRates56=skillSection('fileRates56')
function apply56(n,u){
 const rows=u.rows.filter(r=>r[2])
 u.compare=rows.map(r=>r[0]+' '+r[2]+'%').join('、')
 rows.forEach((r,i)=>r[2]=fileRates56[n][i])
 return rows.map(([k,,v])=>[k,v])
}
skillPacks.絕技.initParts(apply56,fileRates56)
function ultParams(n,i=0){
 const [,rate,hits=1]=ult53[n].parts[i]
 return {rate,elem:rate,hits,flat:0,ref:0,mode:'手填倍率',ultPart:i}
}
function ultControls(m,p){
 if(m.name==='花繁凌波'||m.name==='長歌獻君'||m.name==='狂發一怒'||m.name==='流風輕雲')return '<small>'+ult53[m.name].source+'</small>'
 const u=ult53[m.name],opts=u.parts.map(([k,v,h])=>k+' '+Number(v.toFixed(5))+'%'+(h?' × '+h:''))
 return '<div class="tabs">'+opts.map((label,i)=>{const a=ultParams(m.name,i);return '<button type="button" data-ult53="'+i+'" data-move51="'+p+'" aria-pressed="'+(m.rate===a.rate&&m.elem===a.elem&&m.hits===a.hits&&(m.name!=='大鬧天宮'||![2,4].includes(i)||(m.ultPart??2)===i)&&(m.name!=='冰火絕滅'||i>1||(m.ultPart??0)===i))+'">'+label+'</button>'}).join('')+'</div><small>'+u.source+' 檔案候選僅取係數，未含查表值。攻擊與元素暫用相同倍率。</small>'
}
const study54=skillSection('study54')
for(const [n,u] of Object.entries(study54))if(fileRates56[n])apply56(n,u)
const gate57=skillPacks.滄瀾.gate57(study54)
const nativeGate=n=>n==='立闕為牢'&&!borrowed(n)
const gateDefaults=()=>({rate:216,elem:216,hits:1,mode:'手填倍率',flat:0,ref:0,studyMode:''})
function studyRates(n){return (nativeGate(n)?gate57:study54[n])?.rows?.filter(row=>row[2])||[]}
function studyDefaults(n){
 const rate=studyRates(n)[0]?.[2]||0
 return {rate,elem:rate,flat:0,hits:1,mode:'手填倍率',ref:0,studyMode:'潛學'}
}
function manualKey(n){return 'm:'+(borrowed(n)?'潛學:':'')+n}
function studyControls(m,p){
 const rows=studyRates(m.name)
 if(!rows.length)return '<small>'+(m.name==='清風垂露'?'潛學治療，不計入傷害。':'潛學數值待補，未套用本家倍率。')+'</small>'
 if(m.name==='剎那')return '<div class="tabs"><button type="button" data-study51="0" data-move51="'+p+'" aria-pressed="'+(m.rate===180&&m.elem===180&&m.hits===1)+'">傷害 180%</button></div><small>潛學初傳・54～55 級，單段攻擊與金攻擊各 180%。開啟成長時，此招試用原版公式。</small>'
 const note=({飛鯊:'衝撞每次計算，對怪物額外傷害未計入。',攝神追命:'易傷未自動計入。',立闕為牢:'封閉持續傷害僅適用於敵方玩家。'})[m.name]||''
 return '<div class="tabs">'+rows.map(([label,,rate,suffix],i)=>'<button type="button" data-study51="'+i+'" data-move51="'+p+'" aria-pressed="'+(m.rate===rate&&m.elem===rate&&m.hits===1)+'">'+label+' '+rate+'%'+(suffix||'')+'</button>').join('')+'</div><small>'+(nativeGate(m.name)?'滄瀾本家':'潛學初傳 54 級')+'，每次按所選單段估算，攻擊與元素暫用同一倍率。'+note+'</small>'
}
const stages41=skillPacks.碎夢.stages41
const main41=n=>n==='荊軻·影絕'?'荊軻現匕':stages41.get(n)||n
const merged41=n=>['百裂千擊','月輪','荊軻現匕','剎那','入夢之光'].includes(main41(n))
// 只合併百家名錄中已存在的同系招式。善惡斷的無後綴紀錄是分支說明。
const throwBranches=skillPacks.百家.throwBranches
const baiFamilies=new Map()
for(const n of Object.keys(skillCatalogue.百家)){
 const root=n.split('·')[0]
 if(!baiFamilies.has(root))baiFamilies.set(root,[])
 baiFamilies.get(root).push(n)
}
for(const [root,items] of baiFamilies){
 if(root==='打狗棍'||items.length<2){baiFamilies.delete(root);continue}
 if(root==='鐵山靠')items.splice(0,items.length,'鐵山靠','鐵山靠·木曜','鐵山靠·止隱','鐵山靠·三戈')
 else if(root==='善惡斷')items.splice(0,items.length,'善惡斷·黑','善惡斷·伶音','善惡斷·白')
 else if(root==='乾坤一擲')items.sort((a,b)=>throwBranches.indexOf(a)-throwBranches.indexOf(b))
 else items.sort((a,b)=>Number(b===root)-Number(a===root)||a.localeCompare(b,'zh-TW'))
}
const baiVersions=n=>Object.hasOwn(skillCatalogue.百家,n)?baiFamilies.get(n.split('·')[0]):undefined
const baiBase=n=>baiVersions(n)?.[0]||n
function talentBase(n){
 for(const job of ['素問','鐵衣']){
  const family=wuyunJobs.get(job)?.branchBase
  if(family?.[n])return family[n]
  if(family&&Object.values(family).includes(n))return n
 }
}
const samePick=(a,b)=>talentBase(a)?talentBase(a)===talentBase(b):baiBase(commonName(a))===baiBase(commonName(b))
function occupiedElsewhere(list,i,n){
 return !!n&&list.some((m,j)=>i!==j&&equipped(m)&&samePick(m.name,n))
}
