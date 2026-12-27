function tiles93(t,i){
 const h=d.hero,sk=t==='技能',items=sk?h.skills.map(liveBranch):h.load[t],cur=items[i],rows=[]
 if(sk){
  const tpl=document.createElement('template')
  tpl.innerHTML=skillPicker(cur,i)
  for(const o of tpl.content.querySelectorAll('optgroup:not([disabled]) option'))rows.push({n:o.textContent,g:o.parentNode.label,v:o.value})
 }else{
  const map=new Map(trainingData.filter(x=>x.t===t).map(x=>[x.n,x]))
  for(const n of listOf(t))if(!map.has(n)&&!training.named(t,n))map.set(n,{n,g:t==='特質'?roster.find(x=>x.name===n)?.g||'其他':'其他'})
  for(const x of map.values())if(x.g!=='歷代賽季'&&!x.passive)rows.push(x)
 }
 const match=(r,x)=>x.name===r.n||(!sk&&training.named(t,x.name)?.n===r.n)
 const own=r=>equipped(cur)&&match(r,cur)&&!r.v?.startsWith('@')
 const taken=r=>items.some((x,j)=>j!==i&&equipped(x)&&match(r,x))
 const choices=rows.filter(r=>(own(r)||!taken(r))&&(t!=='特質'||traitAvailable(h,i,r.n)))
 if(t==='特質')return choiceList93(t,i,choices.map(r=>({...r,g:traitType(r)})),own)
 if(!sk)choices.sort((a,b)=>Number(b.g===h.job)-Number(a.g===h.job))
 return choiceList93(t,i,choices,own)
}
function choiceList93(t,i,choices,own){
 const special=t==='特殊技能',sk=special||t==='技能'
 const card=r=>{
  const pic=art93(special?'技能':t,r.n,r.g),on=own(r)
  return '<button type="button" '+(special?'data-act':'data-put93')+'="'+esc(r.v||r.n)+'" data-group93="'+esc(r.g)+'" aria-pressed="'+on+'"><i class="'+(pic?'':'seal93')+'" style="--ink:'+((r.n.codePointAt(0)*7)%155+145)+'">'+(pic||esc(r.n[0]))+'</i><b>'+esc(r.n)+'</b>'+(sk?tileLevel63(r.n):'<small>'+(on?'✓ 已裝備':esc(r.g))+(pic.includes('示意圖')?' · 示意':/推定|線索|候選/.test(pic)?' · 推定':'')+'</small>')+'</button>'
 }
 return '<div class="choices93" data-type93="'+t+'" data-pos93="'+i+'"><div class="tools93"><input type="search" aria-label="搜尋'+t+'" placeholder="搜尋'+t+'名稱"><select aria-label="'+t+'分類"><option value="">全部分類</option>'+unique(choices.map(r=>r.g)).map(g=>'<option>'+esc(g)+'</option>').join('')+'</select></div><div class="cards93">'+choices.map(card).join('')+'</div><small class="none93" '+(choices.length?'hidden':'')+'>沒有符合的'+t+'，請更換搜尋條件。</small>'+(special?'':'<small class="hint93">點選即可裝備 · '+(t==='內功'?'同名內功可在圖鑑切換五行圖示。推定與示意圖尚待核對':'尚未配對的圖示以首字顯示')+'</small>')+'</div>'
}
function filter93(el){
 const box=el.closest('.choices93'),q=(box.dataset.type93==='技能'?commonName(box.querySelector('input').value.trim()):box.querySelector('input').value.trim()).replace(/[蕩盪]江[鬥門]/g,'蕩江鬥').replace(/役魂術/g,'役傀術').replace(/寒光淩刃/g,'寒光凌刃').replace(/[·．・]/g,''),g=box.querySelector('select').value
 let count=0
 for(const b of box.querySelectorAll('button')){
  const name=b.querySelector('b').textContent
  const matches=b.dataset.group93==='百家'?baiVersions(name)||[name]:[name]
  b.hidden=!!((g&&b.dataset.group93!==g)||!matches.some(n=>n.replace(/[·．・]/g,'').includes(q)))
  if(!b.hidden)count++
 }
 box.querySelector('.none93').hidden=count>0
 box.querySelector('.cards93').scrollTop=0
}
function focusSkills(i,selected=false,t='技能'){
 const special=t==='特殊技能',board=$(special?'specialMoves':t==='技能'?'moves':'hero'+t)?.querySelector('.cellBlock')
 const slot=board?.querySelector('[data-act="'+(special?'special:':'cell:'+t+':')+i+'"]')
 if(!slot)return
 const cards=board.querySelector('.cards93')
 const pick=cards?.querySelector('[aria-pressed="true"]:not([hidden])')
 const target=selected&&pick?pick:slot
 target.focus({preventScroll:true})
 if(!cards){slot.scrollIntoView({block:'nearest'});return}
 if(pick){
  const a=pick.getBoundingClientRect(),b=cards.getBoundingClientRect()
  if(a.top<b.top-1)cards.scrollTop+=a.top-b.top
  else if(a.bottom>b.bottom+1)cards.scrollTop+=a.bottom-b.bottom
 }
 const intro=board.querySelector('.s38,.skillText,.tgDesc')
 const end=Math.max(cards.getBoundingClientRect().bottom,intro?.getBoundingClientRect().bottom||0)
 const top=(special||t==='技能'?board:slot).getBoundingClientRect().top
 const margin=$('nav').getBoundingClientRect().height+10
 const start=Math.min(cards.getBoundingClientRect().top,Math.max(top,end-innerHeight+margin+12))
 if(top<margin||end>innerHeight-12)window.scrollBy(0,start-margin)
}
function put93(b){
 const {type93:t,pos93:p}=b.closest('.choices93').dataset,i=+p,v=b.dataset.put93
 if(openCell[t]!==i||b.hidden)return
 if(t==='特質'&&!traitAvailable(d.hero,i,v))return
 if(t==='技能'){
  if(b.getAttribute('aria-pressed')!=='true')applySlot93(i,v)
  focusSkills(i,true)
  return
 }
 if(b.getAttribute('aria-pressed')==='true')return
 else{
  const items=d.hero.load[t],old=items[i]
  if(old.name===v||training.named(t,old.name)?.n===v)old.off=false
  else{
   if((old.gem||old.mods.length)&&!confirm('換成「'+v+'」會移除這格原有詞條，確定更換？'))return
   items[i]=item(v)
  }
  render();save()
 }
 focusSkills(i,true,t)
}

