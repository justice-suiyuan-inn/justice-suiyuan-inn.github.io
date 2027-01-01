// 首頁只先執行主要屬性。相同檔案的並行請求共用一次下載，失敗後可再試。
const homeFiles=new Map()
function homeFile(name){
 if(!homeFiles.has(name)){
  const script=document.createElement('script')
  const task=new Promise((resolve,reject)=>{
   script.src=name+'.js'+(name==='home-enhance'?'?v=gear164':name==='training-data'?'?v=traits134':name==='home-traits'?'?v=card153':name==='home-combat'?'?v=orbit165':name==='training-model'?'?v=dream157':name==='inner-lines'?'?v=region132':name==='home-details'?'?v=elem128':name==='home-moves'?'?v=su125':name==='home-special'?'?v=su118':name==='home-cells'?'?v=season142':name==='home-math'?'?v=su124':name==='home-wuyun'?'?v=orbit165':name==='home-stat-fields'?'?v=elem14':'')
   script.onload=()=>resolve()
   script.onerror=()=>{
    homeFiles.delete(name)
    script.remove()
    reject(new Error(name+' 載入失敗'))
   }
  })
  homeFiles.set(name,task)
  document.head.append(script)
 }
 return homeFiles.get(name)
}
async function loadHomeFiles(files){
 await Promise.all(files.map(name=>name==='training-model'
  ?homeFile('training-data').then(()=>homeFile(name))
  :homeFile(name)))
}
const homeViews={
 '主要屬性':{files:[],view:job=>mainView(job)},
 '入戰屬性':{files:['home-stat-fields','training-model','home-combat'],view:job=>combatView(job)},
 '詳細屬性':{files:['home-stat-fields','home-details'],view:job=>detailsView(job)}
}
let viewRequest=0
async function switchHomeView(name,scroll=false){
 if(!Object.hasOwn(homeViews,name))return
 const request=++viewRequest
 const bar=$('attrBar')
 bar.setAttribute('aria-busy','true')
 try{
  await loadHomeFiles(homeViews[name].files)
 }catch(error){
  if(request===viewRequest){
   $('attrBar').removeAttribute('aria-busy')
   $('toast').textContent=error.message+'，請再點一次分頁。'
  }
  return
 }
 if(request!==viewRequest)return
 mode=name
 render()
 if($('toast').textContent.endsWith('請再點一次分頁。'))$('toast').textContent='本機自動儲存'
 $('attrBar').querySelector('button[aria-pressed=true]').focus({preventScroll:true})
 if(scroll)openSection('attrBar')
}

