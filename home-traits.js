function traitRows(row){
 const h=d.hero,splitMode=h.traitSplit
 const mode=(v,label)=>'<button type="button" data-act="traitMode:'+(v?1:0)+'" aria-pressed="'+(v===splitMode)+'">'+label+'</button>'
 const spare=h.traitSpare.length?'<details><summary>保留的特質（未生效） · '+h.traitSpare.length+'</summary>'+h.traitSpare.map((v,j)=>{
  const i=h.load.特質.findIndex((x,k)=>!x.name&&traitAvailable(h,k,v.name))
  return '<p>'+esc(v.name||'舊詞條')+'　'+esc(v.mods.map(m=>m.key+' '+m.val).join('、'))+(i>=0?btn('放入空格','traitRestore:'+j):'')+'</p>'
 }).join('')+'</details>':''
 return '<style>.trait133{width:100%;max-width:650px;margin:auto;container-type:inline-size}.trait133 .loadRow{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));width:100%;gap:3px;align-items:center;margin:10px auto}.trait133 .top133{display:grid;grid-template-columns:1fr 1fr .78fr 1.56fr;align-items:center;gap:3px}.trait133 .top133 .loadRow{grid-template-columns:1fr}.trait133 .top133 .dual133 .loadRow{grid-template-columns:1fr 1fr}.trait133 .loadCell{width:100%!important;min-width:0;max-width:none;min-height:0;padding:2px 0;display:flex;flex-direction:column;align-items:center;gap:4px;height:auto}.trait133 .loadCell>i{width:var(--disc)!important;height:var(--disc)!important;flex:none}.trait133{--disc:clamp(29px,11cqw,55px)}.trait133 .big133{--disc:clamp(40px,17cqw,78px)}.trait133 .small133{--disc:clamp(24px,9cqw,40px)}.trait133 .loadCell small{min-height:1.3em;display:block;position:static;transform:none;font-size:clamp(10px,2.8cqw,13px);line-height:1.3;max-width:100%;white-space:normal;overflow-wrap:anywhere}.trait133 .pin133 small{color:#f4d492}.trait133 .swap133{border:1px dashed #70c4b477;border-radius:14px;background:#70c4b409}.trait133 .bar133{display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap;font-size:12px}.trait133 .bar133 button{font-size:12px;padding:6px 9px}.trait133 .bar133 button[aria-pressed=true]{background:#a7e5d6;color:#102e2b}.trait133 .lower133{border-top:1px solid #79c6ba38;padding-top:8px}</style>'+
 '<div class="trait133"><div class="bar133"><span>金字為職業固定格 · 潛學最多兩個</span><div>'+mode(false,'大特質')+mode(true,'特質')+'</div></div>'+
 '<div class="top133"><div class="big133 pin133">'+row(0,1)+'</div><div class="big133">'+row(1,1)+'</div><div class="small133 pin133">'+row(2,1)+'</div><div class="swap133 '+(splitMode?'dual133':'big133')+'">'+row(9,splitMode?2:1)+'</div></div>'+
 '<div class="lower133"><small>特質 · 流派、賽季、江湖</small>'+row(3,6)+'</div>'+spare+'</div>'
}
function traitEditor(i){
 const q='hero.load.特質.'+i,x=path(q),locked=lockedTrait(i)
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
 if(Object.hasOwn(schoolGrowthRules,n))return schoolSettings(n,d.hero)
 const h=d.hero
 if(h.job!=='素問')return ''
 const select=(label,key,opts)=>'<label>'+label+' <select data-path="hero.'+key+'">'+opts.map(v=>'<option'+(h[key]===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'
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
 if(n==='清輝抱玉')return select('試算模式','suFair',['一般模式','公平模式'])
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
 '<details><summary>'+n+'成長表 · 1～100 級</summary><p>'+rule.ratio+(rule.step?' 固定值以 54 級 '+rule.base+' 為基準，每級 +'+rule.step+'，最低 0。':'')+' 100 級為試算範圍。</p>'+
 '<div style="max-height:18rem;overflow:auto"><table style="width:100%;text-align:center"><thead style="position:sticky;top:0;background:#173344;color:white"><tr><th>等級</th>'+(rule.step?'<th>固定'+rule.stat+'</th>':'')+'<th>'+(rule.pct?'比例':'攻速')+'</th><th>'+(rule.step?'固定值來源':'來源')+'</th></tr></thead><tbody>'+
 rows.map(r=>'<tr'+(r.level===x.level?' style="background:#21514e;color:white"':'')+'><td>'+r.level+'</td><td>'+values(r).join('</td><td>')+'</td><td>'+(r.shot?'截圖':rule.step?'推估':'檔案')+'</td></tr>').join('')+'</tbody></table></div></details>'
}
