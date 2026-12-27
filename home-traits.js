function traitRows(row){
 const h=d.hero,splitMode=h.traitSplit
 const mode=(v,label)=>'<button type="button" data-act="traitMode:'+(v?1:0)+'" aria-pressed="'+(v===splitMode)+'">'+label+'</button>'
 const spare=h.traitSpare.length?'<details><summary>保留的特質（未生效） · '+h.traitSpare.length+'</summary>'+h.traitSpare.map((v,j)=>{
  const i=h.load.特質.findIndex((x,k)=>!x.name&&traitAvailable(h,k,v.name))
  return '<p>'+esc(v.name||'舊詞條')+'　'+esc(v.mods.map(m=>m.key+' '+m.val).join('、'))+(i>=0?btn('放入空格','traitRestore:'+j):'')+'</p>'
 }).join('')+'</details>':''
 return '<style>.trait133{width:100%;max-width:650px;margin:auto;container-type:inline-size}.trait133 .loadRow{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));width:100%;gap:3px;align-items:center;margin:10px auto}.trait133 .top133{display:grid;grid-template-columns:1fr 1fr .78fr 1.56fr;align-items:center;gap:3px}.trait133 .top133 .loadRow{grid-template-columns:1fr}.trait133 .top133 .dual133 .loadRow{grid-template-columns:1fr 1fr}.trait133 .loadCell{width:100%!important;min-width:0;max-width:none;min-height:0;padding:2px 0;display:flex;flex-direction:column;align-items:center;gap:4px;height:auto}.trait133 .loadCell>i{width:var(--disc)!important;height:var(--disc)!important;flex:none}.trait133{--disc:clamp(29px,11cqw,55px)}.trait133 .big133{--disc:clamp(40px,17cqw,78px)}.trait133 .small133{--disc:clamp(24px,9cqw,40px)}.trait133 .loadCell small{min-height:1.3em;display:block;position:static;transform:none;font-size:clamp(10px,2.8cqw,13px);line-height:1.3;max-width:100%;white-space:normal;overflow-wrap:anywhere}.trait133 .pin133 small{color:#f4d492}.trait133 .swap133{border:1px dashed #70c4b477;border-radius:14px;background:#70c4b409}.trait133 .bar133{display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap;font-size:12px}.trait133 .bar133 button{font-size:12px;padding:6px 9px}.trait133 .bar133 button[aria-pressed=true]{background:#a7e5d6;color:#102e2b}.trait133 .lower133{border-top:1px solid #79c6ba38;padding-top:8px}</style>'+
 '<div class="trait133"><div class="bar133"><span>金字為職業固定格</span><div>'+mode(false,'大特質')+mode(true,'特質')+'</div></div>'+
 '<div class="top133"><div class="big133 pin133">'+row(0,1)+'</div><div class="big133">'+row(1,1)+'</div><div class="small133 pin133">'+row(2,1)+'</div><div class="swap133 '+(splitMode?'dual133':'big133')+'">'+row(9,splitMode?2:1)+'</div></div>'+
 '<div class="lower133"><small>特質 · 流派、賽季、江湖</small>'+row(3,6)+'</div>'+spare+'</div>'
}
function traitEditor(i){
 const q='hero.load.特質.'+i,x=path(q),locked=lockedTrait(i)
 if(!x.name)return '<div class="emptyIntro">點選上方特質即可裝備。</div>'
 const title='<div class="pickLine"><strong>'+esc(x.name)+'</strong>'+(locked?'<small>職業專屬 · 固定</small>':btn('卸下','traitClear:'+i))+'</div>'
 if(i===2&&!fixedSmall[d.hero.job])return title+'<p>專屬小特質名稱待確認，暫不計入效果。</p>'
 const detail=suTraitSettings(x.name)+training.slot('特質',x.name,i)+training.shortcut('特質',i,x.name)+sojPics.header('特質',x.name)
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
 const h=d.hero
 if(h.job!=='素問')return ''
 const select=(label,key,opts)=>'<label>'+label+' <select data-path="hero.'+key+'">'+opts.map(v=>'<option'+(h[key]===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'
 if(n==='聖心天沐')return select('氣血','suHP',['高於 70%','70% 以下'])+'<p>覺醒 · '+(orbitData().lv<1?'尚未點亮武韻中01':suAwake()?'已生效，兩項各 +1500':'氣血未高於 70%')+'</p>'
 if(n==='惜花')return select('特質等級','suFlower',['53 級','54 級'])
 if(n==='清輝抱玉')return select('試算模式','suFair',['一般模式','公平模式'])
 if(n==='素心')return '<p>攜帶治療技能 '+suHealingCount(h)+' 招，治療提升 '+[0,5,10,15,20,30][suHealingCount(h)]+'%</p>'
 return ''
}
