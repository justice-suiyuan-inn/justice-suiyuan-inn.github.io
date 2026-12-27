function enemyLoadout(t){
 if(t==='裝備')return equipmentList('enemy')
 const p='enemy.load.'+t
 const rows=path(p).map((x,i)=>{
  const q=p+'.'+i
  const name=field(q+'.name',t+' '+(i+1),t+'庫','placeholder="選擇或自行輸入"')
  const gemInfo=x.gem?'<p>'+x.gem.lv+' 級 · '+active(x.gem)+' 條副詞條</p>'+btn('解除副詞條','detach:'+q):''
  const changes=fold('屬性變化（'+x.mods.length+'）',mods(q+'.mods'),'mod'+q)
  return '<div class="strip" id="slotenemy'+t+i+'">'+name+gemInfo+changes+'</div>'
 }).join('')
 const add=t==='特質'?btn('＋ 新增欄位','item:'+p):''
 return fold(t+'　·　'+path(p).length+' 格','<p>只填尚未計入面板的差值。</p><div class="two">'+rows+'</div>'+add,'enemy'+t)
}
function duelChoices(group){
 const entries=split(book[group]).filter(n=>stanceAllows(group,n)&&(!['翩飛·舞絛','江月·遺光','落花·引風遊'].includes(n)||d.hero.job==='素問'&&orbitHas(n))&&currentLinked(group,n)&&!specialOf(group,n)?.displayOnly)
 if(group!=='江湖與百家')return entries
 return unique([...entries,...sharedSkills.百家.filter(n=>window.showSuiyuanAtlas.baiRecord(n))]).filter(n=>!window.showSuiyuanAtlas.baiRecord(n)?.release)
}
function duelForm(){
 let carry=d.group==='攜帶技能',hidden=d.hero.job==='碎夢'&&['夢隱','無盡·閃'].includes(d.duel.name)
 return '<section><h3>本次出招</h3><div class="two">'+field('group','技能來源',[...(d.hero.skills.some(equipped)?['攜帶技能']:[]),...Object.keys(book)])+(carry?'<label>技能<select id="chosen">'+d.hero.skills.map(liveBranch).map((s,i)=>!equipped(s)?'':'<option value="'+i+'" '+(i===d.choice?'selected':'')+'>'+esc(s.name)+'</option>').join('')+'</select></label>':field('duel.name','技能',duelChoices(d.group).filter(n=>classAllowed(n,d.hero.job)&&!oldSoul(n)&&(n!==soulNames[1]||soulTalent(2))).filter(n=>n!==ruinNames[1]||ruinReady()).filter(n=>!isBlade(n)||n===(isBlade(d.duel.name)?d.duel.name:'荊軻現匕'))))+'</div>'+levelPicker(d.duel.name,d.duel)+window.showSuiyuanAtlas.picker(d.duel,'duel')+soulBrief(selected().name)+chargeBrief(selected().name)+(selected().name==='荊軻·影絕'?'<p>刺秦 1 級 · 傷害 +15%，半血以下玩家 +30%。未擊殺後限時復斬 +50%。</p>':skillStatus(selected().name))+(d.hero.job==='碎夢'&&d.duel.name==='碧血丹青'?bloodControls():'')+(hidden||isSoul(d.duel.name)?'':charged(d.duel.name)?field('hero.draw','拔刀段次',[1,2,3]):dreamOptions(d.duel.name,'duel')+params('duel')+'<p>競技係數依招式保存。'+(isDagger(d.duel.name)?'攻擊與元素均填 273.9%、固定傷害填 0 時，可在下方試算公式選擇校正方式。':'副本的參照傷害不直接套入競技。')+'</p>')+'</section>'
}
function arena(){return '<div class="row"><h2>競技木樁</h2><small>攻方沿用首頁加總　·　'+heroLabel()+'</small></div>'+duelForm()+'<div id="result"></div><section><h3>對手面板</h3><div class="grid">'+field('enemy.job','職業',schools)+field('enemy.stats.氣血上限','氣血上限')+field('enemy.額外減傷','額外減傷 %')+field('enemy.額外元素抗性','額外元素抗性')+field('enemy.額外會心抗性','額外會心抗性')+'</div>'+group('enemy.stats',['外功防禦','內功防禦',...Object.keys(def).slice(1,15),'抵禦'])+'<p>防禦依攻方職業自動選用。格擋與會心抗性請填對應數值。職業供識別，控制抗性和怪物抵禦只作紀錄。</p></section>'+types.slice(0,3).map(enemyLoadout).join('')+settings()}
function duelReport(){
 if(d.duel.name===soulNames[1])return veilReport()
 if(charged(d.duel.name)&&d.duel.name==='無盡·閃')return '<section><h3>無盡·閃 · 位移</h3><p>本招沒有直接傷害，減傷與移速效果請見上方。</p></section>'
 if(d.hero.job==='碎夢'&&d.duel.name==='夢隱')return '<section><h3>夢隱 · 解控</h3><p>'+specialOf('碎夢','夢隱').desc+'</p></section>'
 let a=total(),t=total('enemy'),m=d.duel,r=hit(a,t,false,m)
 let gains=['攻擊','破防','會心','命中','元素攻擊','忽視元素抗性','流派克制','技能增強','增傷%'].map(k=>{let b={...a},n=k.endsWith('%')?1:100;add(b,k,n);return [k,n,hit(b,t,false,m).avg]}).sort((x,y)=>y[2]-x[2])
 return '<section class="report"><div class="row"><h2>'+heroLabel()+' → '+esc(d.enemy.job)+'</h2><strong>'+esc(selected().name)+'</strong></div><div class="hero">'+ring('會心',r.c)+'<div class="center"><small>'+(charged(m.name)?'第 '+d.hero.draw+' 次拔刀期望傷害':window.showSuiyuanAtlas.baiRecord(m.name)?.rates.length>1?'所選分段期望傷害':'整招期望傷害')+'</small><br><b>'+fmt(r.avg)+'</b><p>佔木樁氣血 '+pct(r.avg/t.氣血上限)+'</p></div>'+ring('命中',r.h)+'</div>'+(r.avg>0&&window.showSuiyuanAtlas.dreamExecute(m.name)?'<div class="moveBrief"><div>斬滅 · 氣血低於 30% 時的期望傷害<b>'+fmt(r.avg*1.18)+'</b></div><small>含 18% 額外傷害，增加 '+fmt(r.avg*.18)+'。上方為原始期望值。</small></div>':'')+panelLine(a,m,r.parts)+effectReport(r)+sideReport(a,t,false)+arenaBuffs(a,m,r)+bladeReport(a,m,r)+soulReport(a,t,false,m)+ruinReport(a,t,false,m)+'<div class="four">'+metric('普通單段',fmt(r.normal))+metric('會心單段',fmt(r.crit))+metric('目標'+attackKey(d.hero.job).slice(0,2)+'防禦',fmt(t.防禦))+metric('目標元素抗性',fmt(t.元素抗性))+'</div><p>對手氣血 '+fmt(t.氣血上限)+'　會抗 '+fmt(t.會心抗性)+'　格擋 '+fmt(t.格擋)+'　傷害減免 '+pct(t['傷害減免%']/100)+'</p><h3>單項提升收益</h3>'+gains.map(([k,n,z])=>'<div class="line"><span>'+k+' +'+n+'</span><span>增加 '+fmt(z-r.avg)+'</span><strong>'+gain(z,r.avg)+'</strong></div>').join('')+'<p>以同一招和同一對手試算，每次只加一項。增傷 +1 代表增加一個百分點。</p></section>'
}
const renderPage=arena
const renderResult=duelReport
