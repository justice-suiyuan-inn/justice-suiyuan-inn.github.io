const book=Object.fromEntries(["碎夢","龍吟","鐵衣","九靈","玄機","血河","神相","素問","潮光","滄瀾"].map(k=>[k,skillPacks[k].order||Object.keys(skillCatalogue[k]).join(' ')]))
book.江湖與百家=''
book.群俠與絕技=[...skillPacks.群俠.preferred,...skillPacks.絕技.preferred].join(' ')
const schools=Object.keys(book).slice(0,10),traits={
碎夢:'一夢千一 夢燼千一 蝕殘月 刀意',龍吟:'龍泉鳴 龍泉聽濤 劍骨淩 狂霆溯空 劍心',鐵衣:'反擊風暴 反擊乾坤 百戰金甲 禦日吞天',九靈:'爆靈 爆蠱焚神 聚靈 催魂蠱 役魂術',玄機:'穿雲滅 穿雲驚魄 藏巧 裂星',血河:'天傷 天傷·血戰 血盾 堅骨靈根 熾骨焚城 烈焰槍',神相:'丹焰凝冰 冰焰鳴決 妙音入神',素問:'素心 天問 聖心天沐 不負東籬 清輝抱玉',潮光:'瀚海流深 瀚海無極',滄瀾:'麟佑',江湖與賽季:'弈策制變 雲中夢隱 金鼓博徒 孤身破陣 一線牽 絕聖棄智',其他待核對:'向天歌 雪魄 逐浪 握樞'}
const notes={夢燼千一:'擊殺後縮短夢隱冷卻，短暫減傷。',龍泉聽濤:'換劍後增強技能，另有 5% 減傷忽視。',反擊乾坤:'御姿態減傷，破姿態增傷。',爆蠱焚神:'強化召喚持續傷害，對玩家有週期性傷害。',穿雲驚魄:'延後化物遊心衰減，鷹掠回復輕功。', '天傷·血戰':'消耗槍魂增加攻擊及元素攻擊。',冰焰鳴決:'消耗音符時提高會心及會心抗性。',聖心天沐:'氣血健康時提高全技能增強及抵禦。',瀚海無極:'劍鋒增加流派克制，沐澤增加防禦。',瀚海流深:'公告列出流派技能增傷 8%，劍鋒或沐澤狀態另有條件，請按面板核對。'}
const split=s=>s.split(' '),opt=(a,v)=>a.map(x=>'<option'+(x===v?' selected':'')+'>'+x+'</option>').join('')

for(const [cat,names] of Object.entries(skillCatalogue)){
 if(['百家','絕技','群俠'].includes(cat))continue
 const before=book[cat]?split(book[cat]):[]

 book[cat]=[...new Set([...before,...Object.keys(names)])].join(' ')
}

