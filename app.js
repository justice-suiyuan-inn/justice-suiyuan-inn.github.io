function refresh(){
 document.querySelectorAll('[data-var38="影攝魂·遁"]').forEach(el=>{
  const locked=!soulTalent(2)
  el.classList.toggle('lock46',locked)
  if(locked)el.setAttribute('aria-description','武韻未解鎖，僅供預覽')
  else el.removeAttribute('aria-description')
 })
 document.querySelectorAll('[data-wy40]').forEach(el=>{
  const html=skillStatus(el.closest('.s38').dataset.name38,el.dataset.wy40)
  if(el.innerHTML!==html)el.innerHTML=html
 })

 let a=total()
 if(tab===0)paintPanel(a)
 else if(tab<4)$('result').innerHTML=!valid(a)?'<section>請回首頁確認最小攻擊不高於最大攻擊、氣血大於零、會心傷害至少 100%。</section>':renderResult()
}
function ensureDuel(){
 if(studyOwners.has(d.duel.name)&&borrowed(d.duel.name)!==(d.duel.studyMode==='潛學'))d.duel=dbMove(d.duel.name,0,true)
 if(!classAllowed(d.duel.name,d.hero.job)){
  const group=d.group==='攜帶技能'?d.hero.job:d.group
  d.duel=dbMove(split(book[group]||book[d.hero.job]).find(n=>classAllowed(n,d.hero.job)),0,true)
 }
 if(d.group!=='攜帶技能')d.duel=liveBranch(d.duel)
 if(d.group==='攜帶技能'&&!d.hero.skills[d.choice]?.name.trim()){
  d.choice=Math.max(0,d.hero.skills.findIndex(equipped))
  if(!d.hero.skills.some(equipped)){d.group=d.hero.job;d.duel=move(split(book[d.hero.job])[0])}
 }
 let n=selected().name
 if(d.duel.name!==n){let s=selected();d.duel={...move(n),...(borrowed(n)?studyDefaults(n):nativeGate(n)?gateDefaults():{}),...(dreamForm(n)?dreamParams(dreamForm(n),true):{}),...(dreamForm(n)?.monster?dreamParams(dreamForm(n),true):s.mode==='手填倍率'?{rate:s.rate,flat:s.flat,elem:s.elem,hits:s.hits}:{}),...(d.manual[manualKey(n)]||{}),name:n}}
}
function render(preserve=true){
 const lists=preserve?[...document.querySelectorAll('.choices93')].map(el=>({
  type:el.dataset.type93,pos:el.dataset.pos93,q:el.querySelector('input').value,
  group:el.querySelector('select').value,top:el.querySelector('.cards93').scrollTop
 })):[]
 let opened=preserve?[...document.querySelectorAll('details[open]')].map(x=>x.id):[]
 ensureDuel()
 if(tab===5||tab===6){renderPage();return}
 $('page').innerHTML=renderPage()+types.slice(0,3).concat('技能').map(t=>dl(t+'庫',t==='技能'?[...split(book[d.hero.job]),...listOf(t)]:listOf(t))).join('')
 if(tab===0){const v=$('skyView');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;v.scrollTop=(v.scrollHeight-v.clientHeight)/2}
 opened.forEach(id=>{if($(id))$(id).open=true})
 for(const listState of lists){
  const nextList=document.querySelector('.choices93[data-type93="'+listState.type+'"]')
  if(!nextList||listState.pos!==nextList.dataset.pos93)continue
  const search=nextList.querySelector('input'),group=nextList.querySelector('select')
  search.value=listState.q
  group.value=listState.group
  if(group.selectedIndex<0)group.selectedIndex=0
  filter93(search)
  nextList.querySelector('.cards93').scrollTop=listState.top
 }
 refresh()
}