function loadTitle(t){
 const items=d.hero.load[t].filter((_,i)=>t!=='特質'||!closedTrait(i))
 return t+'　·　'+items.filter(equipped).length+' / '+items.length
}
function specialTitle(){
 const count=specialsFor(d.hero.job).length
 return '特殊技能　·　無需裝配'+(count?'（'+count+'）':'')
}
const cellsFiles=['slot-icons','home-cells']
const trainingFiles=[...cellsFiles,'training-model','android-notes']
const homeSections={
 heroEnhance:{title:()=>'裝備強化　·　12 個部位',files:['home-enhance','android-notes'],body:()=>enhancementView()},
 heroCraft:{title:()=>'裝備打造　·　6 個部位',files:['home-craft'],body:()=>craftSection()},
 heroStones:{title:()=>'鑲嵌玉石　·　32 孔',files:['home-stones'],body:()=>stonesView()},
 hero特質:{title:()=>loadTitle('特質'),files:[...trainingFiles,'home-traits'],body:()=>traitView()},
 hero內功:{title:()=>loadTitle('內功'),files:[...trainingFiles,'inner-lines','coefficients-inner','home-inner'],body:()=>innerView()},
 moves:{title:()=>'攜帶技能　·　'+d.hero.skills.filter(equipped).length+' 項',files:[...cellsFiles,'coefficients-steps','android-notes','home-moves'],body:()=>rotation()},
 specialMoves:{title:specialTitle,files:[...cellsFiles,'coefficients-steps','home-moves','home-special'],body:()=>specialContent()},
 wuyun:{title:()=>'武韻 · 星樞羅盤',files:['home-wuyun'],body:()=>starMap()},
 points:{title:()=>'修行配點　·　'+attackKey(d.hero.job),files:['home-points'],body:()=>practice()},
 math:{title:()=>'試算公式與可調參數',files:['home-math'],body:()=>formulaContent()}
}
function orbitUsage(){
 return '已用 '+usedOrbit(orbitData())+' 點'
}
function sectionHTML(id,opened){
 const section=homeSections[id]
 const content=section.ready&&opened.includes(id)?section.body():'<p data-pending role="status">載入中…</p>'
 const counter=id==='wuyun'?'<span id="orbitUsage" role="status" aria-atomic="true">'+orbitUsage()+'</span>':''
 return '<details name="homeSection" id="'+id+'"><summary>'+esc(section.title())+counter+'</summary>'+content+'</details>'
}
function centerCompass(){
 const v=$('skyView')
 if(!v)return
 v.scrollLeft=(v.scrollWidth-v.clientWidth)/2
 v.scrollTop=(v.scrollHeight-v.clientHeight)/2
}
async function fillSection(el){
 const section=homeSections[el.id]
 const pending=el.querySelector(':scope > [data-pending]')
 if(!pending)return
 pending.textContent='載入中…'
 try{
  await loadHomeFiles(section.files)
  section.ready=true
  if(!pending.isConnected||!el.open)return
  pending.insertAdjacentHTML('beforebegin',section.body())
  pending.remove()
  if(el.id==='wuyun')centerCompass()
  refresh()
 }catch(error){
  console.error(error)
  pending.textContent='載入失敗，請收合後再展開重試。'
 }
}
async function openHomeSection(id){
 const el=$(id)
 if(!el||!Object.hasOwn(homeSections,id))return false
 el.open=true
 await fillSection(el)
 return el.isConnected&&el.open&&!el.querySelector(':scope > [data-pending]')
}
// 收合上方長區塊後，讓剛點選的標題保持在可見範圍內。
$('page').addEventListener('click',e=>{
 const summary=e.target.closest('details[name="homeSection"] > summary')
 if(!summary||summary.parentElement.open)return
 requestAnimationFrame(()=>{
  if(!summary.isConnected||!summary.parentElement.open)return
  if(summary.getBoundingClientRect().top<$('nav').getBoundingClientRect().bottom)
   summary.scrollIntoView({block:'start'})
 })
})
$('page').addEventListener('toggle',e=>{
 const el=e.target
 if(!el.open||!Object.hasOwn(homeSections,el.id))return
 // 舊版瀏覽器不支援 details 的 name 分組時，只收合首頁同層區塊。
 for(const other of $('page').querySelectorAll(':scope > details[name="homeSection"][open]')){
  if(other!==el)other.open=false
 }
 fillSection(el)
},true)
function stancePicker(){
 if(d.hero.job==='素問')return '<div class="stance" role="group" aria-label="素問模式">'+['天問','素心'].map(k=>'<button data-act="suMode:'+k+'" aria-pressed="'+(d.hero.suMode===k)+'">'+k+(k==='天問'?' · 輸出':' · 治療')+'</button>').join('')+'</div>'
 if(d.hero.job!=='鐵衣')return ''
 return '<div class="stance" role="group" aria-label="鐵衣姿態">'+['御','破'].map(k=>'<button data-act="stance:'+k+'" aria-pressed="'+(d.hero.stance===k)+'">'+k+(k==='御'?' · 防禦':' · 攻擊')+'</button>').join('')+'</div>'
}
function home(opened=[]){
 const battle=mode==='入戰屬性'
 const job='<div class="jobPanel"><div class="schoolSwitch">◆ '+field('hero.job','',schools).replace('aria-label="hero.job"','aria-label="切換職業"')+'</div>'+stancePicker()+'</div>'
 const grid=homeViews[mode].view(job)
 return '<div class="row" id="attrBar"><h2>角色面板</h2><div class="tools" role="group" aria-label="屬性顯示方式">'+['主要屬性','入戰屬性','詳細屬性'].map(n=>'<button type="button" class="'+(n===mode?'active':'')+'" data-act="view:'+n+'" aria-pressed="'+(n===mode)+'">'+n+'</button>').join('')+'</div></div><p class="baseNote">'+(Object.hasOwn(schoolBases,d.hero.job)?heroLabel()+'空裝基礎　·　唯讀':'此職業基礎值待補，暫用碎夢空裝基礎試算')+(battle?'　｜　顯示套用增益後的數值，金字為相較常駐的增減。其餘數值列在下方「額外屬性」。':'　｜　下方配置自動加總，金字顯示加成。詳細屬性可展開攻擊與怪物克制。斜線分隔點數與百分比，未提供的攻擊區間顯示「—」。')+(d.hero.job==='素問'?'<br>氣盾已含「清風·悟」53 級的 680 點，無須再加。':'')+'</p>' +grid+baiView(d.hero.load.裝備)+bondView(d.hero.load.裝備)+'<p>總評包含強化套裝、周天與已填的評分詞條。每點加成可在修行配點查看。</p><section id="job"><h2>角色養成</h2><div class="row"><strong>'+esc(d.hero.job)+'技能組</strong>'+btn('改用本職技能組','class')+'</div><p>換職後不相容的技能會移到未裝備清單，按上方按鈕可重建技能組。所有資料自動儲存在此瀏覽器。</p><small>空裝已含化境精通的氣血上限 +1,600、攻擊 +30，無須另加。</small></section>'
  +Object.keys(homeSections).map(id=>sectionHTML(id,opened)).join('')
}
function paintAttributes(a,origin){
 const value=(o,k)=>k===attackKey(d.hero.job)?(o.最小攻擊+o.最大攻擊)/2:mode!=='主要屬性'?panelValue(o,k):o[k]||0
 document.querySelectorAll('[data-stat]').forEach(el=>{
 const detail=mode==='詳細屬性'||!!el.closest('.moreStats')
 const number=(x,k='')=>detail?(Number.isFinite(x)?x.toFixed(1)+(k.endsWith('%')?'%':''):'—'):k.endsWith('%')?percent(x):fmt(x)
  let k=el.dataset.stat,v=value(a,k),diff=v-value(origin,k)
  el.textContent=k==='氣血上限'&&!detail?number(v,k)+' / '+number(v,k):number(v,k)
  if(['滄瀾','潮光'].includes(d.hero.job)&&['武蘊等級','武蘊階段'].includes(k))el.textContent='待補'
  if(k==='怒氣')el.textContent=number(v)+'/'+number(a.怒氣上限)
  if(detail&&!['武蘊等級','武蘊階段','怒氣'].includes(k))el.textContent=displayStat(a,k)
  if(k==='不屈')el.textContent=number(v)+'/'+number(a.不屈上限)
  const deltaLabel=(n,pct=false)=>Math.abs(n)<.05?'':(n>0?'+':'')+Number(n.toFixed(1))+(pct?'%':'')
  let net=detail?deltaLabel(diff,k.endsWith('%')):(Math.trunc(diff)||diff&&k.endsWith('%'))?(diff>0?'+':'')+number(diff,k):''
  if(detail&&statPairs.includes(k))net=[net,deltaLabel(value(a,k+'%')-value(origin,k+'%'),true)].filter(Boolean).join(' / ')
  if(detail&&(k==='攻擊區間'||k===attackKey(d.hero.job)+'區間')){
   const lo=deltaLabel(a.最小攻擊-origin.最小攻擊),hi=deltaLabel(a.最大攻擊-origin.最大攻擊)
   net=lo||hi?(lo||'0')+'～'+(hi||'0'):''
  }
  el.previousElementSibling.querySelector('em').textContent=net
  if(mode==='入戰屬性')el.closest('.line').classList.toggle('hasBonus',!!net)
 })
}
const renderPage=home
function paintPanel(a){
 if(typeof updateJiangExamples==='function')updateJiangExamples(a)
 document.querySelectorAll('[data-dagger-panel]').forEach(el=>{
  el.innerHTML=daggerSummary(a,liveBranch(d.hero.skills[el.dataset.daggerPanel]))
 })
 document.querySelectorAll('[data-skill-state]').forEach(el=>{
  const html=skillStatus(el.dataset.special||liveBranch(d.hero.skills[el.dataset.skillState]).name)
  if(el.innerHTML!==html)el.innerHTML=html
 })
 if(mode==='入戰屬性')combat.paint(a)
 else paintAttributes(a,baseFor(d.hero.job))
 if($('rating'))$('rating').textContent=fmt(a.總評)
 if($('points').querySelector('[id^=bonus]'))paintPoints()
}
