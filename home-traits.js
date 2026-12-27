function traitRows(row){
 const h=d.hero,splitMode=h.traitSplit
 const mode=(v,label)=>'<button type="button" data-act="traitMode:'+(v?1:0)+'" aria-pressed="'+(v===splitMode)+'">'+label+'</button>'
 const limits=Object.entries(traitLimits).map(([g,max])=>{
  const count=traitCount(h,g)
  return '<span style="white-space:nowrap;'+(count===max?'color:#f4d492':'')+'">'+g+' '+count+'/'+max+(count===max?' 已滿':'')+'</span>'
 }).join('　')
 const spare=h.traitSpare.length?'<details><summary>保留的特質（未生效） · '+h.traitSpare.length+'</summary>'+h.traitSpare.map((v,j)=>{
  const i=h.load.特質.findIndex((x,k)=>!x.name&&traitAvailable(h,k,v.name))
  return '<p>'+esc(v.name||'舊詞條')+'　'+esc(v.mods.map(m=>m.key+' '+m.val).join('、'))+(i>=0?btn('放入空格','traitRestore:'+j):'')+'</p>'
 }).join('')+'</details>':''
 return '<style>.trait133{width:100%;max-width:650px;margin:auto;container-type:inline-size}.trait133 .loadRow{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));width:100%;gap:3px;align-items:center;margin:10px auto}.trait133 .top133{display:grid;grid-template-columns:1fr 1fr .78fr 1.56fr;align-items:center;gap:3px}.trait133 .top133 .loadRow{grid-template-columns:1fr}.trait133 .top133 .dual133 .loadRow{grid-template-columns:1fr 1fr}.trait133 .loadCell{width:100%!important;min-width:0;max-width:none;min-height:0;padding:2px 0;display:flex;flex-direction:column;align-items:center;gap:4px;height:auto}.trait133 .loadCell>i{width:var(--disc)!important;height:var(--disc)!important;flex:none}.trait133{--disc:clamp(29px,11cqw,55px)}.trait133 .big133{--disc:clamp(40px,17cqw,78px)}.trait133 .small133{--disc:clamp(24px,9cqw,40px)}.trait133 .loadCell small{min-height:1.3em;display:block;position:static;transform:none;font-size:clamp(10px,2.8cqw,13px);line-height:1.3;max-width:100%;white-space:normal;overflow-wrap:anywhere}.trait133 .pin133 small{color:#f4d492}.trait133 .swap133{border:1px dashed #70c4b477;border-radius:14px;background:#70c4b409}.trait133 .bar133{display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap;font-size:12px}.trait133 .bar133 button{font-size:12px;padding:6px 9px}.trait133 .bar133 button[aria-pressed=true]{background:#a7e5d6;color:#102e2b}.trait133 .lower133{border-top:1px solid #79c6ba38;padding-top:8px}.trait133 .lower133 .loadCell:first-child{position:relative}.trait133 .guard142{position:absolute;z-index:2;top:calc(var(--disc)*.69);left:calc(50% + var(--disc)*.19);background:#b8e5ff;color:#133656;border:1px solid #537a93;box-shadow:0 1px 4px #091827;border-radius:50% 50% 55% 55%;font:bold clamp(10px,2.6cqw,13px)/1.4 system-ui;width:1.48em;text-align:center;pointer-events:none}.trait133 .loadCell.filled>i.petal{background:center/100% 100% no-repeat url("'+slotArt.flower+'")}.trait133 .loadCell.filled>i.petal>:is(.sojImage,img){clip-path:inherit;transform:scale(.88)}</style>'+
 '<div class="trait133"><div class="bar133"><span>金字為職業固定格 · 潛學最多兩個</span><div>'+mode(false,'大特質')+mode(true,'特質')+'</div></div>'+
 '<div class="top133"><div class="big133 pin133">'+row(0,1)+'</div><div class="big133">'+row(1,1)+'</div><div class="small133 pin133">'+row(2,1)+'</div><div class="swap133 '+(splitMode?'dual133':'big133')+'">'+row(9,splitMode?2:1)+'</div></div>'+
 '<div class="lower133"><div class="bar133"><span>特質裝配</span><span>'+limits+'</span></div>'+row(3,6)+'</div>'+seasonBranch()+spare+'</div>'
}
function traitEditor(i){
 const q='hero.load.特質.'+i,x=path(q),locked=lockedTrait(i)
 if(i===3&&!x.name)return '<div class="emptyIntro">此格只能裝配防禦特質。</div>'
 if(!x.name)return '<div class="emptyIntro">點選上方特質即可裝備。</div>'
 const title='<div class="pickLine"><strong>'+esc(x.name)+'</strong>'+(locked?'<small>職業專屬 · 固定</small>':btn('卸下','traitClear:'+i))+'</div>'
 if(i===0&&!majorTraits[d.hero.job])return title+'<p>本職專屬大特質待補，未套用潛學效果。</p>'
 if(i===2&&!fixedSmall[d.hero.job])return title+'<p>專屬小特質名稱待確認，暫不計入效果。</p>'
 const detail=(studyOwner(x.name)?'<p>'+studyOwner(x.name)+' · 潛學大特質</p>':'')+suTraitSettings(x.name)+training.slot('特質',x.name,i)+training.shortcut('特質',i,x.name)+sojPics.header('特質',x.name)
 return '<div class="skillBrief">'+title+detail+'</div><div data-trait-talent="'+esc(x.name)+'">'+skillStatus(x.name)+'</div>'

}
function traitView(){return cellGrid('特質')}