function chooseTab(i){if(i!==tab)return visit(i);render(false);scrollTo(0,0)}
function resetChoice(){d.choice=Math.max(0,d.hero.skills.findIndex(equipped));d.group=d.hero.skills.some(equipped)?'攜帶技能':d.hero.job;if(!d.hero.skills.some(equipped))d.duel=move(split(book[d.hero.job])[0]);ensureDuel()}
function update(e){
 let el=e.target,p=el.dataset.path
 if(el.id==='allLevel63'){
  if(e.type!=='change')return
  const val=el.value===''?null:Math.min(1e9,Math.max(1,Math.trunc(el.valueAsNumber)))
  if(val)d.hero.skillLevels['lv:all:base']=val
  else delete d.hero.skillLevels['lv:all:base']
  render();save();return
 }
 if(el.dataset.count42){
  if(!el.isConnected)return
  if(e.type==='change'&&el.valueAsNumber===d.counts42[el.dataset.count42])return
  const k=el.dataset.count42,v=el.valueAsNumber
  if(!elements.includes(k))return
  d.counts42[k]=Number.isSafeInteger(v)&&v>=1?v:1
  if(e.type==='change')el.value=d.counts42[k]
  const state=riverState42()
  $('river42').textContent=state.text;$('river42').dataset.lit=!!state.k
  refresh();save();return
 }
 if(el.dataset.inner35){
  if(e.type!=='change'||!innerKeys.includes(el.value))return
  const q=el.dataset.inner35
  if(q.includes('.gem.')){const x=path(q.split('.gem.')[0]);x.gem??=gem(x.name)}
  put(q,mod(el.value));render();save();return
 }
 if(el.closest('.choices93'))return filter93(el)
 if(el.closest('#trainingPage,#pcPage'))return
 const levelBox=el.closest?.('[data-level-name]')
 if(levelBox){if(e.type==='change')changeLevel(levelBox,el.valueAsNumber);return}
 if(el.id==='veilSeconds'){veilSeconds=Math.max(1,Math.min(15,Math.trunc(+el.value)||1));$('result').innerHTML=veilReport();$('veilSeconds').focus({preventScroll:true});return}
 const id=p?.split('.')[2]
 if(p?.startsWith('hero.workshop.')&&craftIds.includes(id)){
  const c=d.hero.workshop[id]
  if(p.includes('.rolls.')){
   const n=Math.min(1e9,Math.max(0,Math.trunc(+el.value||0)))
   if(c.legacyPair)delete c.legacyPair[p.split('.').pop()]
   put(p,n)
   if(e.type==='change')el.value=n||''
  }else{
   put(p,el.value)
   d.hero.workshop[id]=readCraft(c,id,d.hero.job)
  }
  refreshCraft(id,el)
  save();return
 }
 if(el.dataset.oldJade){
  const [i,j]=el.dataset.oldJade.split('-').map(Number)
  d.hero.workshop.stones[i][j].useOld=el.checked
  return refreshJades(i)
 }
 if(p?.startsWith('hero.workshop.stones.')){
  const i=+p.split('.')[3]
  if(p.endsWith('.name')&&el.value&&specialHole(i,+p.split('.')[4])!==(el.value===windJade)){el.value=path(p);return}
  put(p,p.endsWith('.name')?jadeName(el.value):jadeLevel(+el.value))
  if(e.type==='change')el.value=path(p)
  return refreshJades(i)
 }
 if(el.dataset.stage!==undefined){
  const i=+el.dataset.stage,levels=d.hero.workshop.stages[i].slice()
  levels[+el.dataset.rank]=+el.value
  if(+el.dataset.rank>=2&&+el.value&&!levels[0]&&!levels[1])levels[0]=levels[1]=100
  return editStages(i,levels)
 }
 if(el.dataset.preset!==undefined){
  const i=+el.dataset.preset,v=el.value
  el.value=''
  if(v!=='')editStages(i,observedStages[i][+v].levels)
  return
 }
 if(el.dataset.slot!==undefined){
  applySlot93(+el.dataset.slot,el.value)
  return
 }
 if(el.id==='chosen'){d.choice=+el.value;render();save();return}
 if(!p||p.startsWith("hero.stats."))return
 let value=el.value
 if(p.startsWith('hero.load.內功.')&&p.endsWith('.name')&&e.type==='change'){let x=path(p.slice(0,-5));if(x.gem&&x.gem.name!==value){delete x.gem;put(p,value);render();save();return}}
 if(typeof path(p)==='number'){
 let n=Number(value)||0,min=p.endsWith('.hits')||p.startsWith('calc.')&&p.endsWith('常數')?1:p.includes('.mods.')?-1e7:p.endsWith('.hpBonus')?-100:0
 n=Math.max(min,Math.min(n,p.endsWith('覆蓋率')||p.endsWith('.hpLimit')?100:p.endsWith('.first')?duration:1e9))
 if(p.endsWith('.interval')&&n>0)n=Math.max(.001,n)
 if(/\.(hits|count)$/.test(p)||p.startsWith('hero.points.'))n=Math.trunc(n)
 if(e.type==='change'&&el.tagName==='INPUT')el.value=n
 value=n
 }
 put(p,value)
 if(/^hero[.]load[.](內功|特質)[.]\d+[.]name$/.test(p))training.updateSlot(id,+p.split('.')[3],value)
 if(p.startsWith('hero.workshop.')){refresh();save();return}
 if(p==='hero.job'){specialIndex=-1;talentPreview=-1;arrangeSkills(d);openCell.技能=-1;starSelect=starPanel='';d.hero.stats={...baseFor(value)}}
 if(p==='group'){
 d.choice=0
 if(value!=='攜帶技能'){let n=split(book[value])[0];d.duel={...dbMove(n,0,true),...d.manual[manualKey(n)]}}
 }
 if(p==='duel.name')d.duel={...dbMove(value,0,true),...d.manual[manualKey(value)]}
 if(p.startsWith('duel.')&&p!=='duel.name')d.manual[manualKey(d.duel.name)]={...d.duel}
 if(p.startsWith('hero.skills.')&&d.group==='攜帶技能'&&selected().mode==='手填倍率'&&!d.manual['m:'+selected().name]){let m=selected();Object.assign(d.duel,{rate:m.rate,elem:m.elem,flat:m.flat,hits:m.hits,name:m.name},dreamForm(m.name)?.monster?dreamParams(dreamForm(m.name),true):{})}
 if(p.startsWith('hero.load.')&&p.endsWith('.name')&&e.type==='change'){path(p.slice(0,-5)).off=false;render()}
 else if(el.tagName==='SELECT'||p==='hero.job')render();else refresh()
 save()
}
$('page').oninput=e=>{if(e.target.tagName==='INPUT')update(e)}
$('page').addEventListener('keydown',ev=>{if(ev.target.id==='allLevel63'&&ev.key==='Enter'){ev.preventDefault();ev.target.blur()}})
$('page').onchange=update
document.onclick=e=>{
 const cb=e.target.closest('[data-cb]')
 if(cb)return combat.action(cb)
 if(e.target.closest('#combatDialog'))return
 const pick93=e.target.closest('[data-put93]')
 if(pick93)return put93(pick93)
 if(training.action(e))return
 const clearCraft=e.target.closest('[data-clear-rolls]')?.dataset?.clearRolls
 if(craftIds.includes(clearCraft)){
  Object.assign(d.hero.workshop[clearCraft],{rolls:readCraft(null,clearCraft).rolls,legacyPair:{}})
  const button=e.target.closest('[data-clear-rolls]')
  button.closest('.weaponLayout').querySelectorAll('input[data-path]').forEach(input=>input.value='')
  refreshCraft(clearCraft,button);save();return
 }
 const stageAction=e.target.closest('[data-clear-stage],[data-old-stage]')
 if(stageAction){
  const {clearStage,oldStage}=stageAction.dataset
  return editStages(Number(clearStage??oldStage),Array(6).fill(0),oldStage!==undefined)
 }
 const ub=e.target.closest('[data-ult53]')
 if(ub){
  const p=ub.dataset.move51,m=path(p),params=ultParams(m.name,+ub.dataset.ult53)
  Object.assign(m,params)
  if(p==='duel')d.manual[manualKey(m.name)]={...m}
  else if(d.group==='攜帶技能'&&selected()===m&&!d.manual[manualKey(m.name)])Object.assign(d.duel,params)
  render();save();return
 }
 const studyButton=e.target.closest('[data-study51]')
 if(studyButton){
  const p=studyButton.dataset.move51,m=path(p),row=studyRates(m.name)[+studyButton.dataset.study51]
  if(!(borrowed(m.name)||nativeGate(m.name))||!row)return
  Object.assign(m,nativeGate(m.name)?gateDefaults():studyDefaults(m.name),{rate:row[2],elem:row[2]})
  if(p==='duel')d.manual[manualKey(m.name)]={...m}
  else if(d.group==='攜帶技能'&&selected()===m&&!d.manual[manualKey(m.name)])Object.assign(d.duel,{rate:m.rate,elem:m.elem,flat:0,hits:1})
  render();save();return
 }
 const applyDB=e.target.closest('[data-dbapply]')
 if(applyDB){window.showSuiyuanAtlas.applyRow(applyDB);return}
 const guide=e.target.closest('[data-guide-name]')
 if(guide){visit(5,{skill:guide.dataset.guideName});return}
 if(e.target.closest('[data-act="chooseDB"]')){visit(5);return}
 const shift=e.target.closest('[data-shift]')
 if(shift){
  const box=shift.closest('[data-level-name]')
  changeLevel(box,base63(box.dataset.levelName)+Number(shift.dataset.shift))
  return
 }
 let command=e.target.closest('[data-act]')?.dataset.act;if(!command)return
 let [act,k,j]=command.split(':'),i=Number(k)
 if(act==='special'){
  specialIndex=specialIndex===i?-1:i
  $('specialBody').innerHTML=specialBody()
  return
 }
 if(act==='soul'){
  const m=d.hero.skills[i],name=soulNames[Number(j)]
  if(!m||!name||!isSoul(m.name)||m.name===name||!allowSoul(name,i))return
  swapSkill(i,{...m,...move(name,m.count),...dreamParams(dreamForm(name))})
  return
 }
 if(act==='ruin'){
  const m=d.hero.skills[i],name=ruinNames[Number(j)]
  if(!m||!name||!isRuin(m.name)||m.name===name||!allowRuin(name,i))return
  const v=dreamForm(name)
  swapSkill(i,{...m,...move(name,m.count),...dreamParams(v),interval:m.interval?v.cd:0})
  return
 }
 if(act==='branch'){
  const m=d.hero.skills[i],v=dreamForms[j==='1'?9:6]
  if(!m||!m.name.startsWith('荊軻')||j==='1'&&!shadowReady())return
  swapSkill(i,{...m,...move(v.name,m.count),...dreamParams(v),interval:m.interval?v.cd:0})
  return
 }
 if(act==='zhouPick'||act==='zhouSet')return zhouChange(act,k)
 if(act==='cell'){
  const pos=Number(j)
  openCell[k]=openCell[k]===pos?-1:pos
  const holder=$(k==='技能'?'moves':'hero'+k)
  const more=$('extra'+k)?.open
  holder.querySelector('.cellBlock').outerHTML=cellGrid(k)
  if(more&&$('extra'+k))$('extra'+k).open=true
  if(k==='技能'||tab===0)focusSkills(pos,false,k)
  return
 }
 if(['dream','dreamCD','dreamAdd'].includes(act))return useDream(act,i,j)
 if(act==='equipSoul'){
  if(equipSoul(d.hero.workshop,i)){render();save()}
  return
 }
 if(act==='jadeSave'){
  const work=d.hero.workshop
  const [r]=jadeRecords([{name:$('jadeNew').value,kind:$('jadeKind').value,level:+$('jadeLevel').value,key:$('jadeKey').value,val:+$('jadeValue').value}])
  if(!r){$('jadeError').textContent='請填玉石名稱與大於 0 的數值。';return}
  const j=work.records.findIndex(a=>a.name===r.name&&a.level===r.level&&a.kind===r.kind)
  if(j>=0)work.records[j]=r
  else if(work.records.length<200)work.records.push(r)
  else{$('jadeError').textContent='自訂資料已滿。';return}
  render();save()
  $('jadeNew').value=r.name;$('jadeKind').value=r.kind;$('jadeLevel').value=r.level;$('jadeKey').value=r.key
  $('jadeError').textContent='已儲存並套用至相符的孔位。'
  return
 }
 if(act==='jadeDrop')d.hero.workshop.records.splice(i,1)
 if(act==='star'||act==='stars')return starAction(act,k)
 if(act==='view'){
  mode=k
  render()
  $('attrBar').querySelector('button[aria-pressed=true]').focus({preventScroll:true})
  return
 }
 if(act==='suMode'&&d.hero.job==='素問'&&['天問','素心'].includes(k)){
  d.hero.suMode=k;d.hero.stats={...baseFor('素問')}
 }
 if(act==='stance'&&d.hero.job==='鐵衣'&&['御','破'].includes(k)){
  d.hero.stance=k;d.hero.stats={...baseFor('鐵衣',k)}
 }
 if(act==='slot'||act==='pick')return pickSlot(act==='slot'?'hero':k,act==='slot'?i:+j,e.target.closest('[data-act]'))
 if(act==='gotoMoves'){
  if(tab!==0)return visit(0,{moves:1})
  $('moves').open=true;$('moves').scrollIntoView({block:'start'});return
 }
 if(act==='spring')Object.assign(d.buff,{名稱:'清泉·悟（53 級）',增傷:1.2})
 if(act==='noBuff')d.buff.增傷=0
 if(act==='resetRaid'){d.raid={...dummy};d.target=dummy.名稱}
 if(act==='clone'){d.custom={...d.raid,名稱:'自訂木樁'};d.target='自訂木樁'}
 if(act==='plus')path(k).push(mod())
 if(act==='drop')path(k).splice(+j,1)
 if(act==='item')path(k).push(item())
 if(act==='toggle'){let v=path(k);v.off=!v.off}
 if(act==='detach')delete path(k).gem
 if(act==='rm'){
  if(!lanes[i])return
  d.hero.skills[i]=blankMove()
  resetChoice()
  render();save();focusSkills(i);return
 }
 if(act==='procRemove')d.hero.procs.splice(i,1)
 if(act==='customMove'){
  const name=commonName($('customName').value.trim()),k=$('customClass').value
  const m={...blankMove(),...dbMove(name,1),customType:k,customJob:['本家','潛學'].includes(k)?d.hero.job:''}
  if(!name||name.startsWith('@')||isSoul(name)||oldSoul(name)||isRuin(name)||isBlade(name)&&(hasOtherBlade(i)||name==='荊軻·影絕'&&!shadowReady())||category(m,d.hero.job)!==k||!permits(d.hero.skills,i,k,d.hero.job)){
   $('skillError').textContent='請填寫名稱並確認技能類別與欄位相符。';return
  }
  const j=d.hero.reserve.findIndex(s=>s.name===name&&!category(s,d.hero.job))
  if(j>=0)Object.assign(m,d.hero.reserve.splice(j,1)[0],{customType:k,customJob:m.customJob,off:false})
  swapSkill(i,m);return
 }
 if(act==='template'||act==='class'){
 if(!confirm('取代目前攜帶技能與次數？'))return
 openCell.技能=-1;d.hero.procs=[];d.hero.skills=act==='template'?template():split(book[d.hero.job]).slice(0,5).map(n=>({...timing,mods:[],...dbMove(n,1)}));arrangeSkills(d);resetChoice()
 }
 if(act==='equip'){
 if(d.replace==='額外加入')return alert('請先在上方指定要替換的首頁內功格。')
 let n=Number(d.replace.split(' ')[1])-1,g=structuredClone(d.gems[i])
 if(!confirm('將「'+g.name+'」套用至首頁內功第 '+(n+1)+' 格？會取代原有設定。'))return
 d.hero.load.內功[n]={name:g.name,mods:g.mods,gem:g}
 }
 render();save()
 if(act==='equip')$('toast').textContent='已套用到首頁 '+d.replace
 
}
$('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='隨緣客棧-角色配置.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
$('restore').onclick=()=>$('file').click()
function safe(x,model){
 if(typeof x!==typeof model||x===null)throw Error()
 if(model['碎夢競技']==='')return readStarPlans(x)
 if(model.stones&&model.stages&&model.records)return workshopData(x)
 if(typeof model==='number'&&(!Number.isFinite(x)||Math.abs(x)>1e9))throw Error()
 if(typeof model==='string'&&x.length>150)throw Error()
 if(Array.isArray(model)){if(!Array.isArray(x)||x.length>200)throw Error();return x.map(v=>safe(v,model[0]??mod()))}
 if(typeof model!=='object')return x
 let out={}
 for(let k of Object.keys(model)){
  if(model.skills&&k==='skillLevels')out[k]=readSkillLevels(x[k])
  else if(model.skills&&['reserve','procs'].includes(k)){
   if(!Array.isArray(x[k])||x[k].length>200)throw Error()
   out[k]=x[k].map(m=>safe(m,blankMove()))
   if(k==='procs'&&out[k].some(m=>!procNames.includes(m.name)&&!specialProc(m)))throw Error()
  }else out[k]=safe(x[k],model[k])
 }
 if('baseCount' in model&&['本家','百家','群俠','絕技','潛學'].includes(x.customType)){
  out.customType=x.customType;out.customJob=schools.includes(x.customJob)?x.customJob:''
 }
 if(model.mods&&typeof x.id==='string')out.id=safe(x.id,'')
 if(model.mods&&x.id==='wuya-141'){out.collected=countOf(x.collected,5);out.frost=countOf(x.frost)}
 if(model.mods&&x.id==='qingrui-139')out.think=x.think===true
 if(model.mods&&x.double===true)out.double=true
 if(model.mods&&typeof x.season==='boolean')out.season=x.season
 if(model.mods&&Number.isInteger(x.scenario))out.scenario=x.scenario
 if(model.mods&&x.cachedRolls)out.cachedRolls=safe(x.cachedRolls,[mod()])
 if(model.mods&&x.saved)out.saved={name:safe(x.saved.name,''),mods:safe(x.saved.mods,[mod()])}
 if(model.mods&&x.off===true)out.off=true
 if(model.mods&&x.gem)out.gem=safe(x.gem,gem(''))
 if('key' in model&&!(model.key==='空孔'?stoneKeys:[...aff,...innerKeys]).includes(out.key))throw Error()
 if('lines' in model&&(out.lines.length!==8||out.lines[0].key!=='氣血上限'||!Number.isInteger(out.lv)||out.lv<1||out.lv>25))throw Error()
 return out
}
$('file').onchange=async e=>{
 let f=e.target.files[0];if(!f)return
 e.target.value='';let prev=d
 try{
 if(f.size>2000000)throw Error()
 let x=JSON.parse(await f.text()),v=safe(migrate(x),fresh())
 v.combat=buffConfig.read(x.combat)
 if(v.version!==3||!schools.includes(v.hero.job)||!schools.includes(v.enemy.job)||!v.hero.skills.length||v.gems.length!==2||v.gems.some(g=>g.lines.length!==8||!Number.isInteger(g.lv)||g.lv<1||g.lv>25)||!['攜帶技能',...Object.keys(book)].includes(v.group)||!['額外加入',...array(6,i=>'第 '+(i+1)+' 格')].includes(v.replace))throw Error()
 for(let k of Object.keys(x.manual))if(k.startsWith('m:'))v.manual[k]=safe(x.manual[k],move())
 for(let w of ['hero','enemy'])if(v[w].load.內功.length!==6||v[w].load.裝備.length!==12)throw Error()
 for(const w of ['hero','enemy']){
  let items=v[w].load.裝備
  items.forEach((x,i)=>{if(!x.id)return
   const e=lookup(i,x.id)
   if(!e||cycleBusy(items,i,e))throw Error()
   x.name=e.name
   if(e.forge)x.mods=[forgeMod(e,x.mods[0])]
   else if(!randomPart(e))x.mods=[]
  })
  if(items.filter((x,i)=>part(i)==='戒指'&&equipped(x)&&randomPart(lookup(i,x.id))).length>1)throw Error()
 }
 if(!Number.isInteger(v.choice)||v.choice<0||v.choice>=v.hero.skills.length)throw Error()
 if(!confirm('以匯入檔取代目前新版設定？'))return
 d=arrangeSkills(v);openCell.技能=-1;save();chooseTab(0)
 }catch{d=prev;alert('無法讀取，請使用本頁匯出的角色配置 JSON。')}
}
d=fresh()
try{let data=JSON.parse(localStorage.getItem(key));if(data?.version===3){if(!data.hero.locked&&!localStorage.getItem(key+'-before-lock'))localStorage.setItem(key+'-before-lock',JSON.stringify(data));d=migrate(data)}}catch{}
freshSettings={...fresh().calc}
for(const m of [...d.hero.skills,...d.hero.reserve,d.duel]){
 if(!m?.name||m.fixed67||m.customType)continue
 if(!m.rate&&!m.elem&&!m.flat&&!m.ref&&!d.manual?.[manualKey(m.name)]&&!borrowed(m.name)&&!nativeGate(m.name)&&!ult53[m.name]){
  const v=dreamForm(m.name)
  const a=v?dreamParams(v,m===d.duel):window.showSuiyuanAtlas.default67(m.name)
  if(a)Object.assign(m,a)
 }
 m.fixed67=true
}

// 同站各頁共用舊版的角色資料鍵。返回快取頁時避免舊配置覆寫新配置。
function currentState(){
 try{return JSON.stringify([localStorage.getItem(key),localStorage.getItem('sy-illustrations-92')])}
 catch{return ''}
}
let savedState=currentState()
window.addEventListener('pagehide',()=>{savedState=currentState()})
window.addEventListener('pageshow',e=>{if(e.persisted&&savedState!==currentState())location.reload()})
window.addEventListener('storage',e=>{
 if(e.key===key||e.key==='sy-illustrations-92'||e.key===null){
  if(document.visibilityState==='visible')location.reload()
  else document.addEventListener('visibilitychange',()=>location.reload(),{once:true})
 }
})
function openSection(id){
 const el=$(id)
 if(!el)return
 if(el.tagName==='DETAILS')el.open=true
 el.scrollIntoView({block:'start'})
}
function openPanelHash(){
 if(tab!==0)return
 if(location.hash==='#combat'){mode='入戰屬性';render(false);openSection('attrBar')}
 if(location.hash==='#wuyun')openSection('wuyun')
}
function startPage(){
 const cell=paramsPage.get('cell'),slot=Number(paramsPage.get('slot'))
 const focus=tab===0&&Object.hasOwn(openCell,cell)&&Number.isInteger(slot)&&slot>=0&&slot<(cell==='技能'?d.hero.skills:d.hero.load[cell]).length
 if(focus)openCell[cell]=slot
 const cycle=paramsPage.get('cycle')
 if(tab===0&&elements.includes(cycle))zhouFocus=cycle
 if(tab===5){
  if(paramsPage.has('skill'))showSuiyuanAtlas.findSkill(d.hero.job,paramsPage.get('skill'))
  if(paramsPage.has('trait'))showSuiyuanAtlas.traitJump(+paramsPage.get('trait'))
 }
 render(false)
 if(focus){
  const section=$(cell==='技能'?'moves':'hero'+cell)
  section.open=true
  if(slot>=7&&$('extra'+cell))$('extra'+cell).open=true
  focusSkills(slot,true,cell)
 }
 if(tab===0&&paramsPage.has('moves'))openSection('moves')
 if(tab===0&&elements.includes(cycle)){$('hero內功').open=true;openSection('zhouPanel')}
 if(tab===3&&/^[01]$/.test(paramsPage.get('gem')))openSection('note'+paramsPage.get('gem'))
 if(tab===5&&(paramsPage.has('skill')||paramsPage.has('trait')))openSection('sdetail')
 openPanelHash()
}
window.addEventListener('hashchange',openPanelHash)
sojPics.ready().catch(()=>{$('toast').textContent='自訂圖示載入失敗，請重新整理'}).then(startPage)