book.碎夢=split(book.碎夢).filter(n=>!stages41.has(n)&&n!=='斬滅').join(' ')
book.江湖與百家=Object.keys(skillCatalogue.百家).join(' ')
book.群俠與絕技=[...new Set([...split(book.群俠與絕技),...Object.keys(skillCatalogue.群俠),...Object.keys(skillCatalogue.絕技)])].join(' ')
const roster=Object.entries(traits).flatMap(([g,s])=>split(s).map(name=>({name,g})))
const db=[]
function catalogue(type,names,note){names.split(' ').forEach(n=>db.push([type,n,note]))}
catalogue('內功','墜虛燼','4 火＋1 隨機。提高全技能增強，攻擊時依目標提高破防或流派克制，素心改為提高治療強度。')
function ember227(spirit){
 return spirit?{skill:4,pierce:3750,player:2250,heal:1500}:{skill:3,pierce:3000,player:1800,heal:1200}
}
function emberText227(spirit){
 const v=ember227(spirit)
 return (spirit?'依檔案增量推算，待實測。':'')+'4 火＋1 隨機。全技能增強 +'+v.skill+'%（按 1 層）。攻擊怪物時破防 +'+v.pierce+'，攻擊玩家時流派克制 +'+v.player+'，素心改為治療強度 +'+v.heal+'，持續 10 秒。公平論武數值降低，降幅未確認。'
}
catalogue('內功','逢虛','六枚萬能元素優先補高階周天。提高傷害與治療，戰鬥時再增加攻擊及元素攻擊。')
catalogue('內功','熔甲','依套路走元素傷害與忽抗，或內外功傷害與破防。兩條路線擇一計入。')
catalogue('內功','破霄摧星','稀有。施放技能有機會強化會心並追加最多四次傷害，靈韻可延長時間及增加次數。')
catalogue('內功','蕩江鬥','至多開啟兩種周天時，依主元素強化會傷、流派傷害、治療、攻擊或減傷。')
catalogue('內功','破戟 嘯淩雲 珠明','新增普通內功。效果與數值待遊戲內百科核對。')
catalogue('內功','貫山月 汲川 梵鈴訣','攻略提及，特性與數值待台服實測。')
catalogue('裝備','巫陵·淩淵溯潮槍 千弈·連橫同契珞 藍無意·風月盡歡顏','通用獨珍。請比對穿戴前後的面板差值。')
catalogue('裝備','鳴鑼瑞獅·繡眼金睛 朱顏·卻火神翎','副本獨珍。僅在副本生效的增益勿計入幫戰。')
catalogue('裝備','無常·亦有道 孟別緒·寄音離弦帶','競技獨珍。常駐與觸發後的數值可分別放入兩套方案。')
catalogue('周天','金周天','三級增益期間可觸發三次額外 65% 會傷，勿直接當常駐。')
catalogue('周天','木周天','一級提高流派技能傷害，二級調整真實傷害上限並追加對怪傷害。')
catalogue('周天','水周天','三級延長增益時間，治療收益不列入攻擊試算。')
catalogue('周天','火周天','一級加首領克制，三級有常駐傷害及治療加成，戰鬥越久另有增益。')
catalogue('周天','土周天','三級增加常駐防禦和全技能減免，受到攻擊另有增益。')
catalogue('打造','青刃掠森','武器。提高全元素攻擊與首領克制，對怪物可觸發木傷害。')
catalogue('打造','層巒蘊力','武器。每五秒蓄一層，上限四層，攻擊消耗蓄力追加土傷並提升攻擊與克制。')
catalogue('打造','倚嶽擎虹','武器。強化技能可增益附近隊友及自己，附近無隊友時自身收益加倍。')
catalogue('打造','疊瑛償露','護腕／甲胄。增加防禦，每五秒累積一次受重擊回血機會，最多兩次。')
catalogue('打造','逐潮凝鎧','護腕／甲胄。受擊產生護盾，護盾消失時依剩餘時間增加技能減免。')
catalogue('打造','承念抵厄','護腕／甲胄。提供減傷，戰鬥中每六秒隨機增加防禦或全元素抗性，也可能同時增加。')
catalogue('特質','弈策制變','將部分溢出命中或低收益會心轉為攻擊或元素攻擊。請使用轉換後面板。')
catalogue('特質','雲中夢隱','通用防禦特質。格擋時有 25% 機率完美格擋，化影可抵擋一次怪物高額傷害。')
catalogue('其他','赤霄熔金','六部位依序提升打造基礎屬性，每個部位一次，限本賽季。')
catalogue('其他','戒指玉魄','四孔的力量或氣海加成提高。請填轉換後的攻擊。')
catalogue('其他','清溪·熔金砂','新賽年強化材料。套裝與部位加成依強化後面板計入。')
for(const {name,g} of roster)if(!db.some(x=>x[1]===name))catalogue('特質',name,g+' · '+(notes[name]||'名稱索引，版本與適用條件請核對遊戲說明。'))
for(const [g,names] of Object.entries(book))catalogue('技能',names,g+' · 技能或分支，請依遊戲說明設定數值。')
const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=x=>Number.isFinite(x)?String(+x.toFixed(1)):'—',pct=x=>Number.isFinite(x)?percent(x*100):'—',gain=(a,b)=>b?(a===b?'0%':(a>b?'+':'−')+(pct(Math.abs(a-b)/b))):'—',cap=x=>Math.min(1,Math.max(0,x)),sum=arr=>arr.reduce((a,b)=>a+b,0)
function percent(x){
 if(!Number.isFinite(x))return '—'
 return (Math.abs(x)>0&&Math.abs(x)<0.01?String(+x.toPrecision(3)):x.toFixed(2))+'%'
}
const base={氣血上限:997143,力量:1258,氣海:317,根骨:360,身法:1323,耐力:872,移動速度:6,輕功:108,幸運:20,武蘊等級:89,武蘊階段:3,總評:887807,副本進攻能力:508438}
const atk={最小攻擊:25538,最大攻擊:29361,命中:10892,會心:17620,'會心傷害%':150,破盾:60,元素攻擊:12693,控制增強:0,流派克制:1034,'流派克制%':4,怪物克制:20284,'怪物克制%':39,首領克制:40568,技巧克制:2709,忽視元素抗性:5554,破防:23093,技能增強:0,'技能增強%':2,'增傷%':0}
const def={防禦:31436,格擋:8356,會心抗性:8468,'會心防禦%':0,氣盾:120,元素抗性:7539,控制抗性:0,流派抵禦:902,'流派抵禦%':0,怪物抵禦:2080,'怪物抵禦%':0,'傷害減免%':4,技能減免:0,'技能減免%':0,'技能傷害減免%':0,外功防禦:30295,內功防禦:32577,外功格擋:7990,內功格擋:8722,抗外會心:8710,抗內會心:8226}
const sample={...base,...atk,...def},dummy={名稱:'團本木樁，淨土',防禦:50365,格擋:9792,會心抗性:9792,抵禦:47548,元素抗性:9792}
// 圖 5 的傷害換算仍使用原本的滿裝 sample，角色基值獨立保存。
const naked=Object.freeze({...Object.fromEntries(Object.keys(sample).map(k=>[k,0])),攻擊速度:1,攻擊範圍:1,建築克制:0,'建築克制%':0,
 氣血上限:11228,力量:90,氣海:90,根骨:93,身法:93,耐力:91,移動速度:6,輕功:108,幸運:20,武蘊等級:89,武蘊階段:3,總評:44797,副本進攻能力:3440,
 最小攻擊:386,最大攻擊:526,命中:101,會心:600,'會心傷害%':150,破盾:60,元素攻擊:50,破防:180,
 防禦:666,格擋:77,會心抗性:142,氣盾:120,元素抗性:40,外功防禦:666,內功防禦:666,外功格擋:77,內功格擋:77,抗外會心:142,抗內會心:142})
const ironAttack=Object.freeze({...naked,總評:44897,武蘊階段:4,氣血上限:13473,耐力:92,會心:188,副本進攻能力:3452,
 防禦:1622,外功防禦:1622,內功防禦:1622,會心抗性:143,抗外會心:143,抗內會心:143,
 怒氣:0,怒氣上限:300,攻擊速度:1,攻擊範圍:1,內功最小攻擊:386,內功最大攻擊:526})
const tianwen=Object.freeze({...naked,總評:44522,武蘊階段:4,副本進攻能力:3377,氣血上限:9628,身法:92,
 最小攻擊:356,最大攻擊:496,命中:76,會心:147,破盾:0,元素攻擊:20,元素抗性:0,氣盾:680,
 防禦:546,外功防禦:546,內功防禦:546,格擋:76,外功格擋:76,內功格擋:76,
 會心抗性:72,抗外會心:72,抗內會心:72,'怪物克制%':20,技能增強:0,技能減免:0})
const suxin=Object.freeze({...tianwen,副本進攻能力:0,副本治療能力:19644,治療強度:937,
 防禦:985,外功防禦:985,內功防禦:985,氣盾:1030,'怪物克制%':0})