function applySlot93(i,n){
  const h=d.hero
  if(n.startsWith('@')){
   const j=Number(n.slice(1)),m=h.reserve[j]
   if(m&&!occupiedElsewhere(h.skills,i,m.name)&&allowSoul(m.name,i)&&allowRuin(m.name,i)&&permits(h.skills,i,category(m,h.job),h.job)){h.reserve.splice(j,1);swapSkill(i,{...m,off:false})}
  }else swapSkill(i,n?{...blankMove(),...dbMove(n,1)}:blankMove())
}
function cellGrid(t){
 const skill=t==='技能',gem=t==='內功',items=skill?d.hero.skills.map(liveBranch):d.hero.load[t],n=skill?8:gem?6:items.length
 const cell=i=>{
  if(t==='特質'&&closedTrait(i))return '<button type="button" class="loadCell empty" disabled aria-label="下排第 6 格 暫未開放" style="opacity:.7;cursor:not-allowed"><i class="petal" style="--tone:185;filter:grayscale(1)"><img src="'+slotArt.flower+'" alt=""></i><small>暫未開放</small></button>'
  const x=items[i],name=x&&equipped(x)?x.name.trim():'',label=(t==='特質'?traitLabel(i):t+'第 '+(i+1)+' 格')+'　'+(name||'空位')
  const kind=t==='特質'?(i===3?'防禦特質':lockedTrait(i)?(i===0?'固定大特質':'固定小特質'):i===1||i===9&&!d.hero.traitSplit?'大特質':'一般特質'):skill?(name?category(x,d.hero.job):lanes[i].join('・')):''
  const art=skill&&name?skillArt[name.replace(/[・．]/g,'·').replace(/·金$/,'')]:''
  const image=name?(slotArt[art]?art:''):gem?'gem':'flower'
  const lv=skill&&name?skillLevel(name):name&&x.gem?x.gem.lv:''
  const shape=(!gem&&!name||t==='特質')?'petal':'round'
  const icon=(name&&art93(t,name))||(image?'<img alt="" draggable="false" src="'+slotArt[image]+'">':'<span>'+esc([...name][0])+'</span>')
  return '<button type="button" class="loadCell '+(name?'filled':'empty')+(skill&&i===2?' ultimate':'')+'" data-kind="'+esc(kind)+'" title="'+esc(label+kind)+'" aria-label="'+esc(label+" "+kind)+'" aria-pressed="'+(openCell[t]===i)+'" data-act="cell:'+t+':'+i+'"><i class="'+shape+'" style="--tone:'+(185+(name.codePointAt(0)||0)%96)+'">'+icon+(lv?'<b>'+lv+'</b>':'')+'</i>'+(t==='特質'&&i===3?'<span class="guard142" aria-hidden="true">防</span>':'')+(skill&&!name?'<em>'+(!name&&i===7?'本家・潛學<br>百家':esc(kind))+'</em>':'')+(name||t==='特質'?'<small>'+esc(name)+'</small>':'')+'</button>'
 }
 const pos=t==='特質'&&closedTrait(openCell[t])?-1:openCell[t]
 const editor=pos>=0&&items[pos]?loadEditor93(
  skill?(pos<3?'上排':'下排')+'第 '+(pos<3?pos+1:pos-2)+' 格 · '+lanes[pos].join('／'):t==='特質'?traitLabel(pos):t+'　·　第 '+(pos+1)+' 格',
  'cell:'+t+':'+pos,skill&&equipped(items[pos])?levelPicker(items[pos].name,items[pos]):'',
  t==='特質'&&lockedTrait(pos)?'':skill||tab===0?tiles93(t,pos):'',skill?skillEditor(d.hero.skills[pos],pos):(gem?innerEditor(pos):traitEditor(pos))
 ):''
 const row=(start,len)=>'<div class="loadRow">'+array(len,k=>cell(start+k)).join('')+'</div>'
 const extra=!skill&&items.length>n?fold('其他'+t+'　·　'+(items.length-n)+' 格','<div class="loadRow further">'+array(items.length-n,k=>cell(n+k)).join('')+'</div>','extra'+t):''
 const rows=skill?row(0,3)+row(3,5):gem?innerRows(row):traitRows(row)
 return '<div class="cellBlock"><div class="loadBoard" data-type="'+t+'">'+rows+(pos<n?editor:'')+'</div>'+extra+(pos>=n?editor:'')+'</div>'
}
function pieceEditor(t,i,extras,changes){
 const q='hero.load.'+t+'.'+i,x=path(q)
 const title=x.name.trim()?'<div class="pickLine"><strong>'+esc(x.name)+'</strong>'+btn(x.off?'重新套用':'卸下','toggle:'+q)+'</div>':''
 const intro=title?'<div class="skillBrief" role="region" aria-label="'+t+'介紹">'+title+training.slot(t,x.name,i)+'</div>':'<div class="emptyIntro">尚未裝備<small>選擇'+t+'後即可查看效果。</small>'+training.slot(t,x.name,i)+'</div>'
 return intro+extras+'<div class="compactMove"><div class="row">'+training.shortcut(t,i,x.name)+((t==='內功'||t==='特質')&&training.named(t,x.name)?sojPics.header(t,training.named(t,x.name).n):'')+'</div>'+fold('手動輸入'+t,field(q+'.name',t+'名稱',t+'庫','placeholder="自訂名稱"'),'name93'+t+i)+dl(t+'庫',listOf(t))+(x.gem?'<p>'+x.gem.lv+' 級 · '+(active(x.gem)-1)+' 格可用</p>'+btn('解除副詞條','detach:'+q):'')+changes+'</div>'
}
function tileLevel63(n){
 if(skillLevel(n)==null)return ''
 const plus=craftLevel63(n)
 return '<span class="tier63'+(plus?' up63':'')+'">'+skillLevel(n)+' 級'+(plus?'（含打造 +'+plus+'）':'')+'</span>'
}
function selectHomeCell(k,j){
  const pos=Number(j)
  if(k==='特質'&&closedTrait(pos))return
  openCell[k]=openCell[k]===pos?-1:pos
  const holder=$(k==='技能'?'moves':'hero'+k)
  const more=$('extra'+k)?.open
  holder.querySelector('.cellBlock').outerHTML=cellGrid(k)
  if(more&&$('extra'+k))$('extra'+k).open=true
  if(k==='技能'||tab===0)focusSkills(pos,false,k)
}

function loadEditor93(title,close,level,choices,detail){
 return '<div class="loadEditor"><div class="row"><strong>'+esc(title)+'</strong>'+btn('完成',close)+'</div>'+
  choices+detail+(level?'<div class="levelBox62">'+level+'</div>':'')+'</div>'
}
