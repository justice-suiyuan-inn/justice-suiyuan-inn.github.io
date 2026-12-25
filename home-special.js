function specialContent(){
 return '<div id="specialBody">'+specialBody()+'</div>'
}
function specialBody(){
 const list=specialsFor(d.hero.job),v=list[specialIndex]
 if(!list.length)return '<p>'+esc(d.hero.job)+'的特殊技能資料待補。</p>'
 const buttons=list.map((s,i)=>'<button class="loadCell" data-act="special:'+i+'" aria-pressed="'+(specialIndex===i)+'"><i class="round">'+(sojPics.get('技能',s.name,d.hero.job)||'<img alt="" src="'+slotArt[s.art]+'">')+(s.level?'<b>'+skillLevel(s.name)+'</b>':'')+'</i><small>'+s.name+'</small></button>').join('')
 const board='<div class="cellBlock"><div class="loadBoard"><div class="loadRow specialRow">'+buttons+'</div></div></div>'
 if(!v)return board
 const extra=d.hero.procs.map((m,i)=>specialOf(d.hero.job,m.name)===v?field('hero.procs.'+i+'.count',m.name+' · 副本次數'):'').join('')
 return board+window.showSuiyuanAtlas.equippedIntro(v,-2)+levelPicker(v.name)+'<div data-skill-state="" data-special="'+v.name+'">'+skillStatus(v.name)+'</div>'+(v.name==='碧血丹青'?bloodControls()+'<small>副本請填符合條件的施放次數。整招按 673.2% 計一次，忽視減傷按目標百分比減傷降低兩成估算。</small>':'')+(v.name==='夢隱'?'':extra)
}
function toggleSpecial(i){
  specialIndex=specialIndex===i?-1:i
  $('specialBody').innerHTML=specialBody()
}
