// 武韻盤只負責畫面、互動與存檔。節點內容來自共用檔和目前職業檔。
function talentView(p,id,blocked,g){
 const {list,slots,labels,defaults,art}=g,pos=slots.indexOf(id)
 const mine=list.findIndex(t=>t.name===p.pools[id]),on=!!p.ranks[id]
 const index=list[talentPreview]?talentPreview:mine>=0?mine:list[defaults[pos]]?defaults[pos]:0
 const t=list[index],owner=talentOwner(p,g,index)
 const cards=list.map(({name},i)=>{
  const held=talentOwner(p,g,i),state=held===id?'目前啟用':held?'已啟動 · '+labels[slots.indexOf(held)]:'可選'
  return '<button data-act="stars:peek'+i+'" class="talCard '+(held===id?'mine':'')+'" aria-pressed="'+(i===index)+'"><img alt="" style="content:'+(art[i]||starIcons[5])+'" data-art="compass"><span>'+esc(name)+'<small>'+state+'</small></span></button>'
 }).join('')
 const choice=blocked|| (owner===id?'<strong>已滿級 · 2 點</strong>':owner?'<small>其他格已啟用</small>':btn(on?'切換選擇':'啟用 · 2 點','stars:pool'+index,'activate'))
 return '<strong>'+g.title+' · '+labels[pos]+'</strong><div class="talActions">'+choice+(on?btn('洗點 · 退 2 點','stars:off'):'')+'</div><div class="talGrid">'+cards+'</div><div class="talInfo"><strong>'+esc(t.name)+' · 1 級</strong><p>'+esc(t.desc||'效果待補').replace(/\n/g,'</p><p>')+'</p><small>'+esc(t.note||'')+'</small></div>'
}
function completedStar(id,job){
 const g=groupForStar(id,job)
 if(g)return g.labels[g.slots.indexOf(id)]+g.title
 return starStats[id]?.[0]||(orbitProfile(job).center[id]?.name||'')
}
function starName(id,job){return completedStar(id,job)||id}
function talentReferences(job){
 const names=orbitProfile(job).references
 if(!names?.length)return ''
 const notes=skillPacks[job].skillNotes(ult53)
 return '<details class="choice"><summary>'+esc(job)+'武韻參考（'+names.length+'）</summary><p>節點位置待確認。選取只會填入名稱，未套用加成。</p>'+
  names.map((name,i)=>'<div>'+btn(name,'stars:ref'+i)+'<p>'+esc(notes[name]?.[1]||'說明待補')+'</p></div>').join('')+'</details>'
}
// 小螢幕也能直接選星位。只切換說明，不代扣點數。
function orbitPicker(p,job){
 const options=constellation.map(({id})=>{
  const name=p.pools[id]||completedStar(id,job)||'屬性節點'
  const level=p.ranks[id]?' · '+p.ranks[id]+'/'+starMax(id):''
  return '<option value="'+id+'"'+(starSelect===id?' selected':'')+'>'+id+'　'+esc(name)+level+'</option>'
 }).join('')
 return '<select id="orbitPicker" aria-label="選擇武韻星位"><option value="">選擇星位 · 屬性總覽</option>'+options+'</select>'
}
$('page').addEventListener('change',e=>{
 if(e.target.id!=='orbitPicker')return
 const id=e.target.value
 if(!id)starAction('stars','sum')
 else if(id!==starSelect&&constellation.some(n=>n.id===id))starAction('star',id)
})
function orbitDetail(p,job){
 const id=starSelect,on=p.ids.includes(id),core=orbitProfile(job).center[id]
 const action=(label,k)=>btn(label,'stars:'+k,'activate')
 const title='<strong>'+(completedStar(id,job)||id+'　'+(outerPools[id]?'技能天賦池':id[0]==='中'?'中央天賦':'屬性節點'))+'</strong>'
 const reset=on?btn('洗點','stars:off'):''
 const parent=starParent[id],max=starMax(id),rank=p.ranks[id]||0,effect=effectRank(p,id)
 const reason=opposed(p.ids,id)?'上下路互斥，請先洗掉另一條路線。':parent&&!p.ranks[parent]?'需先啟用前置節點 '+starName(parent,job):''
 const shortcut=!reason||opposed(p.ids,id)?'':!p.lv?action('啟用中央','start'):btn('前往前置星位','star:'+parent,'activate')
 const blocked=reason?'<div class="lockReason">'+reason+shortcut+'</div>':''
 const g=groupForStar(id,job)
 if(g)return talentView(p,id,blocked,g)
 if(outerPools[id]){
  const skill=p.pools[id]||'',choices=p.choices[id]||[]
  return title+'<p>'+esc(job)+' · 最高 1 級 · 消耗 2 點</p>'+(on?'<p>已啟用　<span class="orbitSkill">'+esc(skill||'尚未指定技能')+'</span></p>':'')+(reason?blocked:
  '<p>天賦池待補。可先記錄名稱，不計入試算。</p><input id="poolName" maxlength="32" aria-label="技能名稱" placeholder="輸入技能名稱" value="'+esc(skill)+'">'+action(on?'儲存並切換':'啟用','pool')+reset+talentReferences(job)+(choices.length?'<p>本節點可選技能</p>'+choices.map((x,i)=>btn((x===skill?'✓ ':'')+x,'stars:pool'+i,x===skill?'activate':'')).join(''):''))
 }
 if(max===3){
  const stat=starStats[id]?.[1],boost=p.lv===2
  return title+'<p>投入 '+rank+' / 3 點　效果 '+effect+' 級'+(boost?'　✦ 已覺醒':'')+'</p>'+
   (reason?blocked:(rank<3?action('升 1 級','mark'):'<p>已滿級</p>')+(rank<2?btn('升至 3 級（+'+(3-rank)+' 點）','stars:max'):'')+(rank>1?btn('退 1 點','stars:down'):'')+reset)+
   (stat?Object.entries(stat).map(([key,v])=>'<div class="nodeStat"><span>'+key+'<small>每級 +'+fmt(v)+'</small></span><strong>+'+fmt(v*effect)+'</strong></div>').join(''):'<p>屬性待補，先記錄投入點數。</p>')+
   (boost?'<p>覺醒額外提供 1 級效果，至少須投入 1 點。</p>':'')
 }
 if(reason&&!core.options)return title+blocked
 if(core.options){
  const controls=Object.entries(core.options).map(([k,t])=>{
   const active=k===p.talent
   return '<section class="choice '+(active?'chosen':'')+'"><strong>'+esc(t.name)+' · '+(k==='raid'?'副本':'競技')+'</strong><div>'+(reason?'':active?'✦ 已啟用　'+reset:action(on?'切換選擇':'啟用',k))+'</div><p>'+esc(t.pending?'效果待補，僅記錄選擇。':t.desc)+'</p></section>'
  }).join('')
  return title+'<p>二選一 · 上限 1 級</p>'+(reason?blocked:'')+controls+(p.talent==='pending'?reset:'')
 }
 const info=core.pending?'職業效果待補，僅記錄點數。':core.desc
 const awake=id==='中01'?'<p>升至 2 級後，已投入的小節點效果額外提升 1 級，最高 4 級。</p>':''
 return title+'<p>'+rank+' / '+max+' 級'+(rank===max?' · 已滿級':core.minRank>rank?' · '+core.minRank+' 級生效':'')+'</p>'+
  (rank<max?action(on?'升至 2 級':'啟用','mark'):'')+(rank>1?btn('降至 1 級','stars:down'):'')+reset+awake+'<p>'+esc(info)+'</p>'+(core.note?'<small>'+esc(core.note)+'</small>':'')
}
function starMap(){
 const mode=d.starMode,job=d.hero.job,p=orbitData(),plan=p.ids,lit=n=>plan.includes(n.id)
 const used=usedOrbit(p),profile=orbitProfile(job)
 const lines=constellation.map(n=>{
  const a=starParent[n.id]
  if(!a||!lit(n)||n.id[0]==='中')return ''
  const src=constellation.find(v=>v.id===a)
  const x=src.x,y=a==='中01'?323:src.y,u=n.x,v=n.y,k=n.id[0]
  const bend=a==='中01'?0:Math.abs('上下'.includes(k)?u-x:v-y)*.08
  return '<path d="M'+x+' '+y+' Q'+((x+u)/2+(k==='左'?-1:1)*bend)+' '+((y+v)/2+(k==='上'?-1:1)*bend)+' '+u+' '+v+'" stroke="#83baff" stroke-width="4"/>'
 }).join('')
 const nodes=constellation.map(n=>{
  const on=lit(n),lock=opposed(plan,n.id)
  const center=profile.center[n.id],choice=center?.options?.[p.talent]||center
  const portrait=choice?.art||center?.options?.raid?.art
  const pending=choice?.pending||center?.options&&!center.options[p.talent]&&Object.values(center.options).every(t=>t.pending)||outerPools[n.id]&&!groupForStar(n.id,job)
  const icon=pending?5:choice?.icon??({上01:31,上02:32,上05:33,上06:34,上07:34})[n.id]??n.icon
  const pool=groupForStar(n.id,job),art=pool?pool.list.findIndex(t=>t.name===p.pools[n.id]):-1
  const done=art>=0?pool.list[art].name:profile.center[n.id]?.options?.[p.talent]?.name||completedStar(n.id,job)
  const label=(done||n.id+' · '+(outerPools[n.id]?p.pools[n.id]||'技能天賦池':n.id.startsWith('中')?'中央天賦':'屬性待補'))+(lock?' · 另一條路線已啟用':'')
  return '<button class="star '+(on?'mark':'dim')+'" style="left:'+((n.x-139)/12.56)+'%;top:'+n.y/7.07+'%;width:'+n.w/12.56+'%;height:'+n.h/7.07+'%" data-act="star:'+n.id+'" aria-label="武韻節點 '+esc(done||n.id)+'" title="'+esc(label)+'" aria-pressed="'+(starSelect===n.id)+'">'+(portrait?'<i style="background-image:'+portrait+';box-shadow:inset 0 0 0 2px #ffe395"></i>':art>=0&&pool.art[art]?'<i class="northIcon" style="background-image:'+pool.art[art]+'"></i>':on?'<i class="sprite'+icon+'" style="background-image:'+starIcons[icon]+'"></i>':'')+(starNumbers&&!done?'<span>'+n.id+'</span>':on&&starMax(n.id)>1?'<b>'+p.ranks[n.id]+'/'+starMax(n.id)+'</b>':'')+'</button>'
 }).join('')
 const effects=selectedTalents(p,job).map(t=>t.summary||t.name)
 const branch=plan.find(x=>/^[上下]/.test(x))?.[0]
 effects.push(...Object.entries(orbitStats(p)).map(([name,num])=>name+' +'+fmt(num)))
 const detail=starSelect?orbitDetail(p,job):!p.lv?
  '<strong>'+esc(starName('中01',job))+'</strong><div>'+btn('啟用中央','stars:start','activate')+'</div><p>先啟用中央，再點選相連的星位配點。上下兩路擇一。</p>':'<strong>屬性總覽</strong><p>已使用 '+used+' 點</p><p>'+ (effects.join('、')||'尚無常駐加成')+'</p>'
 const zone=(k,label,l,t,w,h,txt='')=>'<button class="zone '+k+'" data-act="stars:'+k+'" aria-label="'+label+'" title="'+esc(label)+'" style="left:'+l+'%;top:'+t+'%;width:'+w+'%;height:'+h+'%">'+txt+'</button>'
 return '<div data-art="compass" class="orbit '+(starFit?'fit':'')+'"><div class="skyView" id="skyView"><div class="sky" style="background:'+starIcons[38]+' center/100% 100%"><svg viewBox="139 0 1256 707" fill="none">'+lines+'</svg>'+nodes+
 zone('sum','屬性總覽',3,68,14,7)+zone('mode','切換競技與副本',8,88,13,5.4,mode)+zone('reset','一鍵洗點',91,69,9,12)+'<div class="points" title="已使用武韻點數" aria-hidden="true">'+used+' 點</div></div></div>'+
 '<aside class="starSheet orbitNote'+(starSelect||starPanel?'':' resting')+'" aria-live="polite"><div class="orbitPickRow">'+orbitPicker(p,job)+(starSelect||starPanel?btn('關閉','stars:close','sheetClose'):'')+'</div><div>'+goldSkills(detail)+'</div></aside>'+
 '<div class="orbitBar"><div><strong>'+job+' · '+mode+'</strong>　<small>'+(branch?branch+'路已選':'上下路擇一')+(p.lv===2?' · 已覺醒':'')+'</small></div>'+(branch?btn('洗掉'+branch+'路','stars:clearBranch'):'')+btn(starNumbers?'隱藏編號':'顯示編號','stars:ids')+btn(starFit?'放大羅盤':'完整羅盤','stars:fit','zoomKey')+'</div><div class="orbitNote"><small>'+(p.lv===2?'已點小節點效果 +1 級':'中央主節點升至 2 級可覺醒')+'。'+goldSkills(effects.join('、')||'尚無常駐加成')+'。</small></div></div>'
}
function starAction(act,k){
 const key=d.hero.job+d.starMode,p=orbitData(),id=starSelect
 const changing=act==='stars'&&!['ids','fit','sum','close'].includes(k)&&!k.startsWith('peek')
 const grid=changing&&$('moves')?.querySelector('.cellBlock')
 const branchBefore=grid&&branchState()
 if(act==='star'||['mode','reset','clearBranch','close','sum','off'].includes(k))talentPreview=-1
 const g=groupForStar(id,d.hero.job)
 if(act==='stars'&&/^ref[0-9]+$/.test(k)&&$('poolName')){
  const name=orbitProfile().references?.[Number(k.slice(3))]
  if(name){$('poolName').value=name;$('poolName').focus()}
  return
 }
 if(act==='stars'&&g&&/^peek[0-9]+$/.test(k)&&g.list[Number(k.slice(4))])talentPreview=Number(k.slice(4))
 else if(act==='star'){starPanel='';starSelect=starSelect===k?'':k}
 else if(k==='start'){
  if(p.lv)return
  p.ranks.中01=1
  if(!id)starSelect='中01'
  starPanel=''
 }
 else if(k==='ids')starNumbers=!starNumbers
 else if(k==='fit')starFit=!starFit
 else if(id&&(['mark','max','off','war','raid','down'].includes(k)||/^pool[0-9]*$/.test(k))){
  if(opposed(p.ids,id)||starParent[id]&&!p.ranks[starParent[id]])return
  const r=p.ranks[id]||0
  if(k==='off'){
   delete p.ranks[id]
   const next=normalizeOrbit(p),lost=p.ids.filter(v=>v!==id&&!next.ranks[v])
   if(lost.length&&!confirm('洗掉'+starName(id,d.hero.job)+'也會移除失去連線的 '+lost.map(v=>starName(v,d.hero.job)).join('、')+'。共退回 '+(usedOrbit(orbitData())-usedOrbit(next))+' 點，確定洗點？'))return
  }else if(k==='down'&&r>1)p.ranks[id]=r-1
  else if(g){
   if(!/^pool[0-9]+$/.test(k))return
   const i=Number(k.slice(4))
   if(!g.list[i]||talentOwner(p,g,i))return
   p.pools[id]=g.list[i].name
   p.ranks[id]=1
   talentPreview=i
  }
  else if(outerPools[id]){
   if(!k.startsWith('pool'))return
   const choices=p.choices[id]||[]
   const name=k==='pool'?$('poolName').value.trim().slice(0,32):choices[Number(k.slice(4))]
   if(!name){$('poolName').placeholder='請先輸入技能名稱';$('poolName').focus();return}
   p.choices[id]=[...new Set([...choices,name])]
   p.pools[id]=name
   p.ranks[id]=1
  }else if(id==='中02'){
   if(!Object.hasOwn(orbitProfile().center.中02.options,k))return
   p.talent=k;p.ranks[id]=1
  }else if(k==='mark'||k==='max')p.ranks[id]=Math.min(k==='mark'?r+1:3,starMax(id))
 }else{
  if(k==='reset'&&p.ids.length){if(!confirm('洗掉'+key+'全部星位？'))return;p.ranks={}}
  if(k==='clearBranch')for(const x of p.ids)if(/^[上下]/.test(x))delete p.ranks[x]
  if(k==='mode')d.starMode=d.starMode==='競技'?'副本':'競技'
  starPanel=k==='sum'?k:''
  starSelect=''
 }
 if(changing){
  d.starPlans[key]=packOrbit(p)
  save()
  // 切換競技或副本後，讀取目前這套配點，與重開頁面共用同一個計數方式。
  const counter=$('orbitUsage')
  if(counter)counter.textContent=orbitUsage()
 }
 const holder=$('wuyun')
 if(holder?.open){
  const board=holder.querySelector('.orbit'),view=$('skyView')
  const top=view.getBoundingClientRect().top
  const template=document.createElement('template')
  template.innerHTML=starMap()
  const next=template.content.firstElementChild
  board.className=next.className
  const nodes=board.querySelectorAll('.star')
  next.querySelectorAll('.star').forEach((fresh,i)=>{
   const old=nodes[i]
   old.className=fresh.className
   old.title=fresh.title
   old.setAttribute('aria-label',fresh.getAttribute('aria-label'))
   old.setAttribute('aria-pressed',fresh.getAttribute('aria-pressed'))
   if(old.innerHTML!==fresh.innerHTML)old.replaceChildren(...fresh.childNodes)
  })
  for(const sel of ['.sky svg','.points','.zone.mode','.starSheet','.orbitBar + .orbitNote','.orbitBar']){
   const old=board.querySelector(sel),fresh=next.querySelector(sel)
   if(old.outerHTML!==fresh.outerHTML){
    old.replaceWith(fresh)
   }
  }
  if(k==='fit'){
   view.scrollLeft=(view.scrollWidth-view.clientWidth)/2
   view.scrollTop=(view.scrollHeight-view.clientHeight)/2
  }
  // 小螢幕點到盤面頂端的星位時，讓盤面下方的配點控制也進入視窗。
  if(act==='star'&&starSelect){
   const sheet=board.querySelector('.starSheet')
   const rect=sheet.getBoundingClientRect()
   if(rect.top>=view.getBoundingClientRect().bottom-1&&rect.top+Math.min(210,rect.height)>window.innerHeight)
    sheet.scrollIntoView({block:'nearest'})
  }
  if(changing){
   if(grid&&branchBefore!==branchState())grid.outerHTML=cellGrid('技能')
   const trait=$('hero特質')?.querySelector('[data-trait-talent]')
   if(trait)trait.innerHTML=skillStatus(trait.dataset.traitTalent)
   refresh()
  }
  const shift=view.getBoundingClientRect().top-top
  if(changing&&Math.abs(shift)>.5)window.scrollBy({top:shift,behavior:'instant'})
 }else render()
}
