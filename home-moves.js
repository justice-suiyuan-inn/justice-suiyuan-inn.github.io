function allLevels63(id='allLevel63'){
 const val=unified63(),c=d.hero.workshop['necklace'+d.hero.job]
 const art=necklaceArts[d.hero.job]?.find(a=>a.name===c?.name)
 return '<div class="all63"><label for="'+id+'">統一技能等級</label><input id="'+id+'" type="number" min="1" step="1" inputmode="numeric" placeholder="逐招" value="'+(val||'')+'"><small>本家固定 2 階。僅同步可升級的技能，打造另加。清空可恢復逐招設定。</small>'+(art?'<strong>'+art.name+' · '+art.skill+'及分支 ＋'+craftLevel63(art.skill)+' 級</strong>':'')+'</div>'
}
function audit64(){
 if(d.hero.job!=='碎夢')return ''
 return '<details class="growth62" id="audit64"><summary>碎夢 · 截圖與檔案倍率對照</summary><small>同階比對傷害倍率，差值為檔案減截圖，單位是百分點。編號後為倍率欄序號。技能名稱另依段數與效果核對。</small>'+fileValues.table(['招式','編號 · 欄','截圖','檔案','差值'],[["碎影·逆", "911000 · 1", "33.0%", "33.0%", "0"], ["碎影·鱗", "911000 · 2", "49.0%", "49.5%", "+0.5"], ["碎影·斬", "911000 · 3", "49.0%", "49.5%", "+0.5"], ["碎影·破空", "911000 · 4", "76.0%", "75.9%", "-0.1"], ["百裂千擊", "911040 · 1", "609.0%", "608.652%", "-0.348"], ["百裂千擊·連擊", "911040 · 2", "413.0%", "412.764%", "-0.236"], ["荊軻現匕", "911060 · 1", "274.0%", "273.9%", "-0.1"], ["荊軻現匕·連擊", "911060 · 2", "274.0%", "273.9%", "-0.1"], ["荊軻三現·每刀", "911060 · 3", "135.0%", "135.3%", "+0.3"], ["剎那", "911080 · 1", "180.0%", "180.0%", "0"], ["月輪·月起", "911100 · 1", "86.0%", "86.25%", "+0.25"], ["月輪·漫天", "911100 · 2", "331.0%", "331.2%", "+0.2"], ["無盡·滅", "911120 · 1", "276.0%", "276.0%", "0"], ["無盡·絕·一", "911160 · 1", "180.0%", "180.25194%", "+0.25194"], ["無盡·絕·二", "911160 · 2", "267.0%", "266.79246%", "-0.20754"], ["無盡·絕·三", "911160 · 3", "327.0%", "326.81814%", "-0.18186"], ["影攝魂", "911180 · 1", "150.0%", "150.0%", "0"], ["流星追月", "911220 · 1", "150.0%", "150.0%", "0"], ["碧血丹青", "911240 · 1", "673.0%", "673.2%", "+0.2"], ["追魂·斬擊", "911310 · 1", "240.0%", "240.0%", "0"], ["追魂·收刀", "911310 · 3", "480.0%", "480.0%", "0"], ["入夢之光", "911330 · 1", "165.0%", "165.0%", "0"], ["入夢之光·持續", "911330 · 5", "347.0%", "346.5%", "-0.5"], ["無盡·寂滅", "911600 · 1", "276.0%", "276.0%", "0"], ["寂滅·終結低", "911600 · 7", "420.0%", "420.0%", "0"], ["寂滅·終結高", "911600 · 8", "660.0%", "660.0%", "0"], ["影絕·一", "911620 · 1", "60.0%", "60.0%", "0"], ["影絕·二", "911620 · 2", "60.0%", "60.0%", "0"], ["影絕·流血", "911620 · 3", "300.0%", "300.0%", "0"]])+'<p>碎影一般三段合計 132%，破空取代末段時為 158.4%。荊軻三現三刀共 405.9%。</p><small>影絕的 911620 為候選。荊軻三現另與 911063 相符。百裂千擊與寂滅有同倍率的其他編號。來源為 Android12 技能算式表與攻擊元素完整係數。</small></details>'
}
function rotation(){return allLevels63()+'<div class="row"><small>點選欄位，再點技能即可裝備並查看介紹</small>'+btn('從圖鑑選招','chooseDB')+'</div>'+cellGrid('技能')+(d.hero.job==='碎夢'?compare65(skillLevel('荊軻·影絕')):'')+audit64()+directory62()}
function ruinChoices(m,i){
 const second=ruinIndex(m.name)===1,ready=ruinReady()
 const buttons=ruinNames.map((name,j)=>'<button data-act="ruin:'+i+':'+j+'" aria-pressed="'+(name===m.name)+'" '+(j&&!ready?'disabled':'')+'>'+(sojPics.get('技能',name,d.hero.job)||'<img alt="" src="'+slotArt[skillArt[name]]+'">')+name+(j&&!ready?' 🔒':'')+'</button>').join('')
 const stats=[['起手傷害','276%'],['怪物額外傷害',second?'+200%':'+215%'],['影存在時間',second?'3.5／4.5 秒':'4.5 秒'],['自身減傷',second?'30% · 2 秒':'30% · 3 秒']]
 if(second)stats.push(['二段終結','420%～660%'],['命中怪物減冷卻','4／7 秒'],['遠距離傷害衰減','30%（怪物除外）'])
 else stats.push(['進階 · 驚鴻','霸體 1.5 秒'],['化境精通','內外防禦 +120、命中 +24'])
 const inherit=second?[30,33,36,39,42]:[15,19,23,27,30]
 return '<div class="branchPair">'+buttons+'</div><div class="moveBrief"><b>爆發 · 無敵 · 召喚　'+(second?'17.5':'18')+' 秒</b><p>'+goldSkills('衝向目標，召喚 3 個影，重置百裂千擊冷卻。'+(second?'對非建築怪物另重置荊軻現匕與荊軻·影絕。':''))+'</p>'+stats.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')+'<p>消耗全部無盡刃 · 影繼承屬性</p><div class="ruinRates">'+inherit.map((n,j)=>'<span>'+(j+1)+' 刃<br><b>'+n+'%</b></span>').join('')+'</div><p>'+goldSkills('影可模仿百裂千擊、荊軻現匕、荊軻·影絕、月輪。')+'</p><small>'+(second?'二段消耗所有影，存在越久，終結傷害越高。對非建築怪物，影縮短 1 秒。對怪物追蹤更強且不衰減。':'精通全職業免裝配，沿用空裝面板。')+'</small></div>'
}
function bladeChoices(m,i){
 const ready=shadowReady(),shadow=m.name==='荊軻·影絕'
 const choices=['荊軻現匕','荊軻·影絕'].map((name,j)=>'<button data-act="branch:'+i+':'+j+'" aria-pressed="'+(shadow===!!j)+'" '+(j&&!ready?'disabled':'')+'>'+(sojPics.get('技能',name,d.hero.job)||'<img alt="" src="'+slotArt[skillArt[name]]+'">')+name+(j&&!ready?' 🔒':'')+'</button>').join('')
 return '<div class="branchPair">'+choices+'</div><div class="moveBrief">'+(shadow?
 '<b>爆發 · 重創　7.76 秒</b><p>向前斬擊，造成範圍傷害。對怪物額外 +100%。</p><div>兩段斬擊<b>各 60.0%</b></div><div>流血 4 秒<b>300.0%</b></div><div>重創 6 秒<b>70%</b></div><small>11 秒內不重複重創。玩家或影子消失時移除流血。完整命中 420.0%，對怪物 840.0%。</small><p>刺秦 1 級 · 傷害 +15%，對半血以下玩家提升至 +30%。未斬殺玩家時，限時內下次傷害 +50%。</p>':
 '<b>爆發 · 位移　5.82 秒</b><div>一般／連擊<b>273.9%／273.9%</b></div><div>荊軻三現<b>135.3% × 3</b></div><small>逐風 · 傷害 +10%。化境精通 · 氣血上限 +1,600、攻擊 +30，免裝配。</small>')+'</div>'+(!shadow&&m.mode!=='圖 5 參照'?'<div data-dagger-panel="'+i+'">'+daggerSummary(total(),m)+'</div>':'')
}
function skillEditor(raw,i){
 const p='hero.skills.'+i,m=liveBranch(raw),has=equipped(m),v=dreamForm(m.name)
 const blade=d.hero.job==='碎夢'&&['荊軻現匕','荊軻·影絕'].includes(m.name)
 const info=soulBrief(m.name,i)+(isSoul(m.name)&&raw!==m?'<small>遁未解鎖，暫用影攝魂。</small>':'')||chargeBrief(m.name)|| (isRuin(m.name)?ruinChoices(m,i)+(raw!==m?'<small>寂滅尚未解鎖，暫用無盡·滅。點選滅可固定此分支。</small>':''):blade?bladeChoices(m,i)+(raw!==m?'<small>影絕尚未解鎖，暫用現匕試算。點選現匕可固定此分支。</small>':''):v?'<div class="moveBrief">'+v.label+' · '+dreamRate(v,v.rate)+(v.cd?' ／ '+v.cd+' 秒':'')+'</div>':'')
 const advanced=has&&isSoul(m.name)?(m.name===soulNames[0]?field(p+'.count','副本召喚次數')+(raw===m?btn('套用 10 秒間隔','dreamCD:'+dreamForms.indexOf(v)+':'+p):'')+conditions(p,i)+'<small>只計召喚傷害，影模仿另列。</small>':''):has&&charged(m.name)?(m.name==='無盡·絕'?field(p+'.count','副本拔刀總次數')+conditions(p,i)+'<small>每拔刀一次算一次，依序循環。千一與回響增加的次數請一併填入。</small>':'<small>位移不造成直接傷害。</small>')+fold('常駐屬性加成（'+m.mods.length+'）',mods(p+'.mods'),'passive'+i):has&&isRuin(m.name)?field(p+'.count','副本次數')+conditions(p,i)+'<small>依起手倍率試算，施放次數請包含實際冷卻縮減。</small>':has&&(raw===m||linkedBase(raw.name)==='星落花海')?field(p+'.count','副本次數')+field(p+'.kind','歸類',['自身','輔助'])+(m.ref?field(p+'.mode','計算方式',['圖 5 參照','手填倍率']):'')+dreamOptions(m.name,p)+(m.mode==='圖 5 參照'?'<small>原表 '+m.ref+' 萬，參照次數 '+m.baseCount+'</small>':params(p))+fold('常駐屬性加成（'+m.mods.length+'）',mods(p+'.mods'),'passive'+i)+conditions(p,i):''
 const convert=has&&v&&m.mode==='圖 5 參照'&&v.rate&&skillGrowth.active(d.calc)&&!charged(m.name)&&!isRuin(m.name)?btn('改用技能倍率與等級試算','dream:'+dreamForms.indexOf(v)+':'+p):''
 const intro=has?window.showSuiyuanAtlas.equippedIntro(m,i):'<div class="emptyIntro">尚未裝備<small>點選左側技能，這裡會顯示招式介紹。</small></div>'
 return convert+intro+'<div class="compactMove">'+(has?window.showSuiyuanAtlas.picker(m,p):'')+(has&&!borrowed(m.name)?fold('技能細節與試算資料',info+window.showSuiyuanAtlas.extra38(m.name)+mobile10.skill(mobile10.match(d.hero.job,m.name),window.showSuiyuanAtlas.native67(m.name))+'<div data-skill-state="'+i+'">'+skillStatus(m.name)+'</div>','skillMore38'+i):'')+fold(has?'進階設定':'自訂技能',advanced+(has?customSkill(i):customSkill(i).replace('<details><summary>自訂技能</summary>','').replace('</details>','')),'moveOptions'+i)+'</div>'
}
function setAllLevels(el,e){
  if(e.type!=='change')return
  const val=el.value===''?null:Math.min(1e9,Math.max(1,Math.trunc(el.valueAsNumber)))
  if(val)d.hero.skillLevels['lv:all:base']=val
  else delete d.hero.skillLevels['lv:all:base']
  render();save();return
}