function handleTraitAction(act,i){
 if(act==='traitMode'){
  switchTraitMode(d.hero,i===1);openCell.特質=-1;render();save();return
 }
 if(act==='traitClear'){
  const x=d.hero.load.特質[i]
  if(!x||lockedTrait(i))return
  if(x.mods.length)d.hero.traitSpare.push(x)
  d.hero.load.特質[i]=item();render();save();return
 }
 if(act==='traitRestore'){
  const h=d.hero,v=h.traitSpare[i]
  if(!v)return
  const slot=h.load.特質.findIndex((x,j)=>!x.name&&traitAvailable(h,j,v.name))
  if(slot<0)return
  h.load.特質[slot]=h.traitSpare.splice(i,1)[0];h.load.特質[slot].off=false
  openCell.特質=slot;render();save();return
 }
}

function suTraitSettings(n){
 if(d.hero.job==='碎夢'&&n==='夢燼千一'){
  const a=total(),bonus=dreamBonus(a),m=dreamStrike(),x=skillParts(a,m)
  const value=x.growth?'面板推估':'僅計倍率'
  return '<div class="moveBrief"><div>千一 · '+x.level+' 級'+value+'<b>'+fmt(x.panel)+' 外功金傷害</b></div>'+
   '<div>白刃夢極 · 外功與全元素攻擊<b>各 +'+bonus['×攻擊']+'%／12 秒</b></div>'+
   (bonus['首領克制%']?'<div>煥極已解鎖 · 首領克制<b>+3%</b></div>':'')+
   '<small>千一按目前均攻與金攻試算。固定值依技能校正模式推估，截圖傷害僅供對照。白刃夢極及歸刃可在入戰屬性查看。</small></div>'
 }
 if(d.hero.job==='碎夢'&&n==='極意'){
  const x=dreamFocus(d.hero)
  return '<div class="moveBrief"><div>從 0 蓄滿 · 每秒 '+x.growth+' 點<b>約 '+x.charge+' 秒</b></div>'+
   (x.veil?'<p>已裝配影攝魂·遁，增長額外 +1 點／秒，不會自動進入極意。</p>':'')+
   field('hero.dreamRestores','極意期間有效的千一回復次數',Array.from({length:100},(_,i)=>String(i)))+
   '<div>滿值起算 · 極意持續時間<b>'+x.seconds+' 秒</b></div><small>只計入耗盡前且未溢出的回復。極意期間按每秒消耗 10 點估算。燕迴風的 20% 減傷僅限施展時，與靈勁分列。</small></div>'
 }
 if(Object.hasOwn(schoolGrowthRules,n))return schoolSettings(n,d.hero)
 const h=d.hero
 const select=(label,key,opts)=>'<label>'+label+' <select data-path="hero.'+key+'">'+opts.map(v=>'<option'+(h[key]===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'
 if(n==='孤鴻影'&&h.job==='碎夢'){
  const a=total(),gain=shadowBonus(a.身法)
  const result=h.suFair==='公平模式'?'公平模式不生效，會心與格擋均不加成。':
   '身法 '+Number(a.身法.toFixed(1))+' · 會心 +'+Number(gain.會心.toFixed(1))+'，內外功格擋各 +'+Number(gain.格擋.toFixed(1))
  return select('試算模式','suFair',['一般模式','公平模式','比武大會'])+'<p>'+result+'</p>'
 }
 if(n==='守朔壁立'){
  const b=shuoBonus(h)
  const field=(label,key,auto)=>'<label>'+label+' <input style="width:8em" type="number" min="0" step="1" inputmode="numeric" data-path="hero.'+key+'" value="'+(shuoInput(h[key])??'')+'" placeholder="'+auto+'"></label>'
  return '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">'+select('試算模式','suFair',['一般模式','公平模式','比武大會'])+
   field('版本最高總和','shuoMax','暫估 '+b.estimate)+field('身上等階總和','shuoWorn',b.unknown?'待補':'自動 '+b.worn)+'</div>'+
   '<p data-shuo-result aria-live="polite">'+shuoSummary(h)+'</p>'+
   '<small>留空時，版本最高總和暫依各部位收錄的最高階估算，身上總和隨裝備更新，空格計 0。手填後清空即可恢復自動計算。</small>'
 }
 const jiang=jiangSettings(n,h)
 if(jiang)return jiang
 if(h.job!=='素問')return ''
 if(n==='聖心天沐')return select('氣血','suHP',['高於 70%','70% 以下'])+'<p>覺醒 · '+(orbitData().lv<1?'尚未點亮武韻中01':suAwake()?'已生效，兩項各 +1500':'氣血未高於 70%')+'</p>'
 if(n==='惜花'){
  const x=flowerGrowth(h.suFlower),levels=Array.from({length:100},(_,i)=>(i+1)+' 級')
  const fmt=r=>'氣盾 +'+r.flat+'，既有氣盾 +'+r.pct.toFixed(1)+'%'+(r.verified?'（截圖）':'（推估）')
  const rows=levels.map(v=>{
   const r=flowerGrowth(v)
   return '<tr'+(r.level===x.level?' style="background:#21514e;color:white"':'')+'><td>'+r.level+'</td><td>+'+r.flat+'</td><td>+'+r.pct.toFixed(1)+'%</td><td>'+(r.verified?'截圖':'推估')+'</td></tr>'
  }).join('')
  return select('惜花等級','suFlower',levels)+'<p><strong>'+fmt(x)+'</strong></p>'+
   (x.level<100?'<p>下一級 · '+fmt(flowerGrowth(x.level+1))+'</p>':'')+
   '<details><summary>惜花成長表 · 1～100 級</summary><p>53、54 級為實測截圖。固定值以 53 級 930 為基準，每級 +40，最低為 0。比例參考素問 916500，15 級起上限 6%。100 級為試算範圍。</p>'+
   '<div style="max-height:18rem;overflow:auto"><table style="width:100%;text-align:center"><thead style="position:sticky;top:0;background:#173344;color:white"><tr><th>等級</th><th>固定氣盾</th><th>比例</th><th>來源</th></tr></thead><tbody>'+rows+'</tbody></table></div></details>'
 }
 if(n==='清輝抱玉')return select('試算模式','suFair',['一般模式','公平模式','比武大會'])
 if(n==='素心')return '<p>攜帶治療技能 '+suHealingCount(h)+' 招，治療提升 '+[0,5,10,15,20,30][suHealingCount(h)]+'%</p>'
 return ''
}

function schoolSettings(n,h){
 const rule=schoolGrowthRules[n],key='等級'+n,x=schoolGrowth(n,h[key])
 const rows=Array.from({length:100},(_,i)=>schoolGrowth(n,i+1))
 const values=r=>[...(rule.step?['+'+r.flat]:[]),rule.pct?'+'+r.pct.toFixed(1)+'%':'攻速 +5%']
 const describe=r=>rule.stat+' '+values(r).join('、')+(n==='烈焰槍'?'，持續 10 秒':'')
 return '<label>'+n+'等級 <select data-path="hero.'+key+'">'+rows.map(r=>'<option'+(r.level===x.level?' selected':'')+'>'+r.level+' 級</option>').join('')+'</select></label>'+
 '<p><strong>'+describe(x)+'</strong></p>'+(x.level<100?'<p>下一級 · '+describe(rows[x.level])+'</p>':'')+
 (n==='刀意'?'<p>試算順序（待實測）先計孤鴻影，再依當時會心計算比例加成，最後加上固定值。'+(x.shot?'':'本級固定值為推估。')+'</p>':'')+
 '<details><summary>'+n+'成長表 · 1～100 級</summary><p>'+rule.ratio+(rule.step?' 固定值以 54 級 '+rule.base+' 為基準，每級 +'+rule.step+'，最低 0。':'')+' 100 級為試算範圍。</p>'+
 '<div style="max-height:18rem;overflow:auto"><table style="width:100%;text-align:center"><thead style="position:sticky;top:0;background:#173344;color:white"><tr><th>等級</th>'+(rule.step?'<th>固定'+rule.stat+'</th>':'')+'<th>'+(rule.pct?'比例':'攻速')+'</th><th>'+(rule.step?'固定值來源':'來源')+'</th></tr></thead><tbody>'+
 rows.map(r=>'<tr'+(r.level===x.level?' style="background:#21514e;color:white"':'')+'><td>'+r.level+'</td><td>'+values(r).join('</td><td>')+'</td><td>'+(r.shot?'截圖':rule.step?'推估':'檔案')+'</td></tr>').join('')+'</tbody></table></div></details>'
}

function seasonBranch(){
 const h=d.hero,o=seasonOverflow(total(),target(),d.calc,h)
 const fields=Object.keys(yiCeDefaults)
 const rate=k=>h[k]===yiCeDefaults[k]?+h[k].toFixed(6):h[k]
 return '<section style="padding:9px 4px;border-top:1px solid #79c6ba38;margin-top:8px"><div style="display:flex;gap:8px;align-items:center"><img width="34" height="34" style="border-radius:50%" alt="" src="data:image/webp;base64,'+suTraitArt.弈策制變+'"><strong>弈策制變</strong><small>副本 · 不占格</small><select style="margin-left:auto;width:auto" aria-label="弈策制變分支" data-path="hero.弈策制變"><option'+(o?' selected':'')+'>開啟</option><option'+(!o?' selected':'')+'>關閉</option></select></div>'+
 '<details><summary>'+(o?'首領轉換試算 · 比例暫估':'已關閉命中與會心轉換')+'</summary><p>攻擊首領時，溢出命中與會心率超過 65% 的部分可轉為攻擊或元素攻擊。只影響此擊傷害，不改角色面板。</p>'+
 (o?'<p>目前木樁 · 溢出命中 '+o.hit.toFixed(1)+' 點，超過門檻的會心約 '+o.crit.toFixed(1)+' 點。</p><p>每點換算值先按等戰力推估，尚未實測。每招只轉入均攻或該招元素攻擊較高的一項，同值時轉入攻擊。輸入 0 可停用該項。</p><div class="grid">'+fields.map(k=>'<label>'+k.replace('轉元素','轉元素攻擊')+'<input type="number" min="0" step="any" data-path="hero.'+k+'" value="'+rate(k)+'"></label>').join('')+'</div>':'')+'</details></section>'
}

function shuoSummary(h){
 const b=shuoBonus(h)
 if(b.fair)return '公平模式不生效 · 防禦 +0，全元素抗性 +0'
 if(b.current===null)return '有 '+b.unknown+' 件裝備缺少等階，請填入身上等階總和。暫不加算。'
 const top=(shuoInput(h.shuoMax)===null?'暫估最高 ':'最高 ')+b.ceiling
 const now=(shuoInput(h.shuoWorn)===null?'身上 '+b.current+(b.empty?'（空 '+b.empty+' 格）':''):'手填 '+b.current)
 const next=b.stacks===17?'已達上限':'距下一層還差 '+(6-b.gap%6+Math.max(0,b.current-b.ceiling))+' 點'
 return top+' · '+now+' · 差 '+b.gap+' 點（'+b.stacks+' / 17 層） · '+next+'。防禦 +'+b.defense+'，全元素抗性 +'+b.resist
}
document.addEventListener('input',e=>{
 if(!['hero.shuoMax','hero.shuoWorn'].includes(e.target.dataset?.path))return
 const out=document.querySelector('[data-shuo-result]')
 if(out)out.textContent=shuoSummary(d.hero)
})

function jiangSettings(n,h){
 const r=jiangEffects(h).get(traitKey(n))
 if(!r)return ''
 const j=readJiang(h.jianghu),heal=h.job==='素問'&&h.suMode==='素心'
 const toggle=(k,text)=>'<label><span>'+text+'</span><input type="checkbox" role="switch" data-jiang="'+k+'"'+(j[k]?' checked':'')+'></label>'
 const disciple=k=>toggle(k,'是否為'+k+'弟子'),adv=k=>toggle(k,'進階效果 · '+k)
 let rows='',tip='',example=''
 const sampleField=(k,title)=>'<label><span>'+title+'</span><input type="number" inputmode="numeric" min="0" max="1000000000" step="1" data-jiang-sample="'+k+'" value="'+j[k]+'" style="width:8em;max-width:48%"></label>'
 const trial=fields=>'<details open class="trial149"><summary>單次試算</summary>'+fields+'<div data-jiang-example="'+esc(n)+'" aria-live="polite">'+esc(jiangExample(n,j,total().氣血上限))+'</div></details>'
 switch(traitKey(n)){
  case '絕聖棄智':
   rows=disciple('無念門')+adv('淡然')
   tip='預設對手為男性玩家。受擊試算採降攻已觸發的 12 秒，不計入冷卻空窗。'
   break
  case '絕凡棄塵':
   rows=disciple('無念門')
   tip='預設對手為女性玩家。受擊試算採降攻已觸發的 12 秒，不計入冷卻空窗。'
   break
  case '重生之喵':
   rows=disciple('宅宅門')+field('hero.jianghu.敵方人數','周圍敵方玩家',nearbyJiang)+field('hero.jianghu.附近宅喵','周圍宅宅喵',nearbyCats)
   tip='流派克制與抵禦暫按常駐計算。宅宅喵僅攻擊敵對玩家，原始傷害為範例值，未計入角色或木樁傷害。'
   example=trial(sampleField('宅喵傷害','宅宅喵原始單次傷害'))
   break
  case '奇想天開':
   rows=disciple('宅宅門')
   tip='已連動百家技能。心鋒新增攻擊可獨立選算，傷害依面板推估。一笑人間掌冷卻由 20 秒縮至 16 秒。'
   break
  case '聲聲慢':
   rows=disciple('蓮花樓')+toggle('聲慢無拘','進階效果 · 無拘')
   tip='冰凍和定身只縮短持續時間，不會被驅散。'+(r.speed?'移速加成可在入戰屬性查看。':'')
   break
  case '孤身破陣':
   rows=field('hero.jianghu.敵方人數','周圍敵方玩家',nearbyJiang)+toggle('破陣無拘','進階效果 · 無拘')
   tip='每人多 0.5%，6 人達到上限。已計入詳細屬性及對玩家的承傷試算。'
   break
  case '雲中夢隱':
   rows=toggle('夢隱無拘','進階效果 · 無拘')
   tip='只在格擋成功後判定。化影另擋一次怪物高傷，幫會聯賽與領地戰不適用。'
   example=trial(sampleField('格擋承傷','普通格擋後承傷'))
   break
  case '大道無為':
   rows=disciple('逍遙門')+toggle('大道淡然','進階效果 · 淡然')
   tip='一鍵連招可充能。僅試算符合條件的怪物攻擊，每次消耗 1 層。'
   example=trial(sampleField('怪物承傷','減傷前單次承傷'))
   break
  case '時雨茁芽':
   tip='下方只試算單人、雙人副本。遊俠增傷不計入玩家本人的木樁輸出。'
   example=trial(sampleField('副本承傷','自身原始承傷')+sampleField('遊俠傷害','遊俠原始傷害'))
   break
  case '混元一氣':
   rows=disciple('平天門')+adv('武道')
   tip='限時攻防計入「入戰屬性」。平天門技能成功反制可再減 2 秒剩餘冷卻，未自動增加施放次數。'
   break
  case '素心濟塵':
   rows=toggle('濟塵無拘','進階效果 · 無拘')
   if(r.suxin){
    const x=suxinJiang(total(),j.濟塵無拘)
    r.note='治療強度 +'+x.value+'  ·  首領克制 '+x.boss+' 組'+(j.濟塵無拘?'，命中 '+x.hit+' 組':'')
   }
   tip='每 60 點首領克制、進階後每 20 點命中各算一組。每組 +8，合計最多 99 組。'
   break
  case '背水飲刀':
   rows=field('hero.suFair','試算模式',['一般模式','公平模式','比武大會']).replace('>公平模式</option>','>公平競技</option>')
   if(h.suFair==='公平模式'||h.suFair==='比武大會')rows+='<label>被擊敗的隊友人數<input type="number" inputmode="numeric" min="0" step="1" data-fallen-count style="width:6em" value="'+j.被擊敗隊友+'"></label>'
   rows+=toggle('飲刀無拘','進階效果 · 無拘')
   tip='一般模式只計 2% 增傷。公平競技每人加 6%，比武大會每人加 3%。進階後另獲等量減傷。'
   break
  case '金鼓博徒':
   rows=toggle('金鼓無拘','進階效果 · 無拘')
   tip='入戰屬性預設計入段位及擊敗加成，流派克制與抵禦各 +5.5%。僅判定成功時各 +5%。無拘暫按增加 30 個百分點。'
   break
  case '縛虎屠龍':
   rows=field('hero.jianghu.戰力差','戰力差',jiangGaps)+disciple('丐幫')+adv('降龍')
   tip=(heal?'預設治療低戰力目標。':'預設攻擊高戰力玩家。')+'依差距線性估算，15% 以上請選 15%。降龍暫按門檻從 15% 降至 12% 計算。'
   break
  case '躍龍門·善':case '躍龍門·惡':
   rows=disciple('龍門客棧')+adv('飛甲')
   tip='預設目標'+(n.endsWith('善')?'已':'未')+'被通緝。飛甲可少扣 1 個百分點的雙防。'
   break
  case '一線牽':
   rows=disciple('相思門')+adv('共赴')
   tip='預設與好友度大於 3000 的好友組隊。攻擊提升 6%，弟子再加 1%，共赴另加 30 點。'
 }
 return '<style>.jh147 .trial149{margin-top:10px;padding:8px 10px;background:#0c24374d;border-radius:8px}.trial149 summary{cursor:pointer}.trial149 [data-jiang-example]{color:#ade7db;line-height:1.65;margin-top:5px}.jh147{margin:10px 0;padding:10px 12px;border:1px solid #668c9566;border-radius:10px;background:#112c384d}.jh147 label{display:flex;flex-direction:row;justify-content:space-between;align-items:center;gap:8px;min-height:42px;margin:0;color:inherit;cursor:pointer}.jh147 select{width:auto}.jh147 input[role=switch]{appearance:none;position:relative;flex:none;width:42px;height:24px;margin:0;border-radius:14px;border:1px solid #82969d;background:#31424e;cursor:pointer}.jh147 input:checked{background:#16766c;border-color:#75dec7}.jh147 input:before{content:"";position:absolute;top:3px;left:3px;background:#e9f3f6;width:16px;height:16px;border-radius:50%}.jh147 input:checked:before{left:21px}.jh147 input:focus-visible{outline:2px solid #ffd885;outline-offset:3px}.jh147 p{border-top:1px solid #668c9566;padding-top:9px;margin:5px 0;color:#f5d79a}</style>'+
 '<div class="jh147" role="group" aria-label="江湖特質條件">'+rows+'<p role="status">'+esc(r.note)+'</p>'+(r.conflict?'':'<small>'+tip+'</small>')+example+'</div>'
}
document.addEventListener('input',e=>{
 const el=e.target
 if(jiangSamples.includes(el.dataset?.jiangSample)){
  d.hero.jianghu[el.dataset.jiangSample]=jiangCount(Math.trunc(el.valueAsNumber))
  updateJiangExamples(total());save();return
 }
 if(!el.hasAttribute?.('data-fallen-count'))return
 d.hero.jianghu.被擊敗隊友=jiangCount(Math.trunc(el.valueAsNumber))
 const r=jiangEffects(d.hero).get('背水飲刀')
 if(r)el.closest('.jh147').querySelector('[role=status]').textContent=r.note
 refresh();save()
})
document.addEventListener('change',e=>{
 if(jiangSamples.includes(e.target.dataset?.jiangSample)){
  e.target.value=d.hero.jianghu[e.target.dataset.jiangSample]
  return
 }
 if(e.target.hasAttribute?.('data-fallen-count')){
  e.target.value=d.hero.jianghu.被擊敗隊友
  return
 }
 const key=e.target.dataset?.jiang
 if(!Object.hasOwn(jiangDefaults,key)||typeof jiangDefaults[key]!=='boolean')return
 d.hero.jianghu[key]=e.target.checked
 render();save()
 document.querySelector('[data-jiang="'+key+'"]')?.focus({preventScroll:true})
})

function updateJiangExamples(a){
 for(const box of document.querySelectorAll('[data-jiang-example]')){
  box.textContent=jiangExample(box.dataset.jiangExample,d.hero.jianghu,a.氣血上限)
 }
}
