function specialContent(){
 const list=specialsFor(d.hero.job)
 if(!list.length)return '<p>'+esc(d.hero.job)+'的特殊技能資料待補。</p>'
 return (d.hero.job==='素問'?'<p>'+esc(d.hero.suMode)+'姿態 · '+list.filter(s=>!s.noLevel).map(s=>esc(s.name)).join('、')+'可升級，其餘為固定技能。</p>':'')+allLevels63('specialLevel63')+'<div class="row"><small>特殊技能無需裝配，點選圖示可查看說明與數值。</small></div><div id="specialBody">'+specialBody()+'</div>'
}
function specialBody(){
 const list=specialsFor(d.hero.job),v=list[specialIndex]
 const buttons=list.map((s,i)=>{
  const name=esc(s.name),icon=art93('技能',s.name)||'<img alt="" src="'+slotArt[s.art]+'">'
  return '<button type="button" class="loadCell filled" data-kind="特殊技能" data-act="special:'+i+'" aria-label="特殊技能第 '+(i+1)+' 格 '+name+'" aria-pressed="'+(specialIndex===i)+'"><i class="round">'+icon+(s.noLevel?'<b>固定</b>':'<b>'+skillLevel(s.name)+'</b>')+'</i><small>'+name+'</small></button>'
 }).join('')
 return '<div class="cellBlock"><div class="loadBoard" data-type="技能"><div class="loadRow'+(list.length>3?' specialGrid':'')+'">'+buttons+'</div>'+(v?specialEditor(v,list):'')+'</div></div>'
}
function specialEditor(v,list){
 const choices=list.map((s,i)=>({n:s.name,g:s.desc.split('｜')[0].split(' · ')[0],v:'special:'+i+':pick'}))
 const tiles=choiceList93('特殊技能',specialIndex,choices,r=>r.n===v.name)
 const state='<div data-skill-state="" data-special="'+esc(v.name)+'">'+skillStatus(v.name)+'</div>'
 const more=window.showSuiyuanAtlas.extra38(v.name)+state
 const options=v.options?.()||''
 const counts=v.hideCount?'':d.hero.procs.map((m,i)=>specialOf(d.hero.job,m.name)===v?field('hero.procs.'+i+'.count',m.name+' · 副本次數'):'').join('')
 const intro=window.showSuiyuanAtlas.equippedIntro(v,-2)
 const detail=v.noLevel?intro:intro+'<div class="compactMove">'+fold('技能細節與試算資料',more,'specialMore'+specialIndex)+
  (options||counts?fold('進階設定',options+counts,'specialOptions'+specialIndex):'')+'</div>'
 return loadEditor93('特殊技能 · 第 '+(specialIndex+1)+' 格','special:'+specialIndex,levelPicker(v.name),tiles,detail)
}
function toggleSpecial(i,pick=false){
 const body=$('specialBody')
 if(pick&&specialIndex===i)return
 const filters=pick?[...body.querySelectorAll('.tools93 input,.tools93 select')].map(el=>el.value):null
 specialIndex=specialIndex===i?-1:i
 body.innerHTML=specialBody()
 if(filters){
  const tools=body.querySelectorAll('.tools93 input,.tools93 select')
  tools.forEach((el,j)=>el.value=filters[j])
  filter93(tools[0])
 }
 focusSkills(i,pick,'特殊技能')
}
