function gainText(key,n){
 const names={格擋:'內外功格擋各',防禦:'內外功防禦各',會心抗性:'抗外功會心、抗內功會心各',最大攻擊:key==='力量'?'最大外功':'最大內功',最小攻擊:key==='力量'?'最小外功':'最小內功'}
 return gains(key,n).map(([k,v])=>(names[k]||k)+' +'+fmt(v)).join('、')
}
function practice(){
 const skip=unused(d.hero.job)
 return '<p>依 215 點實測差值等比例估算。'+esc(d.hero.job)+'不套用'+skip+'的攻擊或破防加成，切換職業會保留配點。</p>'+Object.keys(observed).map(k=>'<div class="practice">'+field('hero.points.'+k,k,null,'min="0" '+(k===skip?'disabled':''))+'<div><small>每點　'+gainText(k,1)+'</small><div id="bonus'+k+'"></div></div></div>').join('')+'<p>此處僅列修行加成。面板另計裝備、內功等額外五維。氣血回復僅列已知加成，未計空裝基值。</p>'
}
function paintPoints(){
 for(const key of Object.keys(observed)){
  const n=d.hero.points[key]
  $('bonus'+key).textContent=key===unused(d.hero.job)?'本職不生效':n?n+' 點　'+gainText(key,n):'尚未配點'
 }
}
