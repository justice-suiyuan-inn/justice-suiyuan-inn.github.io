function craftSection(){
 return activeCraftIds(d.hero.job).map(craftView).join('')
}
function craftStatsDisplay(id,manual){
 const c=d.hero.workshop[id]
 if(!Object.keys(c.legacyPair||{}).length)return manual
 return c.rolls
}
function craftPreview(id='weapon'){
 const {art,q,kind,fixed,manual}=craftStats(d.hero.workshop[id],d.hero.job,id)
 const line=o=>Object.entries(o).filter(([,v])=>v).map(([k,v])=>k.endsWith('%')?k.slice(0,-1)+' +'+fmt(v)+'%':k+' +'+fmt(v)).join('、')||'無'
 return '<div class="stageResult"><strong>手填加成 · '+shopLabel(craftSlots[id].slot)+'</strong><br>'+line(craftStatsDisplay(id,manual))+Object.entries(d.hero.workshop[id].legacyPair||{}).map(([k,v])=>'<br><small>舊檔'+k+'仍保留兩個數值 '+v.join('／')+'，編輯後共用新值。</small>').join('')+'</div>'+
 (art?.skill?'<div class="stageResult"><strong>'+d.hero.job+' · '+art.skill+'及分支</strong><br>技能等級 +'+(5+q)+'、傷害 +'+(2+2*q)+'%'+(art.branches.length?'<br>已對應分支　'+art.branches.join('、'):'')+'</div>':art?'<div class="stageResult"><strong>常駐特技 · '+art.type+'</strong><br>'+line(fixed)+'</div>'+(art.trigger?'<div class="stageResult"><b>觸發效果 · 不計入面板</b><br>'+art.trigger(q)+'</div>':''):'')
}
function qualityList(c,art){
 return craftColors.map((v,j)=>j||art?.blue?'<option value="'+v+'" '+(c.quality===v?'selected':'')+'>'+v+' · '+(j+1)*2000+' 分</option>':'').join('')
}
function refreshCraft(id,el){
 const card=el.closest?.('.weaponLayout')
 const y=el.getBoundingClientRect?.().top
 const c=d.hero.workshop[id]
 if(card&&el.dataset.path?.endsWith('.name')){
  const quality=card.querySelector('select[data-path$=".quality"]')
  const art=craftSlots[id].arts.find(a=>a.name===c.name)
  quality.innerHTML=qualityList(c,art)
  quality.disabled=!art
 }
 if(craftSlots[id].job&&el.tagName==='SELECT'){
  if(!el.isConnected)return
  const selector='[data-path="'+el.dataset.path+'"]'
  render()
  const next=document.querySelector(selector)
  if(next){next.focus({preventScroll:true});window.scrollBy(0,next.getBoundingClientRect().top-y)}
  return
 }
 $('craftPreview'+id).innerHTML=craftPreview(id)
 refresh()
 if(card&&Number.isFinite(y)){
  const delta=el.getBoundingClientRect().top-y
  if(Math.abs(delta)>.5)window.scrollBy({top:delta,behavior:'instant'})
 }
}
function craftView(id){
 const {slot,arts,rolls,note}=craftSlots[id],label=shopLabel(slot)
 const c=d.hero.workshop[id],art=craftSlots[id].arts.find(a=>a.name===c.name),prefix='hero.workshop.'+id+'.'
 const labels=['首領專屬特技','非首領特技']
 const options=labels.map((label,j)=>!arts.some(a=>Number(!!a.blue)===j)?'':'<optgroup label="'+label+'">'+arts.filter(a=>Number(!!a.blue)===j).map(a=>'<option value="'+a.name+'" '+(a===art?'selected':'')+'>'+a.name+(a.skill?' · '+a.skill:'')+'</option>').join('')+'</optgroup>').join('')
 const qualities=qualityList(c,art)
 const fieldName=k=>k
 const inputs=Object.entries(rolls).map(([k,r])=>'<label class="rollRow"><span>'+fieldName(k)+(r&&(!craftSlots[id].job||arts.length)?'<small>普通 '+r[0]+'　強化 '+r[1]+'</small>':'')+'</span><input aria-label="'+label+'打造'+fieldName(k)+'" type="number" min="0" step="1" inputmode="numeric" placeholder="0" data-path="'+prefix+'rolls.'+k+'" value="'+(c.rolls[k]||'')+'"></label>').join('')
 return '<div class="shopCard">'+shopHead(slot)+'<div class="weaponLayout"><div><div class="two"><label>'+(craftSlots[id].job?d.hero.job+' · ':'')+'啟用特技<select '+(arts.length?'':'disabled')+' aria-label="'+label+'啟用特技" data-path="'+prefix+'name"><option value="">'+(arts.length?'未選擇':d.hero.job+'特技待補')+'</option>'+options+'</select></label><label>特技品質<select aria-label="'+label+'特技品質" data-path="'+prefix+'quality" '+(art?'':'disabled')+'>'+qualities+'</select></label></div><div id="craftPreview'+id+'" aria-live="polite">'+craftPreview(id)+'</div></div><div><strong>'+label+'打造額外數值</strong><p>只填黃色加成。切換特技保留手填值。'+note+'</p>'+inputs+'<button data-clear-rolls="'+id+'" aria-label="'+label+'清空手填值">清空手填值</button></div></div></div>'
}

function changeCraft(p,id,el,e){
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
function clearCraftButton(clearCraft,e){
  Object.assign(d.hero.workshop[clearCraft],{rolls:readCraft(null,clearCraft).rolls,legacyPair:{}})
  const button=e.target.closest('[data-clear-rolls]')
  button.closest('.weaponLayout').querySelectorAll('input[data-path]').forEach(input=>input.value='')
  refreshCraft(clearCraft,button);save();return
}
