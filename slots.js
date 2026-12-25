const openCell={技能:-1,特質:-1,內功:-1}
const healing=()=>d.hero.job==='素問'&&d.hero.suMode==='素心'
function heroLabel(){return esc(d.hero.job)+(d.hero.job==='素問'?'・'+d.hero.suMode:d.hero.job==='鐵衣'?'・'+esc(d.hero.stance):'')}
const dreamForms=[
 {name:'百裂千擊',label:'一般',rate:608.652,damage:281155,time:2.15,cd:5.82},
 {name:'百裂千擊·連擊',label:'連擊',rate:412.764,damage:190668,time:1.26,cd:5.82},
 {name:'剎那',label:'本招',rate:180,damage:83148,cd:7.76},
 {name:'剎那·刃反',label:'刃反',rate:360,monster:720},
 {name:'月輪',label:'月起',rate:86.25,damage:39842,cd:13.58,hint:'第一段 · 鎖魂 3 層，浮空約 1.8 秒。'},
 {name:'月輪·漫天',label:'漫天',rate:331.2,damage:152992,hint:'第二段 · 鎖魂 2 層，追擊約 1.2 秒。請填實際追擊次數。'},
 {name:'荊軻現匕',label:'一般',level:53,rate:273.9,cd:5.82,hint:'一般與連擊共用冷卻。'},
 {name:'荊軻現匕·連擊',label:'連擊',level:53,rate:273.9,cd:5.82,hint:'連擊加快出招，傷害倍率不變。'},
 {name:'荊軻三現',label:'荊軻三現',level:53,rate:135.3,hits:3,hint:'影攝魂後觸發。填三連斬的次數，每次共 405.9%，不可由無盡·滅的影子模仿。'},
 {name:'荊軻·影絕',label:'影絕',level:60,rate:420,monster:840,cd:7.76,hint:'兩段各 60% ＋ 流血 300%，對怪物另加 100%。'},
 {name:'碎影',label:'連斬',rate:132,hint:'逆、鱗、斬合計 132%，破空改為 158.4%。'},
 {name:'碎影·斬',label:'斬',rate:49.5,hint:'第三次斬改為 75.9%。'},
 {name:'碧血丹青',label:'整招',rate:673.2,cd:17.46,hint:'消耗全部無盡刃，倍率為整招合計。'},
 {name:'夢隱',label:'解控',rate:0,cd:17.46,hint:'非傷害招式。'},
 {name:ruinNames[0],label:'突進',rate:276,cd:18,hint:'對怪物額外 +215%，重置百裂千擊冷卻。'},
 {name:ruinNames[1],label:'突進',rate:276,cd:17.5,hint:'對怪物額外 +200%，終結另列。'},
 {name:'無盡·絕',label:'首次拔刀',rate:180.25194},
 {name:'無盡·閃',label:'位移',rate:0},
 {name:'影攝魂',label:'召喚',rate:150,cd:10},
 {name:'影攝魂·遁',label:'影遁',rate:0,cd:4},
 {name:'入夢之光',label:'首擊',rate:165,cd:14.55,hint:'首擊 165%，另有 5 秒持續傷害合計 346.5%，可在資料庫倍率切換，勿逐秒重複套用。'},
 {name:'流星追月',label:'本招',rate:150,cd:14.55,hint:'檔案倍率 150%。'},
 {name:'追魂',label:'斬擊',rate:240,hint:'一次斬擊 240%，收刀另為 480%。'}
]
function dreamForm(name){return d.hero.job==='碎夢'&&dreamForms.find(v=>v.name===name)}
function dreamParams(v,arena=false){
 const rate=arena?v.rate:(v.monster||v.rate)
 return {mode:'手填倍率',rate,elem:rate,flat:0,hits:v.hits||1}
}
function dreamRate(v,r=v.rate){return r+'%'+(v.hits?' × '+v.hits:'')}
function dreamOptions(name,p){
 const v=dreamForm(name)
 if(!v)return ''
 const arena=p==='duel',r=dreamParams(v,arena).rate
 return '<div class="tabs">'+btn('套用'+v.label+' '+dreamRate(v,r),'dream:'+dreamForms.indexOf(v)+':'+p)+(!arena&&v.cd?btn('套用倍率與冷卻 '+v.cd+' 秒','dreamCD:'+dreamForms.indexOf(v)+':'+p):'')+'</div><small>'+'截圖參考 '+(v.level||53)+' 級化境 · '+(v.hits?'每段 '+v.rate+'%，共 '+v.hits+' 段':'整招一次')+(isDagger(name)?'，53 級與 60 級顯示倍率同為 274%。':'，攻擊與元素暫用相同倍率。')+(v.hint||(v.monster?'只計額外斬擊，請依實際觸發試算。':v.time?'施放 '+v.time+' 秒。':'封脈 3 秒，無敵 0.6 秒。'))+'</small>'
}
function dreamBook(){
 if(d.hero.job!=='碎夢')return ''
 const row=i=>{
  const v=dreamForms[i],r=v.monster||v.rate
  const exists=d.hero.skills.some(m=>m.name===v.name)
  return '<div class="stageResult"><strong>'+v.label+'　'+dreamRate(v,r)+'</strong>　'+(v.damage?'面板 '+fmt(v.damage)+(v.time?'　施放 '+v.time+' 秒':''):v.monster?'對玩家 '+v.rate+'% · 對怪物 '+v.monster+'%':v.hits?'三段共 405.9%':'')+(stages41.has(v.name)?'':'<div class="tabs">'+btn(exists?'查看已攜帶的'+v.name:'加入'+v.name,'dreamAdd:'+i)+'</div>')+'</div>'
 }
 return fold('碎夢流派技能　·　53／60 級化境','<p>面板傷害供對照，攻擊與元素暫用相同倍率。荊軻三現分 3 段，其餘依各列倍率計一次。新增後請填次數或選擇冷卻間隔。進階、化境與武蘊效果不另疊加。</p><div class="two"><div class="strip"><h3>百裂千擊　·　53 級　·　5.82 秒</h3><small>持續 · 弱控 · 半徑 3 扇形</small>'+row(0)+row(1)+'<p>向前揮砍，命中獲得 1 個無盡刃。極意期間施放額外格擋 +350。一般與連擊共用同一招，混用時請分配次數，勿同時按滿冷卻。</p><p>逐風 · 傷害 +10%　穿雲 · 傷害 +6%</p><p>武蘊「涯夢」解鎖後，首領克制 +15%、多一段攻擊、技能傷害 +20%。可移動施放，對移動目標傷害加深 5%。期間首領抵禦 +20%，持續觸發一夢千一。</p></div><div class="strip"><h3>剎那　·　53 級　·　7.76 秒</h3><small>群體 · 無敵 · 反擊 · 半徑 4 圓形</small>'+row(2)+row(3)+'<p>突進繞圈返回原地，聚攏敵人，命中獲得 1 個無盡刃。封脈 3 秒、無敵 0.6 秒、反擊 1～3 秒。</p><p>白駒 · 無敵時間 +20%。刃反 · 施放後 8 秒內以無敵避開攻擊時，追加一次本招 200% 的斬擊，對怪物翻倍。僅填實際觸發次數。</p><p>回斬 1 級 · 改為朝目標圓形斬擊，可用燕迴風調整位置。鎖魂印記在 8 秒內隨流派技能命中追加傷害，派生燕迴風途經鎖定敵人時結算所有層數。倍率待補。</p></div>'+
 '<div class="strip"><h3>月輪　·　53 級　·　13.58 秒</h3><small>單體 · 強控 · 位移 · 距離 14 · 外功金傷害</small>'+row(4)+row(5)+
 '<p>月起標記目標，獲得 1 個無盡刃並施加 3 層鎖魂，浮空約 1.8 秒。漫天額外施放距離 +7，瞬移追擊約 1.2 秒，再加 2 層鎖魂。兩段共 417.45%，漫天屬於月輪的追擊。</p>'+
 '<p>狩獵 · 刀光命中使目標受到傷害加深 5%，持續 6 秒。除蕩 · 7 秒內後續 3 次攻擊附加碎盾，上限為目標最大氣血的 15%，影碎盾衰減 30%。</p>'+
 '<p>月佑 · 使用漫天時內外功格擋各 +305。月影 · 施放時若遭強控，自動後跳解控。以上條件效果不加入常駐面板。</p></div>'+
 '<div class="strip"><h3>荊軻現匕　·　截圖 53 級　·　5.82 秒</h3><small>爆發 · 位移 · 試算採用設定等級</small>'+row(6)+row(7)+row(8)+
 '<p>命中獲得 1 個無盡刃，對當前鎖定目標結算所有鎖魂層數。連擊加快出招。施展影攝魂後可觸發三連斬，無盡·滅的影子無法模仿。連擊與三現皆屬於荊軻現匕。</p>'+
 '<p>逐風 · 傷害 +10%。刺秦 1 級 · 傷害 +15%，若斬擊未擊殺玩家，一定時間內下次使用傷害 +50%。鎖魂終結與條件增傷未另計。</p>'+
 '<p>精通 · 全職業氣血上限 +1,600、攻擊 +30，無須裝配。空裝已含，不重複計入。技能請填未含打造的基礎等級，項鍊加級自動套用，指定技能增傷依打造選項另計。</p></div></div>','dreamBook')
}
function useDream(act,i,p){
 const v=dreamForms[i]
 if(!v||d.hero.job!=='碎夢')return
 if(act==='dreamAdd'){
  if(stages41.has(v.name))return
  let n=d.hero.skills.findIndex(m=>m.name===v.name)
  if(n<0&&isBlade(v.name))n=d.hero.skills.findIndex(s=>isBlade(s.name))
  if(n<0){
   n=d.hero.skills.findIndex((m,i)=>i>=3&&!equipped(m))
   if(n<0)return alert('下排已滿，請先卸下一招。')
   d.hero.skills[n]={...timing,mods:[],...move(v.name),...dreamParams(v)}
  }
  openCell.技能=n
  render();save()
  $('moves').open=true
  document.querySelector('[data-path="hero.skills.'+n+'.count"]')?.focus()
  return
 }
 const m=path(p)
 if(m.name!==v.name)return
 if(act==='dreamCD')m.interval=v.cd
 Object.assign(m,dreamParams(v,p==='duel'))
 if(p==='duel')d.manual[manualKey(m.name)]={...m}
 else if(d.group==='攜帶技能'&&m===selected()&&!d.manual[manualKey(m.name)])Object.assign(d.duel,dreamParams(v,true))
 render();save()
}
function raidOptions(){
 const more='<div class="tabs">'+btn('載入圖 5 碎夢範例','template')+btn('改用本職技能組','class')+'</div>'+dreamBook()+'<p>手填次數均分於 240 秒。填入間隔後依間隔推算，新增技能請核對倍率。</p>'
 return fold('副本技能設定與範例',skillNotes()+more,'skillSetup')
}
let specialIndex=-1
function bloodControls(){
 const n=d.hero.blades
 return '<div class="bloodControls">'+field('hero.blades','施放時的無盡刃',[0,1,2,3,4,5])+'<small>傷害 +'+(n*5)+'% · '+(n===5?'滿刃可施放':'僅敵人氣血低於 30% 時可施放')+'</small></div>'
}
function ruinReport(a,t,pve,m){
 if(m.name!==ruinNames[1]||!ruinReady())return ''
 const end=rate=>hit(a,t,pve,{...move(m.name),rate,elem:rate}).avg
 const lo=end(420),hi=end(660)
 return '<p>寂滅 · 二段終結 '+fmt(lo)+'～'+fmt(hi)+(pve?'':'<br>遠距離 '+fmt(lo*.7)+'～'+fmt(hi*.7))+'<br><small>每次終結另估，未併入總傷害。影模仿與重置冷卻未自動增加次數。</small></p>'
}
function charged(name){return d.hero.job==='碎夢'&&(name==='無盡·絕'||name==='無盡·閃')}
function chargeBrief(name){
 if(d.hero.job==='碎夢'&&name==='入夢之光')return '<div class="moveBrief"><div>群體／強化<b>冷卻 14.55 秒</b></div><p>圓形範圍半徑 10，對命中目標附加 5 秒持續傷害。</p><small>首擊 165%，化境持續傷害 5 秒合計 346.5%。</small></div>'
 if(!charged(name))return ''
 const slash=name==='無盡·絕'
 return '<div class="moveBrief"><div>'+(slash?'群體／遠程<b>冷卻 0 秒':'單體／強化／位移<b>冷卻 0.2 秒')+'</b></div><div>充能 '+(slash?'7 秒／次 · 上限 3 次':'6 秒／次 · 上限 2 次')+'<b>每次千一 −2 秒</b></div>'+
 (slash?'<div class="ruinRates" style="grid-template-columns:repeat(3,1fr)">'+drawRates.map((v,i)=>'<span>第 '+(i+1)+' 次拔刀<br><b>'+v+'%</b></span>').join('')+'</div><p>對目標區域造成傷害，命中獲得 1 個無盡刃。鎖魂視為特殊的無盡·絕傷害。</p><small>進階 · 逐風 +10%　化境 · 穿雲 +6%<br>試算合計增傷 16%，攻擊與元素採相同倍率。</small>':
 '<p>向指定方向衝刺，戰鬥中獲得 1 個無盡刃。<br><b>逐夢</b>　5 秒內移速 +35%，連擊不中斷。每疾跑 2 秒提升一夢千一層數，最高至「夢」。</p><div>自身減傷<b>20% ／ 5 秒，出招後移除</b></div><p><b>進階 · 歸雲</b>　自身移速 +10%，目標移速 −20%，持續 0.5 秒。<br><b>化境 · 疾風</b>　移速提升的持續時間 +20%。</p>')+'</div>'
}
function veilBrief(){
 return '<div class="moveBrief"><div>持續 · 格擋 · 僅對玩家生效<b>冷卻 3.88 秒</b></div>'+
 '<div>影遁上限<b>15 秒 · 每秒消耗 15 點極意</b></div>'+
 '<div>格擋比例<b>50%</b></div><div>流派抵禦<b>45%</b></div><div>遠程抗性<b>40%</b></div><div>輕功回復速度<b>+100%</b></div>'+
 '<p>再次施放可切換虛實。影遁期間無法攻擊，主動施放技能會解除影遁。<b>流派抵禦與遠程抗性</b>在解除後保留 2 秒。</p>'+
 '<p><b>疾風</b>　裝配後極意增長 +1 點／秒，不會自動進入極意狀態。極意較低時關閉影遁，回復 10 點極意。</p>'+
 '<p><b>斬縛</b>　使用時解除自身定身。<br><b>無盡</b>　影遁中受擊可獲得無盡刃，最短間隔 1 秒。</p></div>'
}
let veilSeconds=5
function veilReport(){
 return '<section><h3>影遁 · 極意消耗</h3><label>維持時間<select id="veilSeconds">'+array(15,i=>'<option value="'+(i+1)+'" '+(i+1===veilSeconds?'selected':'')+'>'+(i+1)+' 秒</option>').join('')+'</select></label>'+
 '<div class="two">'+metric('消耗極意',veilSeconds*15+' 點')+metric('抵禦與遠抗結束','第 '+(veilSeconds+2)+' 秒')+'</div><p>從開啟影遁起算。消耗不扣除自然增長或低極意關閉時的回復。影遁無直接傷害，防護效果不計入常駐面板。</p></section>'
}
function soulBrief(n,i){
 if(!isSoul(n))return ''
 const ready=soulTalent(2),mirror=soulTalent(3)
 const pair=i===undefined?'':'<div class="branchPair">'+soulNames.map((name,j)=>'<button data-act="soul:'+i+':'+j+'" aria-pressed="'+(n===name)+'" '+(j&&!ready?'disabled':'')+'>'+(sojPics.get('技能',name,d.hero.job)||'<img alt="" src="'+slotArt[skillArt[name]]+'">')+name+(j&&!ready?' 🔒':'')+'</button>').join('')+'</div>'
 if(n===soulNames[1])return pair+veilBrief()
 const preview=!ready?fold('預覽影攝魂·遁（未解鎖）',veilBrief()+skillStatus(soulNames[1]),'veilPreview'):''
 const p=orbitData()
 return pair+preview+'<div class="moveBrief"><div>持續 · 召喚 · 重創<b>冷卻 0.97 秒</b></div><p>在 14 距離內的單體目標處召喚 1 個影，生成時對周圍敵人造成傷害並附加重創。</p><div>召喚傷害<b>150%</b></div><div>重創<b>35% ／ 5 秒</b></div><div>影繼承屬性<b>'+(mirror?'65% · 反照':'45%')+'</b></div><div>影存在時間<b>'+(mirror?'戰鬥中持續至戰鬥結束':'22 秒')+'</b></div><p><b>可模仿</b>　'+goldSkills('碎影、百裂千擊、荊軻現匕、荊軻三現、荊軻·影絕、月輪、無盡·絕')+'</p><small>千擊 · 冷卻 −2 秒。<br>精通 · 破盾 +60、內外氣盾 +120。全職業免裝配，沿用基礎面板。</small></div>'+
 [['極影協襲',p.lv===2,2,'施放後殘影同步行動，傷害 +5%、減傷 20%。優先由無盡·滅或無盡·寂滅觸發。'],['影刃',p.ranks.中03,1,'影造成的流派技能傷害 +4%。']].map(([k,on,lv,desc])=>'<div class="skillState '+(on?'lit':'locked')+'"><div><b>✧ '+k+'</b><span>'+(on?'已啟用':'未啟用')+' · '+lv+' 級</span></div><p>'+desc+'</p></div>').join('')
}
function soulReport(a,t,pve,m){
 if(m.name!==soulNames[0]||d.hero.job!=='碎夢')return ''
 const pct=a.通用進階?.[3]?65:45,blade=!!orbitData().ranks.中03
 const shadow={...a}
 for(const k of scaledAttacks)shadow[k]*=pct/100
 const preview=(name,drawIndex=0)=>{
  const v=dreamForm(name)
  return fmt(hit(shadow,t,pve,{...move(name),...dreamParams(v,!pve),drawIndex},d.calc,false).avg*(blade?1.04:1))
 }
 return fold('影模仿 · 單次期望傷害','<div class="moveBrief">'+['碎影','百裂千擊','荊軻現匕','荊軻三現','荊軻·影絕','月輪','無盡·絕'].map(n=>'<div>'+n+(n==='月輪'?'（月起）':'')+'<b>'+(n==='無盡·絕'?[0,1,2].map(i=>preview(n,i)).join(' ／ '):preview(n))+'</b></div>').join('')+'<small>推估基礎傷害不隨繼承比例縮放。僅將攻擊與元素攻擊按 '+pct+'% 繼承，其他屬性沿用角色面板。'+(blade?'已計影刃 +4%。':'')+'無盡·絕依拔刀順序列出。模仿次數與極影覆蓋率未知，未併入總傷害。</small></div>','soulCopy')
}
function params(p){return '<div class="two">'+field(p+'.rate','攻擊倍率 %')+field(p+'.flat','固定傷害')+field(p+'.elem','元素倍率 %')+field(p+'.hits','每次段數')+'</div>'}
function ring(n,x){return '<div class="ring" style="--p:'+(100*x)+'%"><div>'+pct(x)+'<small>'+n+'</small></div></div>'}
const duration=240
const lifeAt=s=>100*(duration-Math.max(0,Math.min(duration,s)))/duration
function casts(m,a=total()){
 const interval=m.interval*(1-(schoolMove(m)?a['流派技能冷卻縮減%']||0:0)/100)
 const auto=m.interval>0,first=auto?Math.max(0,m.first):0
 const before=t=>auto?Math.max(0,Math.ceil((t-first)/Math.max(.001,interval)-1e-9)):Math.ceil(t*Math.max(0,Math.trunc(m.count))/duration)
 const count=before(duration)
 let affected=0,firstAffected=0
 if(m.hpBonus&&m.hpWhen!=='停用'){
  for(let sec=0;sec<duration;sec++){
   const hp=lifeAt(sec),limit=m.hpLimit
   const on={'低於':hp<limit,'不高於':hp<=limit,'高於':hp>limit,'不低於':hp>=limit}
   if(on[m.hpWhen]===true){if(!affected)firstAffected=before(sec);affected+=before(sec+1)-before(sec)}
  }
 }
 return charged(m.name)&&m.name==='無盡·絕'?{count,affected,firstAffected}:{count,affected}
}
function conditions(p,i){
 if(path(p).name==='其餘傷害'&&path(p).ref)return ''
 return fold('施放間隔與血量條件','<div class="two">'+field(p+'.interval','間隔秒數（0 為手填）')+field(p+'.first','首次施放秒數（自動）')+field(p+'.hpWhen','木樁氣血',['停用','低於','不高於','高於','不低於'])+field(p+'.hpLimit','氣血門檻 %')+field(p+'.hpBonus','傷害變化 %（可負）')+'</div><p>以施放當秒起始氣血判定整招。增傷 20% 填 20，減傷 20% 填 −20。各招獨立計算，已包含在參照傷害中的效果請勿重複設定。</p>','condition'+i)
}
function effectReport(r){
 return (r.north&&r.north!==1?'<p>本招'+northText(r.north)+'</p>':'')+(r.neck?'<p>項鍊 · 本招傷害 +'+r.neck+'%</p>':'')+(r.shoe?'<p>鞋子 · 首領克制 +'+r.shoe+'%（按副本增傷估算）</p>':'')+(r.bai?'<p>百鍊 · '+r.bai+'（克制百分比估算增傷，抵禦百分比估算減傷）</p>':'')+(r.pierce?'<p>斷義 · 對首領破防 +'+fmt(r.pierce)+'</p>':'')+(r.ignore?'<p>蒼離 · 對首領忽視元素抗性 +'+fmt(r.ignore)+'</p>':'')+(r.arena?'<p>'+r.arena.join('、')+' · 對該目標傷害 +'+5*r.arena.length+'%'+(r.arena.length>1?'（兩項加成按相加估算）':'')+'</p>':'')+(r.lion?'<p>喝彩 · 估算觸發一次，首領克制 +200 按 5 秒覆蓋率計入。</p>':'')+(r.teamResist?'<p>首領抵禦合計 +'+r.teamResist+'%（不影響輸出）</p>':'')+(r.cyclePct?'<p>其他首領克制 +'+percent(r.cyclePct)+'（按副本增傷估算）</p>':'')+(r.converted?'<p>定瀾 · 溢出命中轉為會心 +'+fmt(r.converted)+'</p>':'')+(r.mirror?'<p>藏機 · 以朱顏狀態王熙鳳試算，傷害 +5%</p>':'')
}
