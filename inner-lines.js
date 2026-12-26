function innerEdit(p,g,off=false){
 const region=innerRegion[d.hero.job]
 const choices=innerKeys.filter(k=>!Object.hasOwn(innerElements,k)||k===region)
 const names={元素攻擊:'全元素攻擊',...Object.fromEntries(Object.entries(innerElements).map(([k,v])=>[k,k+'（'+[...v].join('、')+'）'])),氣血上限:'氣血',會心抗性:'抗會心',抗內會心:'抗內功會心',抗外會心:'抗外功會心','力量/氣海':'力量／氣海（'+(unused(d.hero.job)==='力量'?'氣海':'力量')+'）'}
 return '<div class="aff35"><div class="pickLine"><strong>內功詞條</strong><b>'+(off?'未套用 · ':'')+'氣血上限 +24491</b></div><small>'+d.hero.job+'主元素　'+mainElementText(d.hero.job)+'　·　地區詞條隨職業自動切換，保留數值並加到所列三系。</small>'+g.lines.slice(1).map(({key,val},i)=>{
 if(Object.hasOwn(innerElements,key))key=region||key
 const j=i+1,path=p+'.lines.'+j,disabled=j>=active(g)?' disabled':''
 return '<div class="line35"><small>'+j+'</small><select aria-label="詞條 '+j+'" data-inner35="'+path+'"'+disabled+'>'+unique([...choices,key]).map(k=>'<option value="'+esc(k)+'"'+(k===key?' selected':'')+'>'+esc(names[k]||k)+'</option>').join('')+'</select>'+(key==='未選擇'||key==='靈韻'?'<small>'+(disabled?'未開放':key==='靈韻'?'靈韻已選':'—')+'</small>':'<input type="number" min="0" step="any" aria-label="詞條 '+j+' 數值" data-path="'+path+'.val" placeholder="數值" value="'+(val||'')+'"'+disabled+'>')+'</div>'
 }).join('')+'<small>通用防禦類詞條同時加到內、外功。靈韻無須填值，已收錄的效果會自動切換。</small></div>'
}
