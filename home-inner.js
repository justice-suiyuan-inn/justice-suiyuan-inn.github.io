function innerRows(row){
 return '<div id="zhouPanel">'+zhouView()+'</div>'+row(0,6)
}
function innerEditor(i){
 const q='hero.load.內功.'+i,x=path(q)
 const extras=x.name.trim()?innerEdit(q+'.gem',x.gem||gem(x.name),x.off):''
 const changes=x.mods.length?fold('屬性變化（'+x.mods.length+'）',mods(q+'.mods'),'mod'+q):''
 return pieceEditor('內功',i,extras,changes)
}
function innerView(){
 return cellGrid('內功')
}
function zhouView(){
 const z=d.zhou,k=zhouFocus
 const icons=elements.map((e,i)=>'<button data-act="zhouPick:'+e+'" aria-pressed="'+(e===k)+'" aria-label="'+e+'周天，'+(z[e]?z[e]+' 階':'未啟用')+'" class="'+(z[e]?'lit':'')+'"><img alt="" src="'+zhouIcons[i]+'"><span>'+e+' · '+(z[e]||'–')+'</span></button>').join('')
 const ranks=[0,1,2,3].map(n=>'<button data-act="zhouSet:'+n+'" aria-pressed="'+(n===z[k])+'" '+(validZhou({...z,[k]:n})?'':'disabled')+'>'+(n?n+' 階':'停用')+'</button>').join('')
 const n=z[k],used=elements.reduce((a,b)=>a+z[b],0)
 const active=elements.filter(e=>z[e]).map(e=>e+z[e]).join('　')
 const info=n?'<strong>'+k+'周天 · '+n+' 階</strong><small>評分 +'+zhouPoints[n]+'</small>'+zhouText(k,n).map(text=>'<p>'+text+'</p>').join('')+'<div class="zNote">評分與常駐效果已套用。'+(n>1?'限時、機率及條件效果僅供參考。':'')+(k==='木'?'冷卻縮減只套用於依間隔推算的本職技能。':'')+'</div>':'<strong>'+k+'周天未啟用</strong><div class="zNote">'+(validZhou({...z,[k]:1})?'選擇階級即可啟用並查看完整效果。':'已啟用 3 種周天，先停用其中一種即可替換。')+'</div>'
 return '<div class="zHeader"><strong>五行周天</strong><span>'+(active||'未啟用')+'</span><b>評分 +'+zhouScore(z)+'</b></div><div class="zIcons">'+icons+'</div><div class="zRanks">'+ranks+'</div><div class="zHint">已用 '+used+' / 7 階　最多 3 種，每種上限 3 階</div><div class="zTier" aria-live="polite">'+info+'</div>'+riverPanel42()+mobile10.zhou(k,n)
}
function zhouChange(act,k){
 if(act==='zhouPick'){if(!elements.includes(k))return;zhouFocus=k}
 else{
  const next={...d.zhou,[zhouFocus]:Number(k)}
  if(!validZhou(next))return
  d.zhou=next
 }
 const host=$('zhouPanel'),y=host.getBoundingClientRect().top
 host.innerHTML=zhouView()
 if(act==='zhouSet'){refresh();save()}
 const dy=host.getBoundingClientRect().top-y
 if(Math.abs(dy)>.5)window.scrollBy({top:dy,behavior:'instant'})
}
