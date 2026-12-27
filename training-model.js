const training=(()=>{
 const all=trainingData, trait='特質',inner='內功',cycle='五行周天',tr='特質編號',ir='內功規則'
 const aliases={'凛風絕刃':'凜風絕刃','蕩江門':'蕩江鬥','盪江門':'蕩江鬥','盪江鬥':'蕩江鬥','融甲':'熔甲','嘯凌雲':'嘯淩雲','嘯凌云':'嘯淩雲','寒光淩刃':'寒光凌刃','劍骨凌':'劍骨淩','冰焰鳴訣':'冰焰鳴決','役魂術':'役傀術','麒佑':'麟佑','奕策制變':'弈策制變','臨機制變':'穿雲滅','背水引刀':'背水飲刀','玄黃裂輝':'玄黃烈輝'}
 const named=(t,s)=>{const n=(s||'').trim().replace(/[・．]/g,'·');return all.find(x=>x.t===t&&x.n===(aliases[n]||n))}
 const byId=(t,id)=>all.filter(x=>x.t===t&&x.ids.includes(+id))
 const labels={attPer:'攻擊比例參數',IncreaseElementDamage_P:'元素傷害',IncreaseDamage_P:'內外功傷害',increaseheal:'治療效果',att:'攻擊',HurtMultiple:'受到傷害修正',element:'元素攻擊',ignoredef:'破防',fataldmg:'會心傷害',damagetoM7:'首領克制',fatal:'會心',healscore:'治療強度',enhanceheal:'治療增強',damagetoM7_P:'首領克制',damagetoplayer_P:'流派克制',ignoreantielement:'忽視元素抗性',MulSkillFeatureAll:'全技能增強',defPer:'防禦比例參數',IncreaseDamageFromP_P:'承受玩家傷害',supPer:'輔助比例參數',damagetoplayer:'流派克制',damagefromplayer:'流派抵禦',AdjSkillFeatureAll:'全技能增強',ignoreAbs:'忽略絕對值標記',damagefromM7_P:'承受首領傷害',AntiFatalDamage:'會心防禦',MulProfessionalSkill:'流派技能傷害',hpfull:'氣血上限',hit:'命中',def:'防禦',antifatal:'會心抗性',DamageToM6:'怪物克制 M6',DamageToM6_P:'怪物克制 M6',damagetoM6:'怪物克制 M6',Adjhpfull:'氣血上限',Adjmiss:'格擋',Adjfatal:'會心',AdjignoreDef:'破防',Adjele:'元素攻擊',AdjAtt:'攻擊',AdjHit:'命中',Adjblock:'格擋',AdjDef:'防禦',Adjhealscore:'治療強度',MulSkillFeatureAllHurt:'全技能增強',Adjantifatal:'抗會心',Adjantielement:'元素抗性'}
 const pct=/(_P$|Per$|^Mul|^(fataldmg|increaseheal|HurtMultiple|AntiFatalDamage|enhanceheal)$)/
 const val=s=>s.split('、').filter(Boolean).map(k=>{
  const i=k.indexOf('='),key=k.slice(0,i),v=k.slice(i+1)
  if(i<1)return k
  const fixed=/^-?\d+(\.\d+)?$/.test(v)
  return (labels[key]||key)+' '+(fixed?(pct.test(key)?+(v*100).toFixed(9)+'%':v):v==='true'?'啟用':pct.test(key)?'XX%':'XX')
 }).join('、')
 const clean=s=>String(s).replace(/[·・．]/g,'').trim().toLowerCase()
 const source=x=>x.sp37?'台服內功 · +25':x.twInner?'台服圖鑑 · 滿級':x.locked?'截圖未解鎖':x.order===0||x.order!=null&&!x.ref&&!x.ids.length?'台服截圖':x.verified?'檔案核對':x.t===cycle?'周天資料表':x.t===tr||x.t===ir?'資料庫 23':x.g==='早期參考'?'早期版本參考':x.g==='歷代賽季'?'歷代賽季紀錄':x.t===inner&&x.ids.length?'跨版本參考 · 編號推定':x.ids.length&&x.n!=='龍泉鳴'&&x.n!=='瀚海流深'?'編號推定':/^[0-8]+$/.test(x.ref)?'台服公告':/[0-8]/.test(x.ref)?'台服與跨版本對照':'其他版本參考'
 const decorate=s=>esc(s).replace(/XX%?/g,m=>'<b class="tgGap">'+m+'</b>')
 const rawT=window.showSuiyuanAtlas.traits.map(x=>{
  const tt=x.t,units=(trainingAttrs[x.k]||'').split('、').filter(Boolean),u=units.map(k=>labels[k]).filter(Boolean)
  const fixed=unique(x.static.filter(f=>!/^class|^suxin/.test(f[3])).map(f=>f[2]+' '+f[4]))
  let title=tt?.title||u[0]||x.static.find(r=>!r[3].startsWith('class'))?.[2]||'屬性條件'
  let a=tt?.levels?.length?'1 級 '+title+' '+tt.levels[0][1]+'%，'+tt.cap+' 級達 '+tt.levels.at(-1)[1]+'%。'+(tt.lookup?'另有查表項目，固定值 XX。':''):x.k===912198?x.a+x.b:tt?.extra?tt.extra+'。查表基數 XX。':fixed.length?'分組紀錄有 '+fixed.join('、')+'。不同條件分開判定。':(u.join('、')||'屬性加成')+' '+(units.some(k=>pct.test(k))?'XX%':'XX')+'。'
  return {t:tr,g:x.g,n:x.k+' · '+(x.n||title),tag:tt?.cap?'逐級 封頂':fixed.length?'分組數值':'查表',a,id:x.k,x,ids:[],ref:''}
 })
 const rawI=Object.entries(trainingRules).map(([id,rr])=>{
  const props=unique(rr.flatMap(r=>r.slice(2).flatMap(s=>s.split('、').filter(Boolean).map(a=>labels[a.split('=')[0]]||a.split('=')[0]))))
  const alt=rr.some(r=>r[0]!=='初始計算')
  return {t:ir,n:id+' · '+props[0],id:+id,g:alt?'含素心覆寫':'一般規則',tag:rr.length+' 條規則',a:props.join('、')+'。'+(rr.length>1?'依條件讀取對應列，覆寫值取代原值。':'')+'未確認的變數以 XX 標記，展開可查原式。',rr,ids:[],ref:''}
 })
 const cycles=elements.flatMap(k=>[1,2,3].map(rank=>({t:cycle,g:k,n:k+'周天 · '+rank+' 階',rank,tag:k+'行 '+rank+' 階',a:zhouText(k,rank).join(''),ids:[],ref:'0'})))
 const records=[...all,...cycles,...rawT,...rawI]
 for(const x of all){
   const old=db.find(r=>r[0]===x.t&&r[1]===x.n)
   if(old)old[2]=x.a;else db.push([x.t,x.n,x.a])
 }
 for(const r of db)if(r[0]===trait&&named(trait,r[1]))r[2]=named(trait,r[1]).a
 const typeNames=[trait,inner,cycle,tr,ir]
 const related=x=>x.t===ir?byId(inner,x.id):x.t===tr?byId(trait,x.id):x.ids.map(id=>(x.t===trait?rawT:rawI).find(r=>r.id===id)).filter(Boolean)
 const linked=x=>{const a=related(x);return a.length?'<div class="tgLinks"><small>編號對照 · 依效果比對</small>'+a.map(y=>'<button data-tg-link="'+records.indexOf(y)+'">'+esc(y.n)+'</button>').join('')+'</div>':''}
 const special={
 '逢虛':'增傷係數 +0.5%，攻擊 +250、元素攻擊 +160。素心分支為治療效果係數 +0.5%、攻擊 +250、治療強度 +748.8。',
 '熔甲':'各路傷害係數再加 1.2%。元素路線忽視元素抗性 +195，破防路線基礎破防 +600。素心則為治療效果係數 +1.2%、基礎治療強度 +1200。',
 '蕩江鬥':'金會傷 +3%、木流派技能傷害 +2%、水治療 +2%、火攻擊與元素攻擊各 +1.5%、土減傷 +1.5%。僅取符合條件的一路。',
 '破戟':'攻擊與元素攻擊係數各 +1%，額外提高的攻擊或元素攻擊係數為 1%，分別以 400、250 為上限。承傷係數另加 0.5%。',
 '汲川':'會心傷害 +1.8%，另依原會心的 2% 加成，最多增加 250 點。',
 '梵鈴訣':'全技能增強係數 +1%，固定值按對應分組增加 100 或 300 點。',
 '嘯淩雲':'怪物和首領克制係數各 +1.5%，不將兩者相加。',
 '掠時紋':'怪物與首領克制各 +400，特效另依公式計算。',
 '破霄摧星':'編號 276 和 277 使用 1800 × 10 ÷ 15 的會心基數，另有 1800 × 5 ÷ 15 的加成分項。這是平均值算式，實際觸發機率 XX%。'
 }
 const traitHint=x=>x.order==null?'':'<div class="twMeta">'+
   [x.art,x.shot?'截圖 '+x.shot+' 級':'截圖未解鎖',x.passive?'不占欄位':''].filter(Boolean).map(a=>'<span>'+esc(a)+'</span>').join('')+'</div>'+
   (x.metrics.length?'<div class="twValues">'+(source(x)==='編號推定'?'<small>檔案數值 · 名稱配對待核</small>':'')+x.metrics.map(([a,b])=>'<div><span>'+esc(a)+'</span><strong>'+esc(b)+'</strong></div>').join('')+'</div>':'')
 const desc=x=>x.twInner?'<div class="tgDesc twInner31">'+esc(x.a).replace(' 靈韻：','<br><b style="color:#abeee1">靈韻　</b>').replace(/\d+(?:\.\d+)?%?/g,v=>'<strong>'+v+'</strong>')+'</div>':traitHint(x)+'<div class="tgDesc">'+decorate(x.a)+'</div>'+(special[x.n]?'<div class="tgExtra"><strong>候選公式 · 額外加成</strong><br>'+decorate(special[x.n])+'</div>':'')
 const badge=x=>'<small class="tgBadge">'+esc(source(x))+'</small>'
 const caption=x=>x.ember227?'依圖示及效果配對內功 227。靈韻按一般值加上檔案增量推算。10 秒增益可於入戰屬性切換，不計入常駐與木樁。':x.sp37?'靈韻數值取自 +25 內功截圖。限時增益請於入戰屬性查看。':x.twInner&&['楚狂歌','止水訣','御千山','凜風絕刃'].includes(x.n)?'千機紀年賽年 · 常駐效果已自動計入。同一內功手填相同屬性的非零數值時，以手填值取代常駐值。':x.twInner?(x.season||'沙與海之歌賽年')+' · 滿級特性。圖鑑未列出的觸發機率與持續時間不另推算。':x.t===inner&&x.ids.length?'數值為特性參考或資料庫係數，未確認的條件不列入常駐加成。':source(x)==='編號推定'?'數字取自對應編號，名稱依效果或檔名推定，未自動加到面板。':x.t===ir?'比例以原始小數儲存。未解出的參數保留在原式，不能直接當作面板收益。':x.t===tr?'名稱與遊戲編號仍需核對，可前往技能圖鑑查看原始分組。':''
 const info=x=>badge(x)+desc(x)+(x.twInner?'':fileValues.training(x,labels))+(caption(x)?'<small>'+esc(caption(x))+'</small>':'')
 const brief=(t,name,g)=>{if(t===trait&&named(t,name))return traitCard(named(t,name));const x=t===inner?innerCurrent(named(t,name),g):named(t,name);return x?'<div class="tgBrief">'+(t===inner&&tab===3?sojPics.header(t,x.n):sojPics.get(t,x.n,x.g,'pcMini'))+info(x)+mobile10.train(x)+'</div>':name.trim()?'<div class="tgBrief">自訂'+t+' · 效果 XX，比例 XX%。請依遊戲面板填寫。</div>':''}
 const shortcut=(t,i,name)=>'<button type="button" data-tg-open="'+t+':'+i+'">'+(named(t,name)?'查看圖鑑':'從圖鑑挑選')+'</button>'
 const slot=(t,n,i)=>'<div id="tgSlot'+t+i+'">'+brief(t,n,d.hero.load[t]?.[i]?.gem)+'</div>'
 const updateSlot=(t,i,v)=>{
  const el=$('tgSlot'+t+i)
  if(!el)return
  el.innerHTML=brief(t,v)
  const box=el.parentElement
  const label=box.querySelector('.pickLine strong')
  if(label)label.textContent=v
  if(!label&&v)box.className='skillBrief'
 }
 const atlas=x=>byId(trait,x.k).map(y=>traitCard(y)).join('')
 // 特質與技能共用版面樣式。簡、數與百分比只改顯示，不寫入配裝。
 const traitModes=new Map()
 const introText={
  劍心:'提升自身攻擊，並按既有攻擊額外加成。',役傀術:'強化召喚物的輸出，適用目標待確認。',
  驚浪:'潮光流派特質，會心加成待確認。',逐浪:'提升會心抗性，固定值待確認。',
  催魂蠱:'提升會心傷害。',浩氣:'提升氣血上限。',藏巧:'身法可額外提升元素攻擊。'
 }
 const highlight=s=>esc(String(s)).replace(/XX%?/g,'待確認').replace(/\d+(?:\.\d+)?%?/g,v=>'<em>'+v+'</em>')
 function traitFigures(x){
  const n=x.n,h=d.hero
  let level=x.shot||null,rows=(x.metrics||[]).filter(([k])=>!k.includes('截圖')&&!k.includes('→')&&!k.startsWith('檔案')).map(([k,v])=>[k.replace(/^\d+(?:、\d+)? 級/,'').trim(),v])
  let note='',paired=false
  if(Object.hasOwn(schoolGrowthRules,n)||n==='惜花'){
   const flower=n==='惜花',rule=flower?{stat:'氣盾',step:40}:schoolGrowthRules[n]
   const g=flower?flowerGrowth(h.suFlower):schoolGrowth(n,h['等級'+n])
   level=g.level
   rows=[]
   if(rule.step){
    rows.push(['固定'+rule.stat,'+'+g.flat])
    if(!(g.shot||g.verified))note='本級固定值依已知等級差推估。'
   }
   if(g.pct)rows.push([(rule.step?'既有':'')+rule.stat,'+'+g.pct.toFixed(1)+'%'])
   if(n==='烈焰槍')rows.push(['攻速','+5%'],['持續時間','10 秒'])
   if(n==='向天歌')rows.push(['元素平衡','50%'])
  }else if(n==='孤鴻影'){
   rows=[['每點身法提升會心','+0.6'],['每點身法提升格擋','+0.33']]
   if(h.suFair==='公平模式')note='公平模式下不生效。'
  }else if(n==='夢燼千一'){
   const m=dreamStrike(),native=h.job==='碎夢'
   const hit=native?skillParts(total(),m):null
   if(hit)level=hit.level
   const damage=hit?fmt(hit.panel)+' 外功金傷害':x.metrics[1][1]+' 外功金傷害'
   rows=[['千一傷害',damage,m.rate+'% 傷害倍率'],...rows.slice(1).filter(([k])=>!native||!k.includes('煥極'))]
   note=hit?(hit.growth?'按目前均攻與金攻推估。':'目前僅計倍率。'):'依碎夢截圖顯示。'
   paired=true
  }else if(n==='奇想天開'){
   const sample=x.metrics[1][1].split(' → ')[0]
   rows[0]=['心鋒新增攻擊',sample+' 內功金傷害',x.metrics[0][1].split(' ')[0]+' 傷害倍率']
   note='傷害取自截圖，實際數值依配裝而異。'
   paired=true
  }else if(n==='聚靈'){
   rows=rows.filter(([k])=>k!=='內功傷害')
   const shot=x.metrics.find(([k])=>k===level+' 級內功傷害')
   rows[1]=['週期性傷害',shot[1].replace('／秒',' 內功傷害／秒'),rows[1][1]]
   note='傷害取自截圖，實際數值依配裝而異。'
   paired=true
  }else if(n==='劍心'||n==='役傀術'||n==='逐浪'){
   const values={劍心:['攻擊','+3%'],役傀術:['傷害修正','+8%'],逐浪:['抗會心','+5%']}
   rows=[values[n]]
   note='依流派資料推估，名稱配對待確認。'
  }else if(n==='驚浪')rows=[]
  else if(n==='麟佑')rows=rows.map(([k,v])=>[k.replace(/（[0-9、]+ 級）/g,''),v])
  if(!rows.length){
   const known=(introText[n]||x.a||'').split('。').filter(v=>/\d+\s*(%|秒|點|次|人|名|層|倍|命中|招)/.test(v)&&!v.includes('級'))
   rows=known.map(v=>['',v])
  }
  const draw=ratio=>{
   let data=rows.map(([k,v,r])=>[k,ratio&&r?r:v])
   if(ratio&&n==='孤鴻影')data=[['額外會心','身法 × 60%'],['額外格擋','身法 × 33%']]
   else if(ratio&&n==='清輝抱玉')data=[['額外氣盾','氣海 × 250%']]
   else if(ratio&&!paired)data.sort((a,b)=>Number(b[1].includes('%'))-Number(a[1].includes('%')))
   const lines=data.map(([k,v])=>'<div class="s38row"><span>'+esc(k)+'</span><span>'+highlight(v)+'</span></div>').join('')
   let tip=note
   if(ratio&&paired)tip=''
   if(ratio&&!paired&&data.length){
    const hint=!data.some(r=>r[1].includes('%'))?'沒有可換算的比例，保留原單位。':n==='孤鴻影'?'比例為身法換算係數。':'百分比優先顯示，固定數值保留原單位。'
    tip+=hint
   }
   return (lines||'<small>目前沒有可核對的特質數值。</small>')+(tip?'<small>'+esc(tip)+'</small>':'')
  }
  return {level,draw}
 }
 function traitCard(x,slot=-1){
  const n=x.n,mode=traitModes.get(n)||{},num=!!mode.num,pct=!!mode.pct
  const {level,draw}=traitFigures(x)
  const tag=x.tag.split(' ').filter(v=>v&&!['初傳','進階','覺醒'].includes(v))
  const tier=x.tag.split(' ').find(v=>['初傳','進階','覺醒'].includes(v))
  const fixed=slot>=0&&lockedTrait(slot)
  const art=sojPics.get(trait,n,x.g,'pcLarge')||'<span>'+esc(n.slice(0,1))+'</span>'
  const icon='<button type="button" class="traitIcon" aria-label="'+esc(n)+' · 選擇圖示" data-pic-key="特質||'+esc(n)+'" data-pic-job="'+esc(x.g)+'">'+art+'</button>'
  const head='<div class="s38head"><div class="s38art">'+icon+(level?'<b>'+level+'級</b>':'')+'</div><div><strong>'+esc(n)+'</strong>'+
   (tier?'<i>'+tier+'</i>':'')+'<small>'+esc(x.g+' · '+traitType(x))+(fixed?' · 固定':'')+'</small></div>'+
   (slot>=0&&!fixed?btn('卸下','traitClear:'+slot):'')+'</div>'
  const bar='<div class="s38bar">'+tag.map(v=>'<span>'+esc(v)+'</span>').join('')+'<div>'+['簡','數'].map((t,i)=>'<button type="button" data-trait-view="'+i+'" title="'+(i?'數值':'介紹')+'" aria-pressed="'+(!!i===num)+'">'+t+'</button>').join('')+'</div></div>'
  const text=introText[n]||x.a||'尚無特質介紹。'
  const talent=n==='夢燼千一'&&d.hero.job==='碎夢'?'<div data-trait-talent="夢燼千一">'+skillStatus(n)+'</div>':''
  return '<div class="skillBrief s38 traitCard" role="region" aria-label="特質介紹" data-trait-card="'+esc(n)+'">'+head+bar+
   '<div class="s38body'+(num?' numbers101':'')+'"><div class="skillText"'+(num?' hidden':'')+'>'+highlight(text).replace(/。(?=.)/g,'。<br>')+'</div>'+
   '<div data-trait-numbers'+(num?'':' hidden')+'>'+[false,true].map(v=>'<div data-trait-ratio="'+v+'"'+(v===pct?'':' hidden')+'>'+draw(v)+'</div>').join('')+talent+'</div></div>'+
   '<label class="s38pct"'+(num?'':' hidden')+'>顯示百分比數值<input type="checkbox" data-trait-pct'+(pct?' checked':'')+'></label></div>'
 }
 function setTraitView(el,change){
  const card=el.closest('[data-trait-card]'),n=card.dataset.traitCard
  const mode={...traitModes.get(n),...change}
  traitModes.set(n,mode)
  const body=card.querySelector('.s38body')
  body.classList.toggle('numbers101',!!mode.num)
  body.querySelector('.skillText').hidden=!!mode.num
  body.querySelector('[data-trait-numbers]').hidden=!mode.num
  for(const b of card.querySelectorAll('[data-trait-view]'))b.setAttribute('aria-pressed',String((b.dataset.traitView==='1')===!!mode.num))
  for(const pane of body.querySelectorAll('[data-trait-ratio]'))pane.hidden=pane.dataset.traitRatio!==String(!!mode.pct)
  card.querySelector('.s38pct').hidden=!mode.num
  body.scrollTop=0
 }
 document.addEventListener('change',e=>{
  if(e.target.matches?.('[data-trait-pct]'))setTraitView(e.target,{pct:e.target.checked})
 })

 function action(e){
  const view=e.target.closest('button[data-trait-view]')
  if(view){setTraitView(view,{num:view.dataset.traitView==='1'});return true}
  if(page.action)return page.action(e)
  const a=e.target.closest('button')?.dataset
  if(a?.tgOpen){
   const [t,i]=a.tgOpen.split(':')
   const item=i.startsWith('g')?d.gems[+i[1]]:d.hero.load[t][+i]
   visit(6,{type:t,dest:i,name:item.name})
  }else if(a?.tgLink)visit(6,{record:a.tgLink})
  else if(a?.tgType)visit(6,{type:a.tgType})
  else return false
  return true
 }
 const page=typeof createTrainingPage==='function'?createTrainingPage({traitCard,trait,all,val,decorate,tr,related,inner,badge,ir,byId,desc,labels,caption,linked,cycle,cycles,records,clean,special,named,aliases,typeNames }):{}
 return {...page,named,action,brief,slot,updateSlot,shortcut,traitCard,atlas}
})()
