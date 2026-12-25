function enhancementView(){
 const work=d.hero.workshop
 const cards=[6,0,1,2,3,4,5,7,8,9,10,11].map(stageCard).join('')
 const grid=html=>'<div class="shopGrid">'+html+'</div>'
 return mobile10.boost()+'<div id="enhanceSet">'+enhanceView(work)+'</div><p>從第 3 階開始選擇時，空白的前兩階會自動設為 100%。也可直接套用實測組合。第 6 階計入套裝條件，單件屬性暫算至第 5 階。</p><p>截圖實測與推算值都會加入角色面板。飾品以四組數據反推，其他部位依飾品的各階比例及該部位實測差值推算，合計後取整。12 個欄位均可套用實測組合。換裝保留設定。</p>'+grid(cards)
}
function enhanceView(work){
 const {strength,perfect,score,rows,stats}=enhanceSet(work)
 const progress=(n,label)=>'<div class="setProgress"><span>'+label+'</span><b class="'+(n===12?'met':'')+'">'+n+' / 12 件</b></div>'
 const column=(name,rank,quality)=>'<section><h4>'+name+'<b>'+(rank?rows[rank-1].tier:'未啟動')+'</b></h4>'+rows.map((t,j)=>{
  const live=j<rank
  const effect=quality?Object.entries(t.stats).map(([k,v])=>k+' +'+v).join('　'):'根骨、力量、氣海、耐力、身法各 +8'
  return '<div class="setRow '+(live?'effective':'')+'"><div class="setTitle"><strong>'+t.tier+'</strong><small>評分 +'+(quality?t.points:640)+'</small><b>'+(live?'已啟動':'未達成')+'</b></div>'+
   progress(t.count,'強化等級 +'+t.level)+(quality?progress(t.good,'完美度 '+t.quality+'%'):'')+'<div class="setEffect">'+effect+'</div></div>'
 }).reverse().join('')+'</section>'
 return '<div class="setHeading"><strong>強化套裝</strong><b>套裝評分 +'+score+'</b></div>'+(strength?'<div class="setTotal">累計加成　五維各 +'+stats.力量+(perfect?'　攻擊 +'+stats.攻擊+'　元素攻擊 +'+stats.元素攻擊+'　氣血上限 +'+stats.氣血上限:'')+'</div>':'')+'<div class="setColumns">'+column('全身強化',strength,false)+column('全身完美度',perfect,true)+'</div><p>達標的各階同時啟動，屬性與評分都會累加。每件從第 1 階連續計算，沿用舊加成的部位不計件數。</p>'
}
function stageSummary(i){
 const work=d.hero.workshop,levels=work.stages[i],{bonus,status}=stageInfo(work,i)
 const keys=(stageRates[i]?Object.keys(stageRates[i]):enhanceKeys[i]).join('、').replace('最小攻擊、最大攻擊','攻擊')
 const head=work.legacy[i]?'沿用舊加成':'總完美度 '+sum(levels)+'%'
 const line=bonus?Object.entries(bonus).filter(([,v])=>v).map(([k,v])=>k+' +'+fmt(v)).join('、'):''
 return '<strong>'+head+'</strong>　'+esc(status)+(line?'<br>'+line:'')+(!bonus?'<small>基礎屬性 · '+keys+'</small>':'')
}
function stageCard(i){
 const work=d.hero.workshop,levels=work.stages[i],name=shopLabel(i)
 const choices=[0,100,90,80,70,60,50,40,30,20,10]
 const fields=levels.map((v,j)=>'<label>第 '+(j+1)+' 階<select aria-label="'+name+'第'+(j+1)+'階完美度" data-stage="'+i+'" data-rank="'+j+'">'+choices.map(n=>'<option value="'+n+'" '+(v===n?'selected':'')+'>'+(n?n+'%':'未強化')+'</option>').join('')+'</select></label>').join('')
 const presets=observedStages[i],old=Object.values(work.boosts[i]).some(Boolean)
 const rates=stageRates[i]
 const diff={3:'第 4 階 90% → 100% 時，氣血上限 +504、元素攻擊 +4。',7:'第 5 階 90% → 100% 時，攻擊 +5、會心抗性 +17。',5:'第 3～5 階由 90／80／70% 改為 80／80／80% 時，元素抗性 +5、忽視元素抗性 +4。',4:'第 4 階 60% → 100% 時，元素抗性與忽視元素抗性各 +28。'}[i]
 const detail=rates?'<details id="stageRates'+i+'" class="stageRates"><summary>第 3～5 階每提升 10% 的推算加成</summary>'+(diff?'<p>實測差值　'+diff+'</p>':'')+Object.entries(rates).map(([key,r])=>'<div>'+key+'　'+r.slice(1).map(v=>'+'+Number(v.toFixed(2))).join(' ／ ')+'</div>').join('')+'</details>':''
 const observed=presets?'<div class="fv">'+fileValues.fold('實測黃字 · '+presets.length+' 組',fileValues.table(['第 3～5 階完美度',...Object.keys(presets[0].bonus)],presets.map(r=>[r.levels.slice(2,5).join(' / ')+'%',...Object.values(r.bonus)]))+'<small>前兩階各 100%，第 6 階未強化。只列出強化黃字。</small>')+'</div>':''
 const preset=presets?'<select aria-label="'+name+'實測組合" data-preset="'+i+'"><option value="">套用實測組合</option>'+presets.map((r,j)=>'<option value="'+j+'">'+r.levels.slice(0,5).join(' / ')+'%</option>').join('')+'</select>':''
 return '<div class="shopCard" data-stage-card="'+i+'">'+shopHead(i)+'<div class="stageGrid">'+fields+'</div><div class="stageTools">'+preset+'<button data-clear-stage="'+i+'">清空</button>'+(old?'<button data-old-stage="'+i+'">沿用舊加成</button>':'')+'</div><div class="stageResult" aria-live="polite" id="stageResult'+i+'">'+stageSummary(i)+'</div>'+observed+detail+'</div>'
}
function editStages(i,levels,old=false){
 const work=d.hero.workshop
 work.stages[i]=levels.slice()
 work.legacy[i]=old
 const card=document.querySelector('[data-stage-card="'+i+'"]')
 if(card){
  card.querySelectorAll('[data-rank]').forEach((el,j)=>el.value=levels[j])
  $('stageResult'+i).innerHTML=stageSummary(i)
  $('enhanceSet').innerHTML=enhanceView(work)
 }
 refresh();save()
}
function changeStage(el){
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
}
function clearStageButton(stageAction){
  const {clearStage,oldStage}=stageAction.dataset
  return editStages(Number(clearStage??oldStage),Array(6).fill(0),oldStage!==undefined)
}