const schoolBases=Object.freeze({
 鐵衣:Object.freeze({...ironAttack,氣血上限:14596,氣盾:144,'傷害減免%':5,'怪物抵禦%':15,副本進攻能力:0,防守能力:599}),
 碎夢:naked,素問:tianwen,
 潮光:Object.freeze({...naked,總評:43912,副本進攻能力:3446,會心:188,武蘊等級:0,武蘊階段:0}),
 九靈:Object.freeze({...naked,總評:44368,武蘊階段:4,副本進攻能力:3440,身法:92,輕功:106,命中:100,會心:187,
  '會心傷害%':155,格擋:76,外功格擋:76,內功格擋:76}),
 滄瀾:Object.freeze({...naked,總評:44927,副本進攻能力:3442,身法:94,耐力:92,幸運:30,命中:102,會心:190,
  怪物克制:0,'怪物克制%':0.9,防禦:672,外功防禦:672,內功防禦:672,格擋:78,外功格擋:78,內功格擋:78,
  會心抗性:673,抗外會心:673,抗內會心:673}),
 血河:Object.freeze({...naked,總評:44512,副本進攻能力:3289,氣血上限:20728,會心:188,首領克制:680,怪物克制:340,輕功:104,最小攻擊:386,最大攻擊:526,不屈:0,不屈上限:100}),
 玄機:Object.freeze({...naked,武蘊階段:4,總評:44562,耐力:92,命中:480,會心:194,
  防禦:672,外功防禦:672,內功防禦:672,會心抗性:143,抗外會心:143,抗內會心:143,
  '技能增強%':2,副本進攻能力:3448})
})
const baseFor=(job,stance=d.hero.stance,suMode=d.hero.suMode)=>job==='素問'&&suMode==='素心'?suxin:job==='鐵衣'&&stance==='破'?ironAttack:Object.hasOwn(schoolBases,job)?schoolBases[job]:naked
const equipped=x=>!!x.name.trim()&&!x.off
const slots=split('頭盔 護腕 手套 衣服 腰帶 鞋子 武器 項鍊 飾品一 飾品二 戒指一 戒指二'),types=split('裝備 特質 內功 武蘊'),aff=['攻擊','外功攻擊','內功攻擊',...Object.keys(def).slice(15),...Object.keys(atk),...elementStats,'忽視防禦%','忽視全元素抗性%',...Object.keys(def).slice(0,15),'氣血上限','氣血回復','力量','氣海','身法','根骨','耐力','總評','副本進攻能力','防守能力','治療強度','副本治療能力','移動速度','幸運','輕功','抵禦','全元素抗性','會心率%','命中率%','首領克制%','建築克制','建築克制%','首領抵禦','首領抵禦%','攻擊速度','攻擊範圍'],listOf=t=>db.filter(a=>a[0]===t).map(a=>a[1]),array=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),mod=(key='攻擊')=>({key,val:0}),item=(name='')=>({name,mods:[]})
const gear=()=>Object.fromEntries(types.map((t,i)=>[t,array([12,6,6,4][i],()=>item())]))
const mainElements={碎夢:'金',素問:'風水',九靈:'風',龍吟:'雷',神相:'風火冰',血河:'火',鐵衣:'土',玄機:'風',潮光:'水',蒼瀾:'水',滄瀾:'水'}
const innerElements={'元素·謫仙島':'金雷木','元素·藥王谷':'風水木','元素·碧血營':'土火金','元素·逐浪灣':'水冰雷','元素·白帝城':'冰火風'}
const innerRegion={碎夢:'元素·謫仙島',龍吟:'元素·謫仙島',素問:'元素·藥王谷',九靈:'元素·藥王谷',血河:'元素·碧血營',鐵衣:'元素·碧血營',潮光:'元素·逐浪灣',滄瀾:'元素·逐浪灣',蒼瀾:'元素·逐浪灣',玄機:'元素·白帝城',神相:'元素·白帝城'}
function syncInnerRegion(x){
 // 轉職與載入舊配裝時只換詞條名稱，包含暫停套用及未開放的詞條。
 const region=innerRegion[x.hero.job]
 if(!region)return
 for(const g of [...x.hero.load.內功.map(item=>item.gem),...(x.gems||[])])
  for(const line of g?.lines||[])if(Object.hasOwn(innerElements,line.key))line.key=region
}
const mainElementText=job=>[...(mainElements[job]||'')].join('、')
const innerKeys=split('未選擇 靈韻 力量/氣海 身法 破防 攻擊 最小攻擊 最大攻擊 元素攻擊 會心 命中 破盾 根骨 耐力 氣血上限 防禦 內功防禦 外功防禦 氣盾 內功氣盾 外功氣盾 格擋 內功格擋 外功格擋 元素抗性 內功元素抗性 外功元素抗性 會心抗性 抗內會心 抗外會心 首領克制 內功克制 外功克制 內功抵禦 外功抵禦')
innerKeys.splice(innerKeys.indexOf('元素攻擊')+1,0,...Object.keys(innerElements))
const gem=name=>({...item(name),lv:25,lines:[{key:'氣血上限',val:24491},...array(7,()=>mod('未選擇'))]})
function spiritOn(g){return !!g?.lines.slice(1,active(g)).some(m=>m.key==='靈韻')}
function innerCurrent(x,g){
 if(!x?.twInner)return x
 const [base,bonus]=x.a.split(' 靈韻：')
 if(!bonus)return spiritOn(g)?{...x,a:base+'（尚無靈韻資料，暫依一般效果。）'}:x
 if(!spiritOn(g))return {...x,a:'一般效果｜'+base}
 if(x.ember227)return {...x,a:'靈韻效果｜'+bonus}
 if(x.sp37)return {...x,a:'靈韻效果｜'+bonus}
 const text={
  日月兩儀:()=>base.replaceAll(' 5%',' 7.5%'),
  昆吾斷玉:()=>base.split('施放技能')[0]+'施放技能時有機率直接獲得滿層 24% 會心傷害，持續 16 秒，冷卻 20 秒。',
  破霄摧星:()=>base.replace('10 秒','15 秒').replace('4 次','6 次'),
  灼鋒淨域:()=>base.replace('90%','135%').replace('1200 點','1800 點').replace('750 點','1125 點').replace('提高治療強度。','提高治療強度，增益與額外治療提高 50%。'),
  俯仰太虛:()=>base.replaceAll('3 秒','4 秒'),
  不動明王:()=>base+bonus,
  蕩劍揚波:()=>base.replace('5 次','8 次'),
  凜風絕刃:()=>base.replace('400 點','600 點').replace('60%','90%'),
  萬化冥合:()=>base.replace('60%','100%'),
  絕電飛光:()=>base+bonus
 }
 return {...x,a:'靈韻效果｜'+(text[x.n]?.()||base+bonus)}
}
function innerApply(s,g,job){
 add(s,'氣血上限',24491)
 if(!g)return
 for(let {key,val} of g.lines.slice(1,active(g))){
  if(key==='未選擇'||key==='靈韻')continue
  if(Object.hasOwn(innerElements,key)){
   for(const e of innerElements[innerRegion[job]||key])add(s,e+'攻擊',val)
   continue
  }
  if(key==='力量/氣海')key=attackKey(job)==='外功攻擊'?'力量':'氣海'
  add(s,key,val)
 }
}
const ref=[['荊軻·影絕',146,474.50],['無盡·絕',83,346.48],['無盡·寂滅',20,319.22],['百裂千擊',146,272.94],['燼海焚蓮',9,197.75],['一夢千一',109,154.01],['碧血丹青',17,141.61],['尺斷驚濤',10,131.53],['內功·灼鋒淨域',117,81.95],['一夢千一·斬滅',415,81.15]]
ref.push(['其餘傷害',1,+(2560.08-sum(ref.map(r=>r[2]))).toFixed(2)])
const move=(name='普通攻擊',count=0,total=0)=>({studyMode:'',name,count,original:name,baseCount:count,ref:total,mode:total?'圖 5 參照':'手填倍率',rate:total?0:100,flat:0,elem:total?0:100,hits:1,kind:'自身'})
const timing={interval:0,first:0,hpWhen:'停用',hpLimit:30,hpBonus:0}
const forgeSlots=[6,1,3,4,5,7],socketSlots=[[6,6],[0,4],[2,3],[4,3],[3,6],[7,4],[10,3],[11,3]]
const enhanceKeys=['防禦 破防','防禦 破防','命中 元素抗性','氣血上限 元素攻擊','格擋 元素抗性 忽視元素抗性','格擋 元素抗性 忽視元素抗性','最小攻擊 最大攻擊 元素攻擊','最小攻擊 最大攻擊 會心抗性','會心 會心抗性','會心 會心抗性','命中 格擋','命中 格擋'].map(s=>split(s))
const stoneKeys=['空孔','外功破防','外功防禦','內功破防','內功防禦','攻擊','命中','會心','破防','元素攻擊','忽視元素抗性','破盾','氣血上限','防禦','格擋','氣盾','元素抗性','會心抗性','力量','氣海','身法','根骨','耐力','首領克制','流派克制','流派抵禦','最小攻擊','最大攻擊','治療強度']
const jadeGroups=[['攻擊',[6,7,10,11]],['防禦',[0,3,4,2]]]
const jadeType=i=>jadeGroups.find(([,ids])=>ids.includes(i))?.[0]
const jadeName=n=>typeof n==='string'?n.trim().slice(0,36):''
const jadeLevel=n=>Number.isInteger(n)&&n>=1&&n<=6?n:1
// 名稱、截圖等級、攻防各自的屬性／當前值／升一級增量。可另指定已確認的各級數值。
const jadeSource=[
 ['臨風青玉',1,['忽視元素抗性',112,112],['耐力',28,23]],
 ['太湖玉',1,['破防',62,62],['外功防禦',124,124,{1:124,2:248,4:496}]],
 ['峨眉玉',2,['破防',124,62],['內功防禦',248,124]],
 ['蒼嶺玉',2,['流派克制',136,68],['流派抵禦',136,68]],
 ['碧水玉',1,['攻擊',31,44],['氣血上限',665,665]],
 ['紫金玉',3,['破盾',111,37],['氣血上限',1995,665]],
 ['乘風玉龍',2,['流派克制',186,124],['流派抵禦',186,124]],
 ['青嵐玉符',2,['會心',75,44],['會心抗性',75,44]],
 ['清霜玉笏',1,['攻擊',68,68],['氣血上限',1094,1094]],
 ['丹霞玉',3,['命中',69,19],['格擋',69,19]],
 ['藏鋒玉玦',1,['元素攻擊',49,44],['元素抗性',31,37,{1:31,3:105}]]
]
const jadeValues=[],windJade='臨風青玉'
const windSlot=i=>i===3||i===6
const specialHole=(i,j)=>windSlot(i)&&j===5
const jadeFive=level=>13+(level-1)*12
const jadeSets=[]
function soul(slot,title,names,stats,seen,extra=false){
 jadeSets.push({slot,title,names:split(names),stats,seen,extra})
}
soul(6,'梅映雪','峨眉玉 碧水玉 青嵐玉符',{攻擊:75},[3,4])
soul(6,'寒梅映雪','峨眉玉 碧水玉 蒼嶺玉 青嵐玉符',{攻擊:75,身法:jadeFive},[1,2])
soul(6,'寒梅映雪凝','峨眉玉 碧水玉 蒼嶺玉 青嵐玉符 藏鋒玉玦',{攻擊:75,身法:jadeFive,元素抗性:43},[1,2,3])
soul(6,'銜煙雨',windJade,{元素攻擊:58},[3,4],true)
soul(0,'映山影','碧水玉 紫金玉 藏鋒玉玦',{會心抗性:62},[1,2])
soul(0,'溪映山影','碧水玉 紫金玉 藏鋒玉玦 乘風玉龍',{會心抗性:62,根骨:jadeFive},[1,2,3])
soul(2,'觀山月','太湖玉 峨眉玉 清霜玉笏',{內功防禦:162,氣血上限:1025},[1,2])
soul(4,'凝碧波','蒼嶺玉 紫金玉 清霜玉笏',{外功防禦:162,氣血上限:1025},[2,3])
soul(3,'鎮嶽擎','丹霞玉 蒼嶺玉 青嵐玉符',{氣血上限:2860},[2,3])
soul(3,'鎮嶽擎霄','碧水玉 丹霞玉 蒼嶺玉 青嵐玉符',{氣血上限:2860,耐力:jadeFive},[1,2])
soul(3,'鎮嶽擎霄漢','碧水玉 丹霞玉 蒼嶺玉 青嵐玉符 清霜玉笏',{氣血上限:2860,耐力:jadeFive,元素抗性:43},[1,2,3])
soul(3,'銜煙雨',windJade,{攻擊:91},[2,3],true)
soul(7,'柳扶風','峨眉玉 丹霞玉 清霜玉笏',{會心:28},[3,4])
soul(7,'垂柳扶風','峨眉玉 丹霞玉 清霜玉笏 乘風玉龍',{會心:28,氣血上限:870,氣海:6},[2,3])
for(const ring of [10,11])soul(ring,'醉春風','峨眉玉 丹霞玉 藏鋒玉玦',{命中:62,格擋:68},[3,4])

