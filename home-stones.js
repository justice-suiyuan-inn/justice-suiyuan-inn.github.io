function stonesView(){
 const grid=html=>'<div class="shopGrid">'+html+'</div>'
 return jadeView(d.hero.workshop,grid)
}
function jadeSetView(plan){
 return plan.sets.map(({rule,levels,level,preview,on,dim,text,pending})=>{
  const chips=rule.names.map((name,j)=>'<span class="soulStone'+(levels[j]?' fitted':'')+'">'+(levels[j]?'✓ ':'')+esc(name)+(levels[j]?' '+levels[j]+'級':'')+'</span>').join('')
  const quick=dim?'':'<button class="soulQuick" data-act="equipSoul:'+jadeSets.indexOf(rule)+'" aria-label="'+shopLabel(rule.slot)+' '+esc(rule.title)+' 一鍵啟用" '+(on?'disabled':'')+'>'+(on?'已啟用':'一鍵啟用')+'</button>'
  return '<section class="soulItem'+(on?' live':dim?' muted':'')+'"><div class="soulTitle"><b>'+esc(rule.title)+(on?'（啟用）':'（未啟用）')+'</b><span>'+(preview?'預覽 ':'')+level+' 級</span></div><div>'+esc(text)+(pending?' · 五維每級 +12 延伸計算':'')+'</div><div class="soulList" aria-label="所需玉石">'+chips+quick+'</div></section>'
 }).join('')
}
const jadeOptions=(items,selected)=>items.map(n=>'<option value="'+esc(n)+'" '+(n===selected?'selected':'')+'>'+esc(n)+'</option>').join('')
const jadeLevels=level=>array(6,j=>'<option value="'+(j+1)+'" '+(j+1===level?'selected':'')+'>'+(j+1)+' 級</option>').join('')
function ordinaryNames(work){
 return unique([...jadeValues,...work.records,...Object.values(work.stones).flat()].map(r=>r.name).filter(n=>n&&n!==windJade))
}
function jadeNames(work){
 return [...ordinaryNames(work),windJade].map(n=>'<option value="'+esc(n)+'"></option>').join('')
}
function jadeCard(work,i){
 const plan=jadePlan(work,i),stones=work.stones[i],choices=ordinaryNames(work)
 const rows=stones.map((stone,j)=>{
  const label=shopLabel(i)+'第'+(j+1)+'孔',p='hero.workshop.stones.'+i+'.'+j
  const special=specialHole(i,j),old=!special&&stone.key!=='空孔'&&stone.val
  const list=special?[windJade]:choices
  const invalid=stone.name&&!list.includes(stone.name)
  const pick='<select aria-label="'+label+'玉石" data-path="'+p+'.name"><option value="">空孔</option>'+(invalid?'<option disabled selected>'+esc(stone.name)+'（舊）</option>':'')+jadeOptions(list,stone.name)+'</select>'
  return (special?'<div class="jadeSpecial"><b>臨風青玉專孔</b>':'')+'<div class="jadeRow"><span>'+(j+1)+'孔</span>'+pick+'<select aria-label="'+label+'等級" data-path="'+p+'.level">'+jadeLevels(stone.level)+'</select><small id="jadeRow'+i+'-'+j+'">'+esc(plan.rows[j])+'</small></div>'+(special?'</div>':'')+(old?'<label><input type="checkbox" style="width:auto" data-old-jade="'+i+'-'+j+'" '+(stone.useOld?'checked':'')+'> 無玉石時沿用 '+stone.key+' +'+stone.val+'</label>':'')
 }).join('')
 return '<div class="shopCard">'+shopHead(i)+'<small>'+jadeType(i)+'部位 · '+(windSlot(i)?'5 普通孔 ＋ 1 專孔':stones.length+' 孔')+'</small>'+rows+'<div class="jadeSet" aria-live="polite" id="jadeSet'+i+'">'+jadeSetView(plan)+'</div></div>'
}
function jadeView(work,grid){
 const editor='<p>可先登錄實測值。同名、同級、同類部位共用一筆數值，重複登錄可更新。自訂資料只保存在你的配裝中。</p><div class="jadeEdit"><label>玉石名稱<input id="jadeNew" list="jadeNames" maxlength="36"></label><label>部位類型<select id="jadeKind">'+jadeOptions(['攻擊','防禦'],'攻擊')+'</select></label><label>玉石等級<select id="jadeLevel">'+jadeLevels(1)+'</select></label><label>加成屬性<select id="jadeKey">'+jadeOptions(stoneKeys.slice(1).filter(k=>jadeStat(k)===k),'攻擊')+'</select></label><label>固定數值<input id="jadeValue" type="number" min="0" step="any"></label>'+btn('儲存數值','jadeSave')+'</div><div id="jadeError" role="status"></div>'+work.records.map((r,j)=>'<div class="jadeRecord"><span>'+esc(r.name)+' · '+r.level+' 級 · '+r.kind+'部位 · '+r.key+' +'+r.val+'</span>'+btn('移除','jadeDrop:'+j)+'</div>').join('')
 return '<p>一鍵啟用會保留已鑲嵌的指定玉石，用 1 級玉石補齊。優先使用空孔，孔位不足時會先替換等級最低的非指定玉石。選空孔可卸下。一般玉魂只啟動所需玉石最多的一組，等級取指定玉石的最低級。臨風青玉專孔可同時啟動額外效果。亮色勾選代表已鑲嵌，灰色套裝表示已被更多顆的組合取代。未湊齊時預覽 1 級效果。新玉石可從自訂數值新增。</p>'+jadeGuide()+'<datalist id="jadeNames">'+jadeNames(work)+'</datalist>'+fold('自訂玉石數值',editor,'jadeEditor')+jadeGroups.map(([title,ids])=>'<h3 class="jadeGroup">'+title+'部位<small>'+sum(ids.map(i=>work.stones[i].length))+' 孔</small></h3>'+grid(ids.map(i=>jadeCard(work,i)).join(''))).join('')
}
function refreshJades(i){
 const work=d.hero.workshop,plan=jadePlan(work,i)
 plan.rows.forEach((v,j)=>$('jadeRow'+i+'-'+j).textContent=v)
 $('jadeSet'+i).innerHTML=jadeSetView(plan)
 $('jadeNames').innerHTML=jadeNames(work)
 refresh();save()
}
function changeJade(p,el,e){
 if(el.dataset.oldJade){
  const [i,j]=el.dataset.oldJade.split('-').map(Number)
  d.hero.workshop.stones[i][j].useOld=el.checked
  return refreshJades(i)
 }
 if(p?.startsWith('hero.workshop.stones.')){
  const i=+p.split('.')[3]
  if(p.endsWith('.name')&&el.value&&specialHole(i,+p.split('.')[4])!==(el.value===windJade)){el.value=path(p);return}
  put(p,p.endsWith('.name')?jadeName(el.value):jadeLevel(+el.value))
  if(e.type==='change')el.value=path(p)
  return refreshJades(i)
 }
}
function saveJade(){
  const work=d.hero.workshop
  const [r]=jadeRecords([{name:$('jadeNew').value,kind:$('jadeKind').value,level:+$('jadeLevel').value,key:$('jadeKey').value,val:+$('jadeValue').value}])
  if(!r){$('jadeError').textContent='請填玉石名稱與大於 0 的數值。';return}
  const j=work.records.findIndex(a=>a.name===r.name&&a.level===r.level&&a.kind===r.kind)
  if(j>=0)work.records[j]=r
  else if(work.records.length<200)work.records.push(r)
  else{$('jadeError').textContent='自訂資料已滿。';return}
  render();save()
  $('jadeNew').value=r.name;$('jadeKind').value=r.kind;$('jadeLevel').value=r.level;$('jadeKey').value=r.key
  $('jadeError').textContent='已儲存並套用至相符的孔位。'
  return
}
