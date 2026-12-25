function gems(){
 return '<div class="row"><h2>內功比較</h2><small>以首頁角色為基準，兩顆分別計算，克制與承傷抵禦依對手職業的內外功判定</small></div><section><div class="two">'+field('compare','進攻測試目標',['競技木樁','副本木樁'])+field('replace','替換首頁內功',['額外加入',...array(6,i=>'第 '+(i+1)+' 格')])+'</div><p>固定氣血 +24491。1 級有 2 條可選詞條，每升 5 級新增 1 條，25 級共 7 條。降級會保留未啟用數值，但不計入結果。替換只扣除該格已填的加成。</p><div id="riverCompare42">'+riverPanel42()+'</div></section><div id="result"></div><div class="two">'+d.gems.map((g,i)=>{
 let p='gems.'+i
 return '<section><h3>內功 '+('AB'[i])+'　·　'+(active(g)-1)+' / 7 條</h3><div class="two">'+field(p+'.name','內功名稱','內功庫')+field(p+'.lv','強化等級',array(25,i=>i+1))+'</div><div id="note'+i+'"></div>'+innerEdit(p,g)+(g.mods.length?fold('既有額外加成',mods(p+'.mods'),'gift'+i):'')+btn('套用到所選首頁欄位','equip:'+i)+'</section>'
 }).join('')+'</div><p>止水訣、楚狂歌、御千山的常駐特性會自動計入，同一內功的同屬性非零手填值優先。五維詞條依職業自動換算。</p>'+settings()
}
function comparison(){
 let isRaid=d.compare==='副本木樁',a=total(),t=total('enemy'),incoming={...sample},m=d.duel
 function values(x){
 let out=isRaid?raid(x).total/240:hit(x,t,false,m).avg
 const side=attackKey(d.enemy.job).slice(0,2)
 let received=hit(incoming,{...x,防禦:x[side+'防禦'],格擋:x[side+'格擋'],會心抗性:x[side==='外功'?'抗外會心':'抗內會心'],氣盾:x[side+'氣盾'],元素抗性:x[side+'元素抗性'],流派抵禦:(x.流派抵禦||0)+(x[side+'抵禦']||0)},false,move()).avg
 return {out,def:received?x.氣血上限/received:Infinity,hp:x.氣血上限,received,c:hit(x,isRaid?target():t,isRaid).c}
 }
 let orig=values(a),[x,y]=d.gems.map(g=>values(total('hero',g)))
 const rc=$('riverCompare42')
 if(rc&&!!rc.firstElementChild!==!!riverPanel42())rc.innerHTML=riverPanel42()
 d.gems.forEach((g,i)=>$('note'+i).innerHTML=training.brief('內功',g.name,g)+training.shortcut('內功','g'+i,g.name))
 function verdict(k){let a=x[k],b=y[k];return a===b?'兩者相同':(a>b?'A 較高':'B 較高')+' '+(Math.min(a,b)>0&&Number.isFinite(a+b)?gain(Math.max(a,b),Math.min(a,b)):'')}
 return '<section class="report"><div class="two">'+metric('進攻能力',verdict('out'))+metric('防禦能力',verdict('def'))+'</div><div class="entry"><span>測試指標</span><span>基準</span><span>A</span><span>B</span></div>'+[[isRaid?'副本秒傷':'整招期望','out',fmt],['進攻增幅','out',v=>gain(v,orig.out)],['有效會心','c',pct],['氣血','hp',fmt],['預估受傷','received',fmt],['承傷次數','def',v=>Number.isFinite(v)?fmt(v):'∞'],['防禦增幅','def',v=>Number.isFinite(v+orig.def)?gain(v,orig.def):'—']].map(([n,k,f])=>'<div class="entry"><span>'+n+'</span>'+[orig,x,y].map(v=>'<span>'+f(v[k])+'</span>').join('')+'</div>').join('')+'<p>進攻使用'+(isRaid?'目前副本木樁與 240 秒技能組':'競技頁所選技能「'+esc(selected().name)+'」和對手')+'。防禦以固定範例攻方使用通用攻擊，氣血 ÷ 每次期望受傷為預估承傷次數。兩者都不是官方評分。</p></section>'
}
const renderPage=gems
const renderResult=comparison