for(const [name,at,atkRow,defRow] of jadeSource){
 for(const [kind,entry] of [['攻擊',atkRow],['防禦',defRow]]){
  if(!entry)continue
  const [key,current,step,known] = entry
  for(let level=1;level<=6;level++){
   const val=known?.[level]??(current+(level-at)*step)
   jadeValues.push({name,kind,key,level,val,step})
  }
 }
}
const jadeStat=k=>['外功破防','內功破防'].includes(k)?'破防':k
function jadeLabel(k,kind){
 const key=jadeStat(k)
 return kind==='攻擊'&&['攻擊','命中','破防','破盾'].includes(key)?attackKey(d.hero.job).slice(0,2)+key:key
}
function jadeGuide(){
 const cell=r=>r?jadeLabel(r.key,r.kind)+' +'+r.val+' · 每級 +'+r.step:'待補'
 return fold('玉石圖鑑　·　1 級與升級增量','<p>攻擊、命中、破防與破盾隨職業切換內外功，會心共用。防禦依玉石標示計算。玉石每級固定增加。玉魂的身法、根骨、耐力依前三級 +13、+25、+37 計算，4 至 6 級沿用每級 +12。自訂值優先。</p>'+jadeSource.map(([name])=>{
  const base=kind=>jadeValues.find(r=>r.name===name&&r.level===1&&r.kind===kind)
  return '<div class="shopCard"><b>'+name+'</b><div>攻擊部位　'+cell(base('攻擊'))+'</div><div>防禦部位　'+cell(base('防禦'))+'</div></div>'
 }).join(''),'jadeGuide')
}
function jadeRecords(rows){
 if(!Array.isArray(rows))return []
 return rows.slice(0,200).filter(r=>jadeName(r?.name)&&['攻擊','防禦'].includes(r.kind)&&r.level===jadeLevel(r.level)&&stoneKeys.includes(r.key)&&r.key!=='空孔'&&Number.isFinite(r.val)&&r.val>0&&r.val<=1e9).map(r=>({name:jadeName(r.name),level:r.level,kind:r.kind,key:r.key,val:r.val}))
}
const weaponRolls={
 最小攻擊:['43～777','648～1511'],最大攻擊:['53～950','791～1846'],
 元素攻擊:['29～530','442～1031']
}
const craftColors=['藍','紅','紫','橙']
const weaponArts=[
 {name:'燃天燼世',type:'副本 · 攻擊',trigger:q=>'命中怪物引發狂焰，造成 180% 攻擊的範圍火傷，並燃燒 6 秒，每秒造成 45% 攻擊的火傷。冷卻 10 秒。'+(q>=2?'命中處另引發小型狂焰。':'')+(q===3?'燃心畫境內，怪物累計受到 3 次狂焰傷害後，受傷提高 10%，持續 3 秒。':'')+'治療姿態使隊友此特技傷害提高 '+[0,15,20,25][q]+'%。'},
 {name:'嘯鯨掀濤',type:'通用 · 攻擊',trigger:q=>'命中後有 50% 機率吸收目標 '+[0,600,800,1000][q]+' 點防禦轉為自身攻擊，對該目標傷害提高 '+[0,2,3,4][q]+'%，持續 10 秒，冷卻 15 秒。'},
 {name:'照罪赦淵',type:'通用 · 攻擊',fixed:q=>({攻擊:[0,600,800,1000][q],會心:[0,300,400,500][q]}),trigger:q=>'命中累積罪業，滿 5 層後每秒造成 '+[0,45,60,75][q]+'% 攻擊的火傷，對怪物提高且有上限。附加 25% 重創，持續 5 秒，每個目標獨立冷卻 10 秒。'},
 {name:'裁諭破願',type:'副本 · 攻擊',trigger:q=>'戰鬥中每 5 秒判定善惡。善時首領克制 +800（治療姿態改為治療強度）、全元素攻擊 +500、會心傷害 +6%，持續 5 秒。惡時隨機獲得一種增益。判善機率與增益效果各提高 '+[0,10,30,50][q]+'%。'},
 {name:'青刃掠森',type:'副本 · 攻擊',blue:true,fixed:q=>({首領克制:[480,720,960,1200][q],元素攻擊:[300,450,600,750][q]}),trigger:q=>'命中怪物有 50% 機率造成流血，每秒造成 '+[40,60,80,100][q]+'% 攻擊的木傷，有傷害上限。治療姿態改為治療友方。持續 3 秒，冷卻 6 秒。'},
 {name:'層巒蘊力',type:'競技 · 攻擊',blue:true,trigger:q=>'每 5 秒累積 1 層蘊力，最多 4 層。攻擊消耗全部層數，附加 '+[100,150,200,250][q]+'% 攻擊的土傷，有傷害上限。每層攻擊 +'+[200,300,400,500][q]+'、流派克制 +'+[0.2,0.3,0.4,0.5][q]+'%，持續 8 秒，冷卻 10 秒。'},
 {name:'倚岳擎虹',type:'通用 · 輔助',blue:true,trigger:q=>'戰鬥中施放強化技能，自身和附近隊友攻擊 +'+[320,480,640,800][q]+'、全元素攻擊 +'+[200,300,400,500][q]+'，不可疊加。附近無隊友時自身效果翻倍。持續 12 秒，冷卻 15 秒。'}
]
const armorDR=q=>({'傷害減免%':q+1})
const armorArts=[
 {name:'疊瑛償露',type:'通用 · 防禦',fixed:q=>({防禦:[0,900,1200,1500][q]}),trigger:q=>'戰鬥中每 5 秒獲得 1 枚神瑛，最多持有 2 枚。單次受傷超過氣血上限 15% 時，消耗 1 枚回復實際傷害的 '+[0,10,15,20][q]+'% 氣血，不受重創影響，回復量有上限。'},
 {name:'逐潮凝鎧',type:'通用 · 防禦',trigger:q=>'受擊後獲得相當於氣血上限 '+[0,4,6,8][q]+'% 的護盾，有上限。持續 6 秒，冷卻 10 秒。護盾消失時依剩餘時間提高全技能減免，最多 +'+[0,1200,1600,2000][q]+'，持續 8 秒。'},
 {name:'承念抵厄',type:'通用 · 防禦',fixed:armorDR,trigger:q=>'戰鬥中每 6 秒隨機獲得防禦 +'+[0,900,1200,1500][q]+'、全元素抗性 +'+[0,300,400,500][q]+' 其中一項或兩項，持續 6 秒。'},
 {name:'屏御佑危',type:'通用 · 防禦',blue:true,fixed:armorDR,trigger:q=>'氣血高於上限的 50% 時，額外獲得防禦 +'+[750,1000,1250,1500][q]+'。'},
 {name:'破穹疊障',type:'競技 · 防禦',blue:true,fixed:armorDR,trigger:q=>'受擊時依敵方破盾提高氣盾，最多 +'+[800,1200,1600,2000][q]+'，持續 8 秒，冷卻 12 秒。'},
 {name:'浩元守勢',type:'通用 · 防禦',blue:true,fixed:q=>({防禦:[600,900,1200,1500][q]}),trigger:q=>'遭同一目標連續攻擊後，6 秒內來自該目標的傷害降低 '+[2,3,4,5][q]+'%，對應流派抵禦 +'+[400,600,800,1000][q]+'，冷卻 10 秒。'}
]
const beltArts=[
 {name:'雙赦同縛',type:'通用 · 防禦',fixed:q=>({防禦:1000+500*q,'氣血上限%':q+1})},
 {name:'聖御溯輪',type:'競技 · 防禦',fixed:q=>({技能減免:720+360*q,'會心防禦%':4+2*q})},
 {name:'固源截鋒',type:'通用 · 防禦',blue:true,fixed:q=>({格擋:150*(q+1),'氣血上限%':q+1})},
 {name:'護氣築闕',type:'通用 · 防禦',blue:true,fixed:q=>({防禦:800+400*q,'防禦%':q+2})},
 {name:'納氣歸藏',type:'競技 · 防禦',blue:true,fixed:q=>({會心抗性:320+160*q,'會心防禦%':4+2*q})}
]
const shoeArts=[
 {name:'傾淚絳華',type:'通用 · 攻擊',fixed:q=>({元素攻擊:600+200*q,'技能增強%':q})},
 {name:'汲厄頌殤',type:'通用 · 攻擊',fixed:q=>({攻擊:800+400*q,'技能增強%':q})},
 {name:'狩魁蕩蒼',type:'副本 · 攻擊',blue:true,fixed:q=>({首領克制:800+400*q,'首領克制%':2+q})},
 {name:'凜脈催元',type:'通用 · 攻擊',blue:true,fixed:q=>({會心:550+150*q,'會心傷害%':2+2*q})},
 {name:'九曜裂宇',type:'競技 · 攻擊',blue:true,fixed:q=>({流派克制:1100+300*q,'會心傷害%':2+2*q})}
]
const necklaceArts={
 鐵衣:[
  {name:'百才通鳴',skill:'橫掃',branches:['橫掃·塵罡']},
  {name:'眾象共嶸',skill:'旋風腿',branches:['旋風腿·掃境']},
  {name:'江野化錦',skill:'開山拳',branches:['開山拳·戰天下']}
 ],
 碎夢:[
  {name:'百才通鳴',skill:'百裂千擊',branches:['百裂千擊·連擊']},
  {name:'眾象共嶸',skill:'荊軻現匕',branches:['荊軻·影絕','荊軻現匕·連擊','荊軻三現']},
  {name:'江野化錦',skill:'無盡滅',branches:['無盡·寂滅']}
 ]
}
function necklaceSlot(job){
 const arts=(necklaceArts[job]||[]).map(a=>({...a,blue:true}))
 const iron=job==='鐵衣'
 return {job,slot:7,arts,rolls:iron?{最小攻擊:['8～139','116～271'],最大攻擊:['9～170','142～331'],會心抗性:['12～217','180～421']}:{最小攻擊:['22～404','336～785'],最大攻擊:['27～494','411～960'],會心抗性:['34～616','513～1197']},
 note:(iron?'沙與海之歌・攻防能力（攻）0.39%～0.78%，僅供參考。抗內功與抗外功會心同值，填寫一次即可。':'')+job+'專用，切換職業會分開保存。'+(arts.length?'技能請填未含打造的基礎等級，項鍊加級自動套用，指定技能增傷另計。':'此職業特技與範圍待補，可先填寫加成。')}
}
const craftSlots={
 weapon:{slot:6,arts:weaponArts,rolls:weaponRolls,note:'最小與最大攻擊各填一次，全職業共用。'},
 wrist:{slot:1,arts:armorArts,rolls:{防禦:['102～1828','1524～3555'],破防:['27～482','401～936']},note:'防禦與破防各填一次。'},
 chest:{slot:3,arts:armorArts,rolls:{氣血上限:['799～14371','11976 起，上限待確認'],元素攻擊:['27～493','411～959']},note:'依胸甲實際數值填寫，與護腕分開儲存。'},
 belt:{slot:4,arts:beltArts,rolls:{格擋:['18～321','267～624'],元素抗性:['18～312','260～607'],忽視元素抗性:['7～130','108～252']},note:'格擋只需填一次。氣血與防禦百分比暫以加完固定值後的面板試算。'}
}
craftSlots.shoes={slot:5,arts:shoeArts,rolls:craftSlots.belt.rolls,note:'鞋子與腰帶各自保存，格擋只需填一次。'}
for(const job of schools)craftSlots['necklace'+job]=necklaceSlot(job)
const craftIds=Object.keys(craftSlots)
const activeCraftIds=job=>craftIds.filter(id=>!craftSlots[id].job||craftSlots[id].job===job)
function craftLevel63(name,h=d.hero,job=h.job){
 name=skillPacks[job]?.nativeCards?.[name]?.levelFrom||name
 const id='necklace'+job, c=h.workshop?.[id],art=craftSlots[id]?.arts.find(v=>v.name===c?.name)
 return art?.skill&&necklaceBonus({項鍊強化:{...art,pct:1}},{name})?5+craftColors.indexOf(c.quality):0
}
function necklaceBonus(a,m){
 const n=a.項鍊強化
 if(!n)return 0
 const norm=x=>x.replace(/[·．・\s]/g,'')
 const name=norm(m.name||'')
 return [n.skill,...n.branches].some(x=>norm(x)===name)?n.pct:0
}
const priorRolls={最小攻擊:['最小外功攻擊','最小內功攻擊'],最大攻擊:['最大外功攻擊','最大內功攻擊'],防禦:['外功防禦','內功防禦'],破防:['外功破防','內功破防'],格擋:['外功格擋','內功格擋'],會心抗性:['抗外會心','抗內會心']}
function readCraft(raw,id='weapon',job='碎夢'){
 const art=craftSlots[id].arts.find(a=>a.name===raw?.name)
 const quality=craftColors.slice(art?.blue?0:1).includes(raw?.quality)?raw.quality:'橙'
 const rolls={},legacyPair={}
 const clean=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e9?n:0
 const side=attackKey(craftSlots[id].job||job)==='內功攻擊'?1:0
 for(const k of Object.keys(craftSlots[id].rolls)){
  const old=priorRolls[k],val=raw?.rolls?.[k]
  rolls[k]=clean(val)
  if(!old)continue
  const pair=old.map((name,i)=>clean(val==null?raw?.rolls?.[name]:raw?.legacyPair?.[k]?.[i]))
  if(val==null)rolls[k]=pair[side]||pair[1-side]
  if(['防禦','格擋','會心抗性'].includes(k)&&pair[0]!==pair[1]&&pair.includes(rolls[k]))legacyPair[k]=pair
 }
 return {name:art?.name||'',quality,rolls,legacyPair}
}
function craftStats(c,job,id='weapon'){
 const art=craftSlots[id].arts.find(a=>a.name===c.name),q=craftColors.indexOf(c.quality),kind=attackKey(job)
 const fixed=art?.fixed?.(q)||{}
 const manual={...c.rolls}
 for(const [k,pair] of Object.entries(c.legacyPair||{})){
  delete manual[k]
  priorRolls[k].forEach((name,i)=>manual[name]=pair[i])
 }
 return {art,q,kind,fixed,manual}
}
function workshopData(raw,job){
 const amount=n=>Number.isFinite(n)&&n>=0&&n<=1e9?n:0
 const boosts=Object.fromEntries(enhanceKeys.map((keys,i)=>[i,Object.fromEntries(keys.map(k=>[k,amount(raw?.boosts?.[i]?.[k])]))]))
 const stones=Object.fromEntries(socketSlots.map(([i,count])=>[i,array(count,j=>{
  const stone=raw?.stones?.[i]?.[j]
  return {key:stoneKeys.includes(stone?.key)?stone.key:'空孔',val:amount(stone?.val),name:jadeName(stone?.name),level:jadeLevel(stone?.level),useOld:stone?.useOld!==false}
 })]))
 // 舊配裝先把臨風青玉換到專孔，原第六孔的普通玉石優先移到空孔。
 for(const i of [3,6]){
  const a=stones[i]
  if(a[5].name===windJade)continue
  let j=a.findIndex(t=>t.name===windJade)
  if(j<0&&(a[5].name||a[5].val))j=a.findIndex(t=>!t.name&&!t.val)
  if(j>=0)[a[5],a[j]]=[a[j],a[5]]
 }
 const stages=slots.map((_,i)=>array(6,j=>{
  const n=raw?.stages?.[i]?.[j]
  return Number.isInteger(n)&&n>=0&&n<=100&&n%10===0?n:0
 }))
 const legacy=stages.map((levels,i)=>!levels.some(Boolean)&&Object.values(boosts[i]).some(Boolean)&&raw?.legacy?.[i]!==false)
 return {...Object.fromEntries(craftIds.map(id=>[id,readCraft(raw?.[id],id,job)])),boosts,stones,stages,legacy,records:jadeRecords(raw?.records)}
}
const elements=[...'金木水火土'],zhouIcons=["data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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", "data:image/webp;base64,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"]
const zhouPoints=[0,1600,3900,6500]
let zhouFocus='金'
const river42=x=>/^[蕩盪]江[鬥門]$/.test(x.name.trim())
const counts42=v=>Object.fromEntries(elements.map(k=>[k,Number.isSafeInteger(v?.[k])&&v[k]>0?v[k]:1]))
const effects42={金:'會心傷害提高 12%',木:'流派技能傷害提高 9%',水:'治療效果增幅待確認',火:'攻擊和元素攻擊提高 6%',土:'傷害減免提高 6%'}
function riverState42(){
 const z=d.zhou,c=d.counts42,active=elements.filter(k=>z[k]>0)
 const high=Math.max(...Object.values(c)),leaders=elements.filter(k=>c[k]===high)
 if(active.length>2)return {text:'未啟動 · 已啟動超過 2 種周天'}
 if(high<=12)return {text:'未啟動 · 最多的元素須達 13 個，目前 '+high+' 個'}
 if(leaders.length!==1)return {text:'最高元素並列，遊戲判定待確認，暫不套用'}
 const k=leaders[0]
 if(!active.includes(k))return {text:'未啟動 · 請確認'+k+'周天階數'}
 if(k==='水')return {text:'水 · 治療效果增幅待確認，暫不計入'}
 return {k,text:'已啟動 · '+k+'　'+effects42[k]}
}
function riverPanel42(){
 if(!d.hero.load.內功.some(x=>equipped(x)&&river42(x))&&!(tab===3&&d.gems.some(river42)))return ''
 const state=riverState42()
 return '<div class="river42"><strong>蕩江鬥 · 強化周天</strong><small>填入全套內功的五行總數，包含蕩江鬥各 1 個。'+(tab===3?'比較時共用首頁周天與元素總數。':'更換內功後請核對總數。')+'</small><div>'+elements.map(k=>'<label>'+k+'<input type="number" inputmode="numeric" min="1" step="1" aria-label="'+k+'元素總數" data-count42="'+k+'" value="'+d.counts42[k]+'"></label>').join('')+'</div><output id="river42" aria-live="polite" data-lit="'+!!state.k+'">'+state.text+'</output></div>'
}
function riverApply42(s,slots){
 if(!slots.some(river42))return
 switch(riverState42().k){
  case '金':add(s,'會心傷害%',12);break
  case '木':add(s,'流派技能傷害%',9);break
  case '火':for(const k of scaledAttacks)s[k]*=1.06;break
  case '土':add(s,'傷害減免%',6);break
 }
}
function validZhou(v){
 const levels=elements.map(k=>v?.[k])
 return levels.every(n=>Number.isInteger(n)&&n>=0&&n<=3)&&levels.filter(Boolean).length<=3&&levels.reduce((a,b)=>a+b,0)<=7
}
function readZhou(v){
 return Object.fromEntries(elements.map(k=>[k,validZhou(v)?v[k]:0]))
}
function zhouScore(z){return elements.reduce((sum,k)=>sum+zhouPoints[z[k]],0)}
function zhouText(k,n){
 const high=n===3
 const base={
 金:'會心率 +'+(n+2)+'%。',
 木:'流派技能傷害 +'+(1.5+n*.5)+'%，流派技能冷卻 −'+(n+2)+'%。',
 水:'受到治療 +'+(n+3)+'%，治療姿態改為治療效果 +'+(n+3)+'%。',
 火:'流派克制、首領克制各 +'+(n+1)+'%。'+(high?'傷害、治療各 +3%。':''),
 土:'流派抵禦、首領抵禦各 +'+(n+1)+'%。'+(high?'防禦、全技能減免各 +5%。':'')
 }[k]
 if(n===1)return [base]
 const timed={
 金:'攻擊時會心傷害 +'+(high?27:20)+'%，持續 8 秒，冷卻 20 秒。',
 木:'每 8 秒，下次攻擊附帶敵方最大氣血 '+(n+1)+'% 的真實傷害，上限 XX，對怪物另加 XX 傷害。治療姿態改為額外治療 XX。',
 水:(high?'被控制':'被強控')+'時減傷 '+(high?15:12)+'%，施放強控使目標易傷 '+(high?10:8)+'%。',
 火:'攻擊施加灼燒，每秒造成攻擊力 '+(high?40:30)+'% 的傷害，必定命中且不會心，附帶 25% 重創。持續 4 秒，冷卻 8 秒。治療姿態改為持續治療，每秒回復 XX。',
 土:'每 12 秒獲得最大氣血 '+(high?6:4)+'% 的護盾。攻擊護盾的敵人攻擊降低 '+(high?8:6)+'%，持續 3 秒。'
 }[k]
 const special={
 金:'金周天會傷增益期間，倍率高於 120% 的技能有 XX% 機率使該次攻擊或治療的會心傷害提高 65%，8 秒內最多 3 次。',
 木:'至少 3 個流派技能冷卻中時，施放技能有 XX% 機率使所有流派技能冷卻降低 40%，最多減少 5 秒。',
 水:'施放技能有 XX% 機率使自身五維提高 20＋10%，持續 9 秒，冷卻 15 秒。強化或輔助技能使自身與友方目標同時獲得增益並忽視冷卻，自身施加的增益最多同時存在 9 個。',
 火:'攻擊或治療時，每 5 秒再提高 1% 傷害與治療，最多 5 層。灼燒與重創隨層數增強，最高翻倍。',
 土:'受擊時有 XX% 機率立即更新土盾，並獲得防禦 +15%、破防及破盾各 +10%，持續 12 秒，冷卻 20 秒。'
 }[k]
 return high?[base,timed,special]:[base,timed]
}
function applyZhou(s,z){
 if(!zhouScore(z))return
 add(s,'總評',zhouScore(z))
 if(z.金)add(s,'會心率%',z.金+2)
 if(z.木){s['流派技能傷害%']=1.5+z.木*.5;s['流派技能冷卻縮減%']=z.木+2}
 if(z.水)add(s,healing()?'治療效果%':'受到治療%',z.水+3)
 if(z.火){
  add(s,'流派克制%',z.火+1);add(s,'首領克制%',z.火+1)
  if(z.火===3){add(s,'增傷%',3);add(s,'治療效果%',3)}
 }
 if(z.土){
  add(s,'流派抵禦%',z.土+1);add(s,'首領抵禦%',z.土+1)
  if(z.土===3)add(s,'技能傷害減免%',5)
 }
}
function schoolMove(m){return !!m.name&&split(book[d.hero.job]||'').includes(m.name.trim())}
function woodBonus(a,m){return a['流派技能傷害%']&&schoolMove(m)?a['流派技能傷害%']:0}
