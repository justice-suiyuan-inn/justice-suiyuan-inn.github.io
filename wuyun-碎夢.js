// 碎夢中央三格與外圈八格。影絕可由上、下兩路之一解鎖。
;(()=>{
const center={
 中01:{name:'【覺】極影協襲',minRank:2,hpPct:20,summary:'氣血上限 +20%、碧血丹青傷害 +20%',
  desc:'氣血上限 +20%，碧血丹青傷害 +20%。施放無盡・滅、無盡・寂滅或影攝魂後進入極影，殘影同步行動，傷害 +5%、減傷 20%。同時攜帶時由無盡系列觸發。'},
 中02:{name:'天賦池',options:{
  war:{name:'萬夫不敵',key:'萬夫不敵',icon:2,stats:{'流派抵禦%':5},summary:'流派抵禦 +5%',
   desc:'流派抵禦 +5%。開啟四大皆空、善惡斷・白後減傷 25%，持續 1 秒。不攻揮刀結束後減傷 25%，持續 2 秒。'},
  raid:{name:'千刃歸心',key:'千刃歸心',icon:30,stats:{'首領克制%':5},summary:'首領克制 +5%',
   desc:'首領克制 +5%。強化千刃一念，強化攻擊傷害 +10%。天門墜只需兩次強化攻擊即可發動，擴大範圍並追加一段傷害。鐵衣御姿態或滄瀾鎮海姿態施放御重巒，全隊會心傷害 +2%，持續 60 秒。'}
 }},
 中03:{name:'匿形 · 影刃',summary:'影刃 · 影的流派技能傷害 +4%',
  desc:'【影】造成的流派技能傷害 +4%。幫會聯賽擊殺敵人後可與屍體互動，易容並改變勢力。可主動結束，與模仿對象過近累計 10 秒會被識破。持續 60 秒，冷卻 120 秒。'}
}
const northPool=[
 {name:'無盡·回響',desc:'強化無盡·絕。第三段命中怪物時額外獲得一層充能，額外對怪物造成 80% 傷害。',note:'副本預設按第三段對怪物 +80% 試算，可切換整招作比較。額外充能不自動換算為施放次數。'},
 {name:'夢極·煥極',desc:'強化夢燼千一。白刃夢極期間，外功攻擊與全元素攻擊額外提升 2%，首領克制提升 3%。',note:'在入戰屬性與白刃夢極合併計算。'},
 {name:'荊軻·影絕',key:'荊軻·影絕',desc:'荊軻現匕傷害 +15%，獲得分支荊軻·影絕。向前斬擊造成範圍傷害，附帶重創與流血。復斬未擊殺目標時，限時內下一次荊軻系技能傷害 +50%。',note:'荊軻·影絕的刺秦對半血以下玩家增傷提高至 30%。復斬與半血情境另列，影絕預設含完整流血。'},
 {name:'百裂·涯夢',desc:'百裂千擊增加一段攻擊，傷害 +20%，可移動施放，對移動目標傷害加深 5%。期間持續觸發一夢千一，可用無盡·閃位移。疾風提供 15% 首領克制，風罡提供 20% 首領抵禦。',note:'副本預設木樁靜止，可切換移動目標。疾風僅套用於百裂千擊的副本傷害。風罡、追加段數與觸發次數不計入常駐面板。'}
]
const northArt=["var(--northArt0)","var(--northArt1)","var(--northArt2)","var(--northArt3)"]
const sidePool=[
 {name:'剎那·回斬',desc:'強化剎那，朝目標進行圓形斬擊（視為陷阱），施加鎖魂。斬擊期間可用燕迴風調整落點。\n鎖魂持續 8 秒，自身流派技能命中後每層附加 90% 傷害，共 4 層。派生的燕迴風或荊軻現匕途經鎖定敵人時，結算所有鎖魂層數，終結傷害每層 90%，倍率上限 900%。',note:'副本木樁可輸入附加次數、終結次數與結算層數。'},
 {name:'無盡·寂滅',key:'無盡·寂滅',desc:'無盡·滅獲得分支無盡·寂滅。提升影的繼承係數，使用時重置百裂千擊的冷卻。對怪物傷害提升，目標為非建築怪物時，額外重置荊軻現匕與荊軻·影絕的冷卻。\n二段消耗此技能召喚的所有影，發動終結攻擊。命中怪物時冷卻縮短 4 秒，非建築怪物額外縮短 3 秒，影存在時間減少 1 秒，最大終結傷害不變。',note:'對怪物額外傷害 +200%。消耗 1～5 刃，影繼承 30%／33%／36%／39%／42%。二段終結倍率 420%～660%。'},
 {name:'影攝魂·遁',key:'影攝魂·遁',desc:'解鎖影攝魂·遁，冷卻 3.88 秒，最多持續 15 秒。影遁僅對玩家生效，格擋比例 50%、流派抵禦 45%、遠程抗性 40%、輕功回復速度 +100%。\n解鎖見聞。夢隱或影遁期間優先鎖定周圍氣血百分比最低的敵人。',note:'每秒消耗 15 點極意。解除後流派抵禦和遠程抗性再保留 2 秒，暫時效果不計入常駐面板。'},
 {name:'影攝魂·反照',key:'影攝魂·反照',desc:'強化影攝魂，影繼承係數由 45% 提升至 65%，戰鬥期間影子持續至戰鬥結束。再次使用可架刀，移動不會中斷。架刀期間受到怪物攻擊時觸發彈刀與一段弧形反擊，反擊傷害倍率 420%。\n彈刀減傷 30%，減傷量不超過自身氣血上限的 40%，並回復 5% 最大氣血。反擊期間減傷 40%。反擊結束或架刀期間再次使用技能可更新架刀。幫會聯賽中彈刀不生效。',note:'副本木樁另列單次反擊、回血量及減傷上限。'}
]
const sideArt=["var(--sideArt0)","var(--sideArt1)","var(--sideArt2)","var(--sideArt3)"]
const southPool=[
 {name:'入夢·掠影步',desc:'強化入夢之光，額外驅散敵方 1 個有利效果。立即進入極意 8 秒，回復 30 點極意和 100% 輕功值，5 秒內輕功值回復速度提升 30%。\n掠影每驅散 1 個有利效果，自身傷害提高 1%，最多 4%，持續 8 秒。與無盡·疾風·戰的疾風互斥。',note:'競技木樁分列驅散 1 至 4 個效果的傷害，不計入常駐加成。'},
 {name:'無盡·疾風·戰',desc:'強化無盡·閃，提升位移距離。立即進入極意 1.5 秒，回復 15 點極意和 36% 輕功值，不打斷夢隱。施放其他流派技能可提前結束位移。試煉單人挑戰中位移距離略縮短。\n下次釋放技能時獲得疾風，流派技能傷害提升 4%，持續 8 秒。與入夢·掠影步的掠影互斥。',note:'競技木樁另列疾風期間的流派技能傷害，不計入常駐加成。'},
 {name:'碎影·霜魄',desc:'強化碎影，碎影·斬改為向前翻滾出刀。期間免控、減傷 15%。成功抵擋強控時，威力與減傷翻倍，同時回復極意、加速位移，免控效果進入 12 秒冷卻。',note:'抵擋強控的加成僅在成功觸發時生效。'},
 northPool[2]
]
const southArt=["var(--southArt0)","var(--southArt1)","var(--southArt2)","var(--southArt3)"]
const talentNames=[...northPool,...sidePool,...southPool].map(t=>t.name).concat(split('月輪 入夢之光 掠影 碎影·斬 碎影 極意 極影協襲 匿形 萬夫不敵 千刃歸心 碧血丹青 無盡・滅 無盡・寂滅 影攝魂 極影 天門墜 御重巒 四大皆空 善惡斷・白 不攻 千刃一念 一夢千一 白刃夢極 無盡·絕 荊軻現匕 復斬 百裂千擊 疾風 風罡 無盡·閃 剎那 鎖魂 燕迴風 無盡·滅 影遁 見聞 夢隱 架刀 彈刀 影刃')).sort((a,b)=>b.length-a.length)
const orbitWords=new RegExp(talentNames.join('|'),'g')
const goldSkills=html=>html.split(/(<[^>]+>)/).map(s=>s.startsWith('<')?s:s.replace(orbitWords,'<span class="orbitSkill">$&</span>')).join('')

const withArt=(list,art)=>list.map((item,i)=>({...item,art:art[i]}))
const talentGroups=defineWuyun('碎夢',{
 center,pools:{north:withArt(northPool,northArt),side:withArt(sidePool,sideArt),south:withArt(southPool,southArt)},
 defaults:{north:[2,3,0],side:[1,3],south:[1,0,2]},
 apply,skillStatus,combatEffects,northFactor,sideReport,arenaBuffs,bladeReport,highlight:goldSkills
})
const skillLinks=[
 [/^百裂千擊/,northPool[3]], [/^剎那/,sidePool[0]],
 [/^無盡·閃$/,southPool[1]], [/^入夢(之光|·掠影步)$/,southPool[0]],
 [/^碎影/,southPool[2]], [/^荊軻(現匕(·連擊)?|·影絕)$/,northPool[2]],
 [/^無盡·絕$/,northPool[0]],

]
const guards=['四大皆空','善惡斷·白','不攻']
function combatEffects(t,n,effect,active){
 if(t==='技能'&&active.has('萬夫不敵')&&guards.includes(n))
  effect('萬夫不敵',n==='不攻'?'揮刀結束後':'開啟技能後',n==='不攻'?2:1,{'傷害減免%':25},{off59:true,mutex:'萬夫不敵',resource:true})
}
function skillStatus(name,job=d.hero.job){
 if(borrowed(name))return ''
 if(job!=='碎夢'||!name)return ''
 const key=name.replace(/\s/g,'').replace(/[・．]/g,'·').replace('刹那','剎那')
 const p=d.hero.job===job?orbitData():{ranks:{},pools:{},lv:0}
 function box(title,on,rows,level=1){
  return '<div class="wy40 '+(on?'lit':'locked')+'" aria-label="'+title+(on?'已解鎖':'未解鎖')+'"><div class="wy40head"><span>'+title+'</span><span>'+(on?level+'級':'武韻解鎖')+'</span></div><div class="wy40body">'+rows.map(([label,val])=>'<div><span>'+label+'</span>'+(val?'<span>'+val+'</span>':'')+'</div>').join('')+'</div></div>'
 }
 if(guards.includes(key))return box('萬夫不敵',orbitHas('萬夫不敵',p),[[key==='不攻'?'揮刀結束後減傷':'開啟技能後減傷',key==='不攻'?'25%／2 秒':'25%／1 秒'],['流派抵禦','+5%']])
 if(key==='千刃一念')return box('千刃歸心',orbitHas('千刃歸心',p),[['首領克制','+5%'],['強化攻擊傷害','+10%'],['天門·歸心','強化攻擊 2 次後'],['額外一段','138.6%']])
 if(key==='一夢千一'||key==='夢燼千一')return box('煥極',!!talentOwner(p,talentGroups[0],1),[['白刃夢極期間'],['外功攻擊與全元素攻擊提升','2%'],['首領克制提升','3%']])
 if(key==='碧血丹青')return box('極影協襲',p.lv===2,[['技能造成傷害提升','20%']],2)
 if(key==='夢隱'||key==='影攝魂·遁')return box('見聞',!!talentOwner(p,talentGroups[1],2),[['進入夢隱或影遁的狀態下時'],['自身周圍百分比血量最低的敵人閃紅'],['期間優先鎖定百分比血量最低的敵人'],['可在夢隱技能描述中選擇開關']])
 if(['影攝魂','無盡·滅','無盡·寂滅'].includes(key))return box('極影協襲',p.lv===2,[['釋放後自身進入「極影」狀態'],['若干殘影同步自身的所有行為'],['期間傷害提升5%、傷害減免20%'],['優先以無盡・滅／無盡・寂滅觸發']],2)
  +box('影刃',p.ranks.中03,[['影造成的流派技能傷害提高','4%']])
  +(key!=='影攝魂'?box('寂滅',!!talentOwner(p,talentGroups[1],1),[['消耗 1～5 刃的影繼承','30%～42%'],['二段終結','420%～660%'],['命中怪物減少冷卻','4 秒／非建築共 7 秒']]):box('反照',!!talentOwner(p,talentGroups[1],3),[['影繼承係數提升至65%'],['在戰鬥時，影子不再消失，直至戰鬥結束後。'],['技能期間再次使用技能可以架刀。'],['在此期間受到怪物攻擊後，觸發彈刀和一段弧形反擊。'],['反擊傷害倍率','420%'],['幫會聯賽中彈刀不生效'],['彈刀受到的傷害降低30%，並回復5%最大生命值血量。'],['降低的傷害不超過自身最大生命值的40%。'],['反擊過程中受到的傷害降低40%。'],['反擊結束或使用技能可以更新架刀。']]))
 return skillLinks.filter(([re])=>re.test(key)).map(([,t])=>{
  const on=talentGroups.some(g=>g.list.some((v,i)=>v.name===t.name&&talentOwner(p,g,i)))
  if(t===northPool[0])return box('回響',on,[['技能第三段命中怪物時'],['額外獲得一層充能'],['額外對怪物造成80%的傷害。']])
  if(t===southPool[1])return box('疾風・戰',on,[['位移距離提升，下一次釋放技能時'],['流派技能傷害提升','4%/8秒'],['不會打斷夢隱的隱身狀態'],['同時立即進入極意狀態','1.5秒'],['回復極意','15'],['輕功值','36%']])
  if(t===northPool[3])return box('涯夢',on,[['獲得15%首領克制'],['增加一段攻擊'],['技能造成傷害提升20%'],['可移動施放並對移動目標傷害加深5%'],['技能期間獲得20%首領抵禦'],['並持續觸發一夢千一']])
  if(t===sidePool[0])return box('回斬',on,[['技能形態變化為朝目標進行一段圓形斬擊'],['動作期間可按下燕迴風調整位置'],['並對技能目標施加鎖魂印記'],['8秒內自身流派技能命中後附加傷害'],['派生燕迴風或荊軻現匕途經當前鎖定的敵人後'],['結算所有鎖魂層數'],['回斬施加鎖魂','4 層／8 秒'],['附加與終結傷害','各 90%／層'],['終結倍率上限','900%']])
  if(t===northPool[2])return box('刺秦',on,[['技能造成傷害提升','15%'],...(key==='荊軻·影絕'?[['對半血以下玩家該傷害提升效果翻倍']]:[]),['若斬擊沒有擊殺玩家，則一定時間內下一次使用該技能時傷害增加50%。']])
  if(t===southPool[0])return box('掠影步',on,[['立即進入極意','8秒'],['極意回覆','30'],['輕功值回覆','100%'],['輕功值回覆速度','30%'],['每驅散1個有利效果傷害提高','1%/8秒'],['最多提高','4%/8秒']])
  return box(t.name.split('·').slice(1).join('·'),on,t.desc.split('\n').map(v=>[v]))
 }).join('')
}
function bladeReport(a,m,r){
 if(m.name!=='荊軻·影絕'||!shadowReady())return ''
 return '<p>刺秦 · 半血以下 '+fmt(r.avg*1.30/1.15)+'　｜　未擊殺後復斬 '+fmt(r.avg*1.5)+'</p>'
}
function arenaBuffs(a,m,r){
 const v=a.競技天賦,lines=[]
 if(!v)return ''
 if(v[1]&&schoolMove(m))lines.push('疾風 · 流派技能 +4%　'+fmt(r.avg*1.04))
 if(v[0])lines.push('掠影 · 驅散 1～4 個效果<br>'+[1,2,3,4].map(n=>'+'+n+'%　'+fmt(r.avg*(1+n/100))).join(' ／ '))
 return lines.length?'<p>'+goldSkills(lines.join('<br>'))+'<br><small>8 秒內單招期望傷害，疾風與掠影互斥，未併入上方數值。</small></p>':''
}
function sideReport(a,t,pve){
 const v=a.通用進階
 if(!v)return ''
 const unit=(name,rate)=>dreamExtraHit(a,t,pve,name,rate)
 const lines=[]
 if(v[0])lines.push('剎那·回斬 ｜ 鎖魂每層 '+fmt(unit('鎖魂',90))+'，四層終結 '+fmt(unit('鎖魂',360))+'，終結上限 '+fmt(unit('鎖魂',900)))
 if(v[3]&&pve)lines.push('影攝魂·反照 ｜ 單次反擊 '+fmt(unit('反照',420))+'，回復氣血 '+fmt(a.氣血上限*.05)+'，彈刀減傷上限 '+fmt(a.氣血上限*.4))
 return lines.length?'<p>'+goldSkills(lines.join('<br>'))+'<br><small>單次估值採攻擊與元素同倍率。副本僅按「碎夢追加傷害」填寫的次數計入。</small></p>':''
}
function northFactor(a,m,pve,single=true,z=d.calc){
 const v=a.副本天賦||[]
 const name=m.name.trim().replace(/[・．]/g,'·')
 if(name==='碧血丹青'&&a.極影協襲)return 1.2
 if(v[0]&&pve&&name==='無盡·絕'&&(m.drawIndex===2||z.回響範圍==='整招估算'))return 1.8
 if((v[2]||a.競技天賦?.[3])&&name.startsWith('荊軻'))return (name.startsWith('荊軻現匕')||name==='荊軻·影絕'?1.15:1)
 if(v[3]&&name.startsWith('百裂千擊'))return 1.2*(!pve||z.百裂目標==='移動'?1.05:1)*(pve?1.15:1)
 return 1
}

function apply(s,p){
 const [active,shared,south]=talentGroups.map(g=>g.list.map((t,i)=>!!talentOwner(p,g,i)))
 if(p.lv===2)s.極影協襲=true
 if(south.some(Boolean))s.競技天賦=south
 if(shared.some(Boolean))s.通用進階=shared
 if(active.some(Boolean))s.副本天賦=active
 // 煥極只在白刃夢極期間生效，由入戰屬性一併結算。
}
})()
