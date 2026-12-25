function talentView(p,id,reason,g){
 const {list,slots,labels,defaults,art}=g,pos=slots.indexOf(id)
 const mine=list.findIndex(t=>t.name===p.pools[id]),on=!!p.ranks[id]
 const index=talentPreview>=0?talentPreview:mine>=0?mine:defaults[pos]
 const t=list[index],owner=talentOwner(p,g,index)
 const cards=list.map(({name},i)=>{
  const held=talentOwner(p,g,i),state=held===id?'目前啟用':held?'已啟動 · '+labels[slots.indexOf(held)]:'可選'
  return '<button data-act="stars:peek'+i+'" class="talCard '+(held===id?'mine':'')+'" aria-pressed="'+(i===index)+'"><img alt="" style="content:'+art[i]+'" data-art="compass"><span>'+name+'<small>'+state+'</small></span></button>'
 }).join('')
 const choice=reason?'<small class="lockReason">'+reason+'</small>':owner===id?'<strong>已滿級 · 2 點</strong>':owner?'<small>其他格已啟用</small>':btn(on?'切換選擇':'啟用 · 2 點','stars:pool'+index,'activate')
 return '<strong>'+g.title+' · '+labels[pos]+'</strong><div class="talGrid">'+cards+'</div><div class="talActions">'+choice+(on?btn('洗點 · 退 2 點','stars:off'):'')+'</div><div class="talInfo"><strong>'+t.name+' · 1 級</strong><p>'+t.desc.replace(/\n/g,'</p><p>')+'</p><small>'+t.note+'</small></div>'
}
// 同一個荊軻分支可由副本或競技路線解鎖。
const orbitNames={'中01':'【覺】極影協襲','中02':'天賦池','中03':'匿形 · 影刃',war:'萬夫不敵',raid:'千刃歸心'}
function completedStar(id,job){
 const g=groupForStar(id,job)
 if(g)return g.labels[g.slots.indexOf(id)]+g.title
 return starStats[id]?.[0]||(job==='碎夢'&&id.startsWith('中')?orbitNames[id]:'')
}
function starName(id,job){return completedStar(id,job)||id}
function orbitDetail(p,job){
 const id=starSelect,on=p.ids.includes(id),known=job==='碎夢'&&id.startsWith('中')
 const action=(label,k)=>btn(label,'stars:'+k,'activate')
 const title='<strong>'+(completedStar(id,job)||id+'　'+(outerPools[id]?'技能天賦池':id[0]==='中'?'中央天賦':'屬性節點'))+'</strong>'
 const reset=on?btn('洗點','stars:off'):''
 const parent=starParent[id],max=starMax(id),rank=p.ranks[id]||0,effect=effectRank(p,id)
 const reason=opposed(p.ids,id)?'上下路互斥，請先洗掉另一條路線。':parent&&!p.ranks[parent]?'需先啟用前置節點 '+starName(parent,job):''
 const blocked='<p class="lockReason">'+reason+'</p>'
 const g=groupForStar(id,job)
 if(g)return talentView(p,id,reason,g)
 if(outerPools[id]){
  const skill=p.pools[id]||'',choices=p.choices[id]||[]
  return title+'<p>獨立選擇 · 最高 1 級 · 消耗 2 點</p>'+(on?'<p>已啟用　<span class="orbitSkill">'+esc(skill||'尚未指定技能')+'</span></p>':'')+(reason?blocked:
  '<p>可先新增技能，僅記錄選擇，效果待補。</p><input id="poolName" maxlength="32" aria-label="技能名稱" placeholder="輸入技能名稱" value="'+esc(skill)+'">'+action(on?'儲存並切換':'啟用','pool')+reset+(choices.length?'<p>本節點可選技能</p>'+choices.map((x,i)=>btn((x===skill?'✓ ':'')+x,'stars:pool'+i,x===skill?'activate':'')).join(''):''))
 }
 if(max===3){
  const stat=starStats[id]?.[1],boost=p.lv===2
  return title+'<p>投入 '+rank+' / 3 點　效果 '+effect+' 級'+(boost?'　✦ 已覺醒':'')+'</p>'+
   (stat?Object.entries(stat).map(([key,v])=>'<div class="nodeStat"><span>'+key+'<small>每級 +'+fmt(v)+'</small></span><strong>+'+fmt(v*effect)+'</strong></div>').join(''):'<p>屬性待補，先記錄投入點數。</p>')+
   (boost?'<p>覺醒額外提供 1 級效果，至少須投入 1 點。</p>':'')+
   (reason?blocked:(rank<3?action('升 1 級','mark'):'<p>已滿級</p>')+(rank<2?btn('升至 3 級（+'+(3-rank)+' 點）','stars:max'):'')+(rank>1?btn('退 1 點','stars:down'):'')+reset)
 }
 if(reason)return title+blocked
 if(!known)return title+'<p>免費 · 職業效果待補　'+rank+' / '+max+' 級</p>'+(rank<max?action(on?'升至 2 級':'啟用','mark'):'')+(rank===2?btn('降至 1 級','stars:down'):'')+reset
 if(id==='中01')return title+'<p>'+p.lv+' / 2 級　'+(p.lv===2?'已滿級':'已知效果為 2 級，1 級僅預覽')+'</p><p>覺醒後，全部已投入的小節點額外提升 1 級效果，最高 4 級。氣血上限 +20%，碧血丹青傷害 +20%。</p><p>施放無盡・滅、無盡・寂滅或影攝魂後進入極影，殘影同步行動，傷害 +5%、減傷 20%。同時攜帶時由無盡系列觸發。</p>'+(p.lv<2?action(p.lv?'升至 2 級':'啟用','mark'):btn('降至 1 級','stars:down'))+reset
 if(id==='中03')return title+'<p>'+(on?'1 級 · 已滿級':'未啟用 · 上限 1 級')+'</p><p>【影】造成的流派技能傷害 +4%。</p><p>幫會聯賽擊殺敵人後可與屍體互動，易容並改變勢力。可主動結束，與模仿對象過近累計 10 秒會被識破。持續 60 秒，冷卻 120 秒。</p>'+(on?reset:action('啟用','mark'))
 return title+'<p>二選一 · 上限 1 級</p>'+['war','raid'].map((t,i)=>'<section class="choice '+(t===p.talent?'chosen':'')+'"><strong>'+orbitNames[t]+' · '+(i?'副本':'競技')+'</strong><p>'+(i?'首領克制 +5%。強化千刃一念，強化攻擊傷害 +10%。天門墜只需兩次強化攻擊即可發動，擴大範圍並追加一段傷害。鐵衣御姿態或滄瀾鎮海姿態施放御重巒，全隊會心傷害 +2%，持續 60 秒。':'流派抵禦 +5%。開啟四大皆空、善惡斷・白後減傷 25%，持續 1 秒。不攻揮刀結束後減傷 25%，持續 2 秒。')+'</p>'+(t===p.talent?'✦ 已啟用　'+reset:action(on?'切換選擇':'啟用',t))+'</section>').join('')
}
function starMap(){
 const mode=d.starMode,job=d.hero.job,p=orbitData(),plan=p.ids,lit=n=>plan.includes(n.id)
 const used=usedOrbit(p),core=job==='碎夢'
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
  const icon=({'中02':p.talent==='raid'?30:2,上01:31,上02:32,上05:33,上06:34,上07:34,上09:35,上10:36,右10:37})[n.id]??n.icon
  const pool=groupForStar(n.id,job),art=pool?pool.list.findIndex(t=>t.name===p.pools[n.id]):-1
  const done=art>=0?pool.list[art].name:completedStar(n.id,job)
  const label=(done||n.id+' · '+(outerPools[n.id]?p.pools[n.id]||'技能天賦池':n.id.startsWith('中')?'中央天賦':'屬性待補'))+(lock?' · 另一條路線已啟用':'')
  return '<button class="star '+(on?'mark':'dim')+'" style="left:'+((n.x-139)/12.56)+'%;top:'+n.y/7.07+'%;width:'+n.w/12.56+'%;height:'+n.h/7.07+'%" data-act="star:'+n.id+'" aria-label="武韻節點 '+(done||n.id)+'" title="'+esc(label)+'" aria-pressed="'+(starSelect===n.id)+'">'+(art>=0?'<i class="northIcon" style="background-image:'+pool.art[art]+'"></i>':on?'<i class="sprite'+icon+'" style="background-image:'+starIcons[icon]+'"></i>':'')+(starNumbers&&!done?'<span>'+n.id+'</span>':on&&starMax(n.id)>1?'<b>'+p.ranks[n.id]+'/'+starMax(n.id)+'</b>':'')+'</button>'
 }).join('')
 const effects=core?[p.lv===2?'氣血上限 +20%、碧血丹青傷害 +20%':'',p.talent==='raid'?'首領克制 +5%':p.talent?'流派抵禦 +5%':''].filter(Boolean):[]
 if(core)for(const g of talentGroups)for(const [i,t] of g.list.entries())if(talentOwner(p,g,i))effects.push(t.name)
 const branch=plan.find(x=>/^[上下]/.test(x))?.[0]
 effects.push(...Object.entries(orbitStats(p)).map(([name,num])=>name+' +'+fmt(num)))
 const detail=starSelect?orbitDetail(p,job):'<strong>屬性總覽</strong><p>已使用 '+used+' 點</p><p>'+ (effects.join('、')||'尚無常駐加成')+'</p>'
 const zone=(k,label,l,t,w,h,txt='')=>'<button class="zone '+k+'" data-act="stars:'+k+'" aria-label="'+label+'" title="'+esc(label)+'" style="left:'+l+'%;top:'+t+'%;width:'+w+'%;height:'+h+'%">'+txt+'</button>'
 return '<div data-art="compass" class="orbit '+(starFit?'fit':'')+'"><div class="skyView" id="skyView"><div class="sky" style="background:'+starIcons[38]+' center/100% 100%"><svg viewBox="139 0 1256 707" fill="none">'+lines+'</svg>'+nodes+
 zone('sum','屬性總覽',3,68,14,7)+zone('mode','切換競技與副本',8,88,13,5.4,mode)+zone('reset','一鍵洗點',91,69,9,12)+'<div class="points" title="已使用武韻點數">已用 '+used+' 點</div></div></div>'+
 '<aside class="starSheet orbitNote'+(starSelect||starPanel?'':' resting')+'" aria-live="polite">'+(starSelect||starPanel?btn('關閉','stars:close','sheetClose'):'')+'<div>'+goldSkills(detail)+'</div></aside>'+
 '<div class="orbitBar"><div><strong>'+job+' · '+mode+'</strong>　<small>已用 '+used+' 點 · '+(branch?branch+'路已選':'上下路擇一')+(p.lv===2?' · 已覺醒':'')+'</small></div>'+(branch?btn('洗掉'+branch+'路','stars:clearBranch'):'')+btn(starNumbers?'隱藏編號':'顯示編號','stars:ids')+btn(starFit?'放大羅盤':'完整羅盤','stars:fit','zoomKey')+'</div><div class="orbitNote"><small>中央免費 · '+(p.lv===2?'已點小節點效果 +1 級':'中央主節點升至 2 級可覺醒')+'。'+goldSkills(effects.join('、')||'尚無常駐加成')+'。</small></div></div>'
}
function starAction(act,k){
 const branchBefore=branchState(),key=d.hero.job+d.starMode,p=orbitData(),id=starSelect
 if(act==='star'||['mode','reset','clearBranch','close','sum','off'].includes(k))talentPreview=-1
 const g=groupForStar(id,d.hero.job)
 if(act==='stars'&&g&&/^peek[0-3]$/.test(k))talentPreview=Number(k.slice(4))
 else if(act==='star'){starPanel='';starSelect=starSelect===k?'':k}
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
   if(!/^pool[0-3]$/.test(k))return
   const i=Number(k.slice(4))
   if(talentOwner(p,g,i))return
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
   if(d.hero.job==='碎夢'&&!['war','raid'].includes(k))return
   p.talent=d.hero.job==='碎夢'?k:'pending';p.ranks[id]=1
  }else if(k==='mark'||k==='max')p.ranks[id]=Math.min(k==='mark'?r+1:3,starMax(id))
 }else{
  if(k==='reset'&&p.ids.length){if(!confirm('洗掉'+key+'全部星位？'))return;p.ranks={}}
  if(k==='clearBranch')for(const x of p.ids)if(/^[上下]/.test(x))delete p.ranks[x]
  if(k==='mode')d.starMode=d.starMode==='競技'?'副本':'競技'
  starPanel=k==='sum'?k:''
  starSelect=''
 }
 d.starPlans[key]=packOrbit(p)
 if(branchBefore!==branchState()&&$('moves')?.querySelector?.('.cellBlock')){
  $('moves').querySelector('.cellBlock').outerHTML=cellGrid('技能')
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
    const y=old.scrollTop
    old.replaceWith(fresh)
    if(sel==='.starSheet'&&act!=='star'&&starSelect)fresh.scrollTop=y
   }
  }
  if(k==='fit'){
   view.scrollLeft=(view.scrollWidth-view.clientWidth)/2
   view.scrollTop=(view.scrollHeight-view.clientHeight)/2
  }
  if(act!=='star'&&!['ids','close','sum','fit'].includes(k)&&!k.startsWith('peek'))refresh()
  const shift=view.getBoundingClientRect().top-top
  if(Math.abs(shift)>.5)window.scrollBy({top:shift,behavior:'instant'})
 }else render()
 save()
}
