const book={
碎夢:'荊軻現匕 月輪 百裂千擊 流星追月 剎那 斬滅 無盡·閃 無盡·絕 無盡·滅 無盡·寂滅 影攝魂 夢隱 入夢之光 碧血丹青 入夢·掠影步 影攝魂·虛 影攝魂·遁 影攝魂·反照 剎那·回斬 月輪·鎖魂 荊軻·影絕 百裂千擊·連擊 剎那·刃反 月輪·漫天 荊軻現匕·連擊 荊軻三現 碎影 碎影·斬',
龍吟:'吟風 驚雷 龍飛九天 劍蕩八荒 蔽日 破空 白虹 逐星陣 雷龍天翔 誅邪 青龍怒 止戈為武 劍意·吟風 雷龍·震闕 龍飛·雲躍 逐星·禦天 誅邪·借天劍 劍蕩·不盡鋒 吟風·風朔 誅邪·建武 雷龍·霜徹 吟風·劍自來 驚雷·怒劍 白虹·貫日',
鐵衣:'開山拳 升龍拳 旋風腿 一以貫之 金剛鐵壁 怒目金剛 獅吼 擒龍 無影拳 力劈 破軍 疾風·震九州 橫掃 橫掃·塵罡 鐵壁·聚鳴 開山拳·戰天下 一以貫之·辟靈 旋風腿·掃境 擒龍·催陣 鐵壁·擎岳',
九靈:'破夢 長風散魂 靈犀三現 如夢令 引靈陣 攝神追命 刺魂擊 環靈訣 幽火如晝 逐影同塵 青燈焚骨 聚蠱 蠱身祭命 破夢·殘星 逐影·醉夢 幽火·焚天 幽火如晝·妄 鬼鳶·冥誅 無夢·幽夢影 長風·噬魂 攝神·鎮煞 如夢令·鳶夢 刺魂擊·歸魄 引靈陣·獄靈',
玄機:'鷹掠 歸燕 千機如至 萬象玄樞 驟雨狂瀾 赤壁金烏 九宮八卦 千擊蝶 七擒索 星河落瀑 萬象輪轉 傘·無懈 巡隼千獵 千機如至·天襲 萬象·縛攻 鷹掠·摧羽 歸燕·千鴻 歸燕·追魄 歸燕·掠芒 九宮·火禦 驟雨·急流 赤壁·流火矢 千擊蝶·迅翎 伏龍·雲翼',
血河:'刺 挑 掃六合 丹心飲意 鐵畫銀鉤 追 蛟龍震海 凌雲躍 鐵騎 定魂 熾焰焚天 碧血旗 槍籠 驟雨槍法 焱槍在野 鐵騎·追 鐵騎·定風波 凌雲躍·金槍 震海·龍騁 掃六合·行誅 鐵畫·掠如火',
神相:'陽關三疊 平沙落雁 百鳥朝鳳 御風 羽碎 廣陵散 凌波微步 碧澗流泉 急曲 高山流水 劍膽琴心 旋風燕舞 鳳凰展翅 有鳳來儀 瀟湘水雲 泛滄浪 入陣曲 廣陵散·必聞 凌波·無塵 洞庭·凝滯 羽碎·護野',
素問:'飄絮 翩飛 驚羽 江月見重山 雪靈狐 花間 花漸隱 落霞 約定 清風垂露 扶風 彩翼 初綻 化羽 黯然 風搖箏 江月·遺光 化羽·靈護 翩飛·舞絛 清風·華筵 約定·聚霓 星海·天隕',
潮光:'水刃 汐海遙歌 鑄鏡 浮生泡影 浪湧三疊 蒼虯浪湧 碧海靈佑 水月鏡花 驚濤 飛鯊 傾河 珠雨 清泉 劍光如潮 碧劍·破霄 水月·幻身 戲浪·聚音 驚濤·裂浪 鑄鏡·流影 汐歌·故夢謠 傾河·卷浪 滄溟遠·化刃 珠雨·飛流',
滄瀾:'蕩狂瀾 鎮四海 千波斬 斷滄浪 疾流 狂濤 麟甲 立闕為牢 嘯海 水闕 噬浪 雲艦征渡',
江湖與百家:'千刃一念 攬雀尾 四大皆空 天火伏雷 古刃千鋒 不攻 善惡斷·白 善惡斷·黑 無敵領域 鈞天浩意 乾坤一擲 如封似閉 萬劍訣·落英 殘心三絕劍 金剛通臂·匡世 有悔刀法 鐵山靠 鐵山靠·止隱 荒城劍氣 鏡天照影 風雪載途·同歸 紅蓮焚夜 追風連蹴 心眼無量 移步生塵 千峰斷雲 千峰斷雲·歸魂 千刃歸心 萬夫不敵',
群俠與絕技:'尺斷驚濤 意氣相傾 燼海焚蓮 奪魄寶典 冰火絕滅 百步飛劍 終焉裁決 劍霄飛流 九天雷引 騰龍躍淵 狂發一怒 大鬧天宮'
}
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
catalogue('特質','雲中夢隱','江湖特質，取代縹緲訣。實際加成待核對。')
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
 會心抗性:72,抗外會心:72,抗內會心:72,'怪物克制%':20,技能增強:1500,技能減免:1500})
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
const slots=split('頭盔 護腕 手套 衣服 腰帶 鞋子 武器 項鍊 飾品一 飾品二 戒指一 戒指二'),types=split('裝備 特質 內功 武蘊'),aff=['攻擊','外功攻擊','內功攻擊',...Object.keys(def).slice(15),...Object.keys(atk),...Object.keys(def).slice(0,15),'氣血上限','氣血回復','力量','氣海','身法','根骨','耐力','總評','副本進攻能力','防守能力','治療強度','副本治療能力','移動速度','幸運','輕功','抵禦','全元素抗性','會心率%','命中率%','首領克制%','建築克制','建築克制%','首領抵禦','首領抵禦%','攻擊速度','攻擊範圍'],listOf=t=>db.filter(a=>a[0]===t).map(a=>a[1]),array=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),mod=(key='攻擊')=>({key,val:0}),item=(name='')=>({name,mods:[]})
const gear=()=>Object.fromEntries(types.map((t,i)=>[t,array([12,6,6,4][i],()=>item())]))
const innerKeys=split('未選擇 靈韻 力量/氣海 身法 破防 攻擊 最小攻擊 最大攻擊 元素攻擊 會心 命中 破盾 根骨 耐力 氣血上限 防禦 內功防禦 外功防禦 氣盾 內功氣盾 外功氣盾 格擋 內功格擋 外功格擋 元素抗性 內功元素抗性 外功元素抗性 會心抗性 抗內會心 抗外會心 首領克制 內功克制 外功克制 內功抵禦 外功抵禦')
const gem=name=>({...item(name),lv:25,lines:[{key:'氣血上限',val:24491},...array(7,()=>mod('未選擇'))]})
function spiritOn(g){return !!g?.lines.slice(1,active(g)).some(m=>m.key==='靈韻')}
function innerCurrent(x,g){
 if(!x?.twInner)return x
 const [base,bonus]=x.a.split(' 靈韻：')
 if(!bonus)return spiritOn(g)?{...x,a:base+'（尚無靈韻資料，暫依一般效果。）'}:x
 if(!spiritOn(g))return {...x,a:'一般效果｜'+base}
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
  if(key==='力量/氣海')key=attackKey(job)==='外功攻擊'?'力量':'氣海'
  add(s,key,val)
 }
}
function innerEdit(p,g,off=false){
 const names={氣血上限:'氣血',會心抗性:'抗會心',抗內會心:'抗內功會心',抗外會心:'抗外功會心','力量/氣海':'力量／氣海（'+(unused(d.hero.job)==='力量'?'氣海':'力量')+'）'}
 return '<div class="aff35"><div class="pickLine"><strong>內功詞條</strong><b>'+(off?'未套用 · ':'')+'氣血上限 +24491</b></div>'+g.lines.slice(1).map(({key,val},i)=>{
 const j=i+1,path=p+'.lines.'+j,disabled=j>=active(g)?' disabled':''
 return '<div class="line35"><small>'+j+'</small><select aria-label="詞條 '+j+'" data-inner35="'+path+'"'+disabled+'>'+unique([...innerKeys,key]).map(k=>'<option value="'+esc(k)+'"'+(k===key?' selected':'')+'>'+esc(names[k]||k)+'</option>').join('')+'</select>'+(key==='未選擇'||key==='靈韻'?'<small>'+(disabled?'未開放':key==='靈韻'?'靈韻已選':'—')+'</small>':'<input type="number" min="0" step="any" aria-label="詞條 '+j+' 數值" data-path="'+path+'.val" placeholder="數值" value="'+(val||'')+'"'+disabled+'>')+'</div>'
 }).join('')+'<small>通用防禦類詞條同時加到內、外功。靈韻無須填值，已收錄的效果會自動切換。</small></div>'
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
 碎夢:[
  {name:'百才通鳴',skill:'百裂千擊',branches:['百裂千擊·連擊']},
  {name:'眾象共嶸',skill:'荊軻現匕',branches:['荊軻·影絕','荊軻現匕·連擊','荊軻三現']},
  {name:'江野化錦',skill:'無盡滅',branches:['無盡·寂滅']}
 ]
}
function necklaceSlot(job){
 const arts=(necklaceArts[job]||[]).map(a=>({...a,blue:true}))
 return {job,slot:7,arts,rolls:{最小攻擊:['22～404','336～785'],最大攻擊:['27～494','411～960'],會心抗性:['34～616','513～1197']},
 note:job+'專用，切換職業會分開保存。'+(arts.length?'技能請填未含打造的基礎等級，項鍊加級自動套用，指定技能增傷另計。':'此職業特技與範圍待補，可先填寫加成。')}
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
function craftStatsDisplay(id,manual){
 const c=d.hero.workshop[id]
 if(!Object.keys(c.legacyPair||{}).length)return manual
 return c.rolls
}
function craftPreview(id='weapon'){
 const {art,q,kind,fixed,manual}=craftStats(d.hero.workshop[id],d.hero.job,id)
 const line=o=>Object.entries(o).filter(([,v])=>v).map(([k,v])=>k.endsWith('%')?k.slice(0,-1)+' +'+fmt(v)+'%':k+' +'+fmt(v)).join('、')||'無'
 return '<div class="stageResult"><strong>手填加成 · '+shopLabel(craftSlots[id].slot)+'</strong><br>'+line(craftStatsDisplay(id,manual))+Object.entries(d.hero.workshop[id].legacyPair||{}).map(([k,v])=>'<br><small>舊檔'+k+'仍保留兩個數值 '+v.join('／')+'，編輯後共用新值。</small>').join('')+'</div>'+
 (art?.skill?'<div class="stageResult"><strong>'+d.hero.job+' · '+art.skill+'及分支</strong><br>技能等級 +'+(5+q)+'、傷害 +'+(2+2*q)+'%'+(art.branches.length?'<br>已對應分支　'+art.branches.join('、'):'')+'</div>':art?'<div class="stageResult"><strong>常駐特技 · '+art.type+'</strong><br>'+line(fixed)+'</div>'+(art.trigger?'<div class="stageResult"><b>觸發效果 · 不計入面板</b><br>'+art.trigger(q)+'</div>':''):'')
}
function qualityList(c,art){
 return craftColors.map((v,j)=>j||art?.blue?'<option value="'+v+'" '+(c.quality===v?'selected':'')+'>'+v+' · '+(j+1)*2000+' 分</option>':'').join('')
}
function refreshCraft(id,el){
 const card=el.closest?.('.weaponLayout')
 const y=el.getBoundingClientRect?.().top
 const c=d.hero.workshop[id]
 if(card&&el.dataset.path?.endsWith('.name')){
  const quality=card.querySelector('select[data-path$=".quality"]')
  const art=craftSlots[id].arts.find(a=>a.name===c.name)
  quality.innerHTML=qualityList(c,art)
  quality.disabled=!art
 }
 if(craftSlots[id].job&&el.tagName==='SELECT'){
  if(!el.isConnected)return
  const selector='[data-path="'+el.dataset.path+'"]'
  render()
  const next=document.querySelector(selector)
  if(next){next.focus({preventScroll:true});window.scrollBy(0,next.getBoundingClientRect().top-y)}
  return
 }
 $('craftPreview'+id).innerHTML=craftPreview(id)
 refresh()
 if(card&&Number.isFinite(y)){
  const delta=el.getBoundingClientRect().top-y
  if(Math.abs(delta)>.5)window.scrollBy({top:delta,behavior:'instant'})
 }
}
function craftView(id){
 const {slot,arts,rolls,note}=craftSlots[id],label=shopLabel(slot)
 const c=d.hero.workshop[id],art=craftSlots[id].arts.find(a=>a.name===c.name),prefix='hero.workshop.'+id+'.'
 const labels=['首領專屬特技','非首領特技']
 const options=labels.map((label,j)=>!arts.some(a=>Number(!!a.blue)===j)?'':'<optgroup label="'+label+'">'+arts.filter(a=>Number(!!a.blue)===j).map(a=>'<option value="'+a.name+'" '+(a===art?'selected':'')+'>'+a.name+(a.skill?' · '+a.skill:'')+'</option>').join('')+'</optgroup>').join('')
 const qualities=qualityList(c,art)
 const fieldName=k=>k
 const inputs=Object.entries(rolls).map(([k,r])=>'<label class="rollRow"><span>'+fieldName(k)+(r&&(!craftSlots[id].job||arts.length)?'<small>普通 '+r[0]+'　強化 '+r[1]+'</small>':'')+'</span><input aria-label="'+label+'打造'+fieldName(k)+'" type="number" min="0" step="1" inputmode="numeric" placeholder="0" data-path="'+prefix+'rolls.'+k+'" value="'+(c.rolls[k]||'')+'"></label>').join('')
 return '<div class="shopCard">'+shopHead(slot)+'<div class="weaponLayout"><div><div class="two"><label>'+(craftSlots[id].job?d.hero.job+' · ':'')+'啟用特技<select '+(arts.length?'':'disabled')+' aria-label="'+label+'啟用特技" data-path="'+prefix+'name"><option value="">'+(arts.length?'未選擇':d.hero.job+'特技待補')+'</option>'+options+'</select></label><label>特技品質<select aria-label="'+label+'特技品質" data-path="'+prefix+'quality" '+(art?'':'disabled')+'>'+qualities+'</select></label></div><div id="craftPreview'+id+'" aria-live="polite">'+craftPreview(id)+'</div></div><div><strong>'+label+'打造額外數值</strong><p>只填黃色加成。切換特技保留手填值。'+note+'</p>'+inputs+'<button data-clear-rolls="'+id+'" aria-label="'+label+'清空手填值">清空手填值</button></div></div></div>'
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
const starIcons=["var(--starIcons0)","var(--starIcons1)","var(--starIcons2)","var(--starIcons3)","var(--starIcons4)","var(--starIcons5)","var(--starIcons6)","var(--starIcons7)","var(--starIcons8)","var(--starIcons9)","var(--starIcons10)","var(--starIcons11)","var(--starIcons12)","var(--starIcons13)","var(--starIcons14)","var(--starIcons15)","var(--starIcons16)","var(--starIcons17)","var(--starIcons18)","var(--starIcons19)","var(--starIcons20)","var(--starIcons21)","var(--starIcons22)","var(--starIcons23)","var(--starIcons24)","var(--starIcons25)","var(--starIcons26)","var(--starIcons27)","var(--starIcons28)","var(--starIcons29)","var(--starIcons30)","var(--starIcons31)","var(--starIcons32)","var(--starIcons33)","var(--starIcons34)","var(--starIcons35)","var(--starIcons36)","var(--starIcons37)","var(--starIcons38)"]
// 位置依原圖，編號固定。節點效果與配點規則待補。
const compassNodes={
 中:[[767,307,0,116,116],[864,382,2,60,64],[669,270,1,60,64]],
 上:[[767,224,3],[767,165,4],[655,180,5],[879,180,5],[767,109,6],[616,131,7],[918,131,7],[565,62,8,115,72],[767,36,9,115,72],[985,62,10,115,72]],
 左:[[600,327,11],[504,327,12],[404,327,13],[537,254,14],[521,405,15],[452,228,5],[434,430,5],[371,201,5],[340,460,5],[249,327,16,155,117]],
 右:[[935,327,17],[1032,327,18],[1132,327,19],[998,254,20],[1011,405,21],[1083,228,5],[1102,430,5],[1162,201,5],[1197,460,5],[1276,327,22,155,117]],
 下:[[767,439,23],[767,506,24],[767,575,25],[644,486,5],[890,486,5],[598,547,26],[938,547,26],[518,635,27,135,96],[767,664,28,135,96],[1014,635,29,135,96]]
}
const constellation=Object.entries(compassNodes).flatMap(([dir,list])=>list.map(([x,y,icon,w=81,h=55],i)=>({id:dir+String(i+1).padStart(2,'0'),x,y,icon,w,h})))
const starPlans=()=>Object.fromEntries(schools.flatMap(job=>['競技','副本'].map(mode=>[job+mode,''])))
const starStats={
 上01:['禦敵',{首領克制:250,首領抵禦:520}],上02:['枕戈',{首領克制:250,首領抵禦:520}],上05:['百戰',{首領克制:250,氣血上限:4800}],
 上06:['不動',{會心:105,氣血上限:3800}],上07:['鐵壁',{會心:105,氣血上限:3800}],
 下01:['星曜',{流派克制:250,流派抵禦:520}],下02:['風華',{流派克制:250,流派抵禦:520}],下03:['天瑞',{流派克制:250,氣血上限:4800}],
 下06:['墨攻',{會心:105,氣血上限:3800}],下07:['碎瓊',{會心:105,氣血上限:3800}],
 右01:['禍斗',{命中:165,格擋:105}],右02:['護佑',{忽視元素抗性:85,氣血上限:4500}],右03:['萬鈞',{會心:70,防禦:470}],
 右04:['歸心',{元素攻擊:105,全元素抗性:150}],右05:['速刃',{攻擊:170,防禦:420}],
 左01:['御心',{命中:165,會心抗性:90}],左02:['化解',{元素攻擊:105,氣血上限:4500}],左03:['矯準',{會心:70,防禦:470}],
 左04:['困鬥',{破防:250,氣血上限:4500}],左05:['沉舟',{忽視元素抗性:85,氣血上限:4500}]
}
const starParent={},outerPools={}
for(const side of ['上','下','左','右']){
 const parents=side==='上'?[0,1,2,2,2,5,5,6,5,7]:side==='下'?[0,1,2,2,2,3,3,6,3,7]:[0,1,2,2,2,3,3,6,7,3]
 const code=i=>side+String(i).padStart(2,'0')
 parents.forEach((v,i)=>{
  const id=code(i+1)
  starParent[id]=v?code(v):'中01'
  if(i>=7&&'上下'.includes(side)||i===9)outerPools[id]=[]
 })
}
starParent.中02=starParent.中03='中01'
const starMax=id=>id==='中01'?2:id[0]==='中'||outerPools[id]?1:3
function opposed(ids,id){return ids.some(x=>x[0]==='上'&&id[0]==='下'||x[0]==='下'&&id[0]==='上')}
const northSlots=['上08','上09','上10']
const northTitles=['左上','正上','右上']
const northPool=[
 {name:'無盡·回響',desc:'強化無盡·絕。第三段命中怪物時額外獲得一層充能，額外對怪物造成 80% 傷害。',note:'試算將額外傷害估為無盡·絕對怪物 +80%，充能不自動增加施放次數。'},
 {name:'夢極·煥極',desc:'強化一夢千一。白刃夢極期間，外功攻擊與全元素攻擊額外提升 2%，首領克制提升 3%。',note:'自動以白刃夢極生效期間的面板試算。'},
 {name:'荊軻·影絕',desc:'荊軻現匕傷害 +15%，獲得分支荊軻·影絕。向前斬擊造成範圍傷害，附帶重創與流血。復斬未擊殺目標時，限時內下一次荊軻系技能傷害 +50%。',note:'荊軻·影絕的刺秦對半血以下玩家增傷提高至 30%。復斬與半血情境另列，影絕預設含完整流血。'},
 {name:'百裂·涯夢',desc:'百裂千擊增加一段攻擊，傷害 +20%，可移動施放，對移動目標傷害加深 5%。期間持續觸發一夢千一，可用無盡·閃位移。疾風提供 15% 首領克制，風罡提供 20% 首領抵禦。',note:'自動按移動目標估算。疾風僅套用於百裂千擊的副本傷害。風罡、追加段數與觸發次數不計入常駐面板。'}
]
const northArt=["var(--northArt0)","var(--northArt1)","var(--northArt2)","var(--northArt3)"]
const sidePool=[
 {name:'剎那·回斬',desc:'強化剎那，朝目標進行圓形斬擊（視為陷阱），施加鎖魂。斬擊期間可用燕迴風調整落點。\n鎖魂持續 8 秒，自身流派技能命中後每層附加 90% 傷害，共 4 層。派生的燕迴風或荊軻現匕途經鎖定敵人時，結算所有鎖魂層數，終結傷害每層 90%，倍率上限 900%。',note:'木樁另外列出鎖魂單層與四層終結的期望傷害。'},
 {name:'無盡·寂滅',desc:'無盡·滅獲得分支無盡·寂滅。提升影的繼承係數，使用時重置百裂千擊的冷卻。對怪物傷害提升，目標為非建築怪物時，額外重置荊軻現匕與荊軻·影絕的冷卻。\n二段消耗此技能召喚的所有影，發動終結攻擊。命中怪物時冷卻縮短 4 秒，非建築怪物額外縮短 3 秒，影存在時間減少 1 秒，最大終結傷害不變。',note:'對怪物額外傷害 +200%。消耗 1～5 刃，影繼承 30%／33%／36%／39%／42%。二段終結倍率 420%～660%。'},
 {name:'影攝魂·遁',desc:'解鎖影攝魂·遁，冷卻 3.88 秒，最多持續 15 秒。影遁僅對玩家生效，格擋比例 50%、流派抵禦 45%、遠程抗性 40%、輕功回復速度 +100%。\n解鎖見聞。夢隱或影遁期間優先鎖定周圍氣血百分比最低的敵人。',note:'每秒消耗 15 點極意。解除後流派抵禦和遠程抗性再保留 2 秒，暫時效果不計入常駐面板。'},
 {name:'影攝魂·反照',desc:'強化影攝魂，影繼承係數由 45% 提升至 65%，戰鬥期間影子持續至戰鬥結束。再次使用可架刀，移動不會中斷。架刀期間受到怪物攻擊時觸發彈刀與一段弧形反擊，反擊傷害倍率 420%。\n彈刀減傷 30%，減傷量不超過自身氣血上限的 40%，並回復 5% 最大氣血。反擊期間減傷 40%。反擊結束或架刀期間再次使用技能可更新架刀。幫會聯賽中彈刀不生效。',note:'副本木樁另列單次反擊、回血量及減傷上限。'}
]
const sideArt=["var(--sideArt0)","var(--sideArt1)","var(--sideArt2)","var(--sideArt3)"]
const southPool=[
 {name:'入夢·掠影步',desc:'強化入夢之光，額外驅散敵方 1 個有利效果。立即進入極意 8 秒，回復 30 點極意和 100% 輕功值，5 秒內輕功值回復速度提升 30%。\n掠影每驅散 1 個有利效果，自身傷害提高 1%，最多 4%，持續 8 秒。與無盡·疾風·戰的疾風互斥。',note:'競技木樁分列驅散 1 至 4 個效果的傷害，不計入常駐加成。'},
 {name:'無盡·疾風·戰',desc:'強化無盡·閃，提升位移距離。立即進入極意 1.5 秒，回復 15 點極意和 36% 輕功值，不打斷夢隱。施放其他流派技能可提前結束位移。試煉單人挑戰中位移距離略縮短。\n下次釋放技能時獲得疾風，流派技能傷害提升 4%，持續 8 秒。與入夢·掠影步的掠影互斥。',note:'競技木樁另列疾風期間的流派技能傷害，不計入常駐加成。'},
 {name:'碎影·霜魄',desc:'強化碎影，碎影·斬改為向前翻滾出刀。期間免控、減傷 15%。成功抵擋強控時，威力與減傷翻倍，同時回復極意、加速位移，免控效果進入 12 秒冷卻。',note:'抵擋強控的加成僅在成功觸發時生效。'},
 northPool[2]
]
const southArt=["var(--southArt0)","var(--southArt1)","var(--southArt2)","var(--southArt3)"]
const talentGroups=[
 {title:'副本天賦池',slots:northSlots,labels:northTitles,list:northPool,art:northArt,defaults:[2,3,0]},
 {title:'通用進階天賦池',slots:['左10','右10'],labels:['最左','最右'],list:sidePool,art:sideArt,defaults:[1,3]},
 {title:'競技天賦池',slots:['下08','下09','下10'],labels:['左下','正下','右下'],list:southPool,art:southArt,defaults:[1,0,2]}
]
const groupForStar=(id,job)=>job==='碎夢'&&talentGroups.find(g=>g.slots.includes(id))
const talentOwner=(p,g,i)=>g.slots.find(id=>p.ranks[id]&&p.pools[id]===g.list[i].name)
const talentNames=[...northPool,...sidePool,...southPool].map(t=>t.name).concat(split('月輪 入夢之光 掠影 碎影·斬 碎影 極意 極影協襲 匿形 萬夫不敵 千刃歸心 碧血丹青 無盡・滅 無盡・寂滅 影攝魂 極影 天門墜 御重巒 四大皆空 善惡斷・白 不攻 千刃一念 一夢千一 白刃夢極 無盡·絕 荊軻現匕 復斬 百裂千擊 疾風 風罡 無盡·閃 剎那 鎖魂 燕迴風 無盡·滅 影遁 見聞 夢隱 架刀 彈刀 影刃')).sort((a,b)=>b.length-a.length)
const orbitWords=new RegExp(talentNames.join('|'),'g')
const goldSkills=html=>html.split(/(<[^>]+>)/).map(s=>s.startsWith('<')?s:s.replace(orbitWords,'<span class="orbitSkill">$&</span>')).join('')
let talentPreview=-1
function talentView(p,id,reason,g){
 const {list,slots,labels,defaults,art}=g,pos=slots.indexOf(id)
 const mine=list.findIndex(t=>t.name===p.pools[id]),on=!!p.ranks[id]
 const index=talentPreview>=0?talentPreview:mine>=0?mine:defaults[pos]
 const t=list[index],owner=talentOwner(p,g,index)
 const cards=list.map(({name},i)=>{
  const held=talentOwner(p,g,i),state=held===id?'目前啟用':held?'已啟動 · '+labels[slots.indexOf(held)]:'可選'
  return '<button data-act="stars:peek'+i+'" class="talCard '+(held===id?'mine':'')+'" aria-pressed="'+(i===index)+'"><img alt="" style="content:'+art[i]+'" data-art="compass"><span>'+name+'<small>'+state+'</small></span></button>'
 }).join('')
 const choice=reason?'<small class="lockReason">'+reason+'</small>':owner===id?'<strong>已滿級 · 2 點</strong>':owner?'<small>其他格已啟用</small>':btn(on?'切換選擇':'啟用 · 2 點','stars:pool'+index,'activate')
 return '<strong>'+g.title+' · '+labels[pos]+'</strong><div class="talGrid">'+cards+'</div><div class="talActions">'+choice+(on?btn('洗點 · 退 2 點','stars:off'):'')+'</div><div class="talInfo"><strong>'+t.name+' · 1 級</strong><p>'+t.desc.replace(/\n/g,'</p><p>')+'</p><small>'+t.note+'</small></div>'
}
// 同一個荊軻分支可由副本或競技路線解鎖。
const skillLinks=[
 [/^百裂千擊/,northPool[3]], [/^剎那/,sidePool[0]],
 [/^無盡·閃$/,southPool[1]], [/^入夢(之光|·掠影步)$/,southPool[0]],
 [/^碎影/,southPool[2]], [/^荊軻/,northPool[2]],
 [/^無盡·絕$/,northPool[0]], [/^無盡·(滅|寂滅)$/,sidePool[1]],

]
function skillStatus(name,job=d.hero.job){
 if(borrowed(name))return ''
 if(job!=='碎夢'||!name)return ''
 const key=name.replace(/\s/g,'').replace(/[・．]/g,'·').replace('刹那','剎那')
 const p=d.hero.job===job?orbitData():{ranks:{},pools:{},lv:0}
 function box(title,on,rows,level=1){
  return '<div class="wy40 '+(on?'lit':'locked')+'" aria-label="'+title+(on?'已解鎖':'未解鎖')+'"><div class="wy40head"><span>'+title+'</span><span>'+(on?level+'級':'武韻解鎖')+'</span></div><div class="wy40body">'+rows.map(([label,val])=>'<div><span>'+label+'</span>'+(val?'<span>'+val+'</span>':'')+'</div>').join('')+'</div></div>'
 }
 if(key==='碧血丹青')return box('極影協襲',p.lv===2,[['技能造成傷害提升','20%']],2)
 if(key==='夢隱'||key==='影攝魂·遁')return box('見聞',!!talentOwner(p,talentGroups[1],2),[['進入夢隱或影遁的狀態下時'],['自身周圍百分比血量最低的敵人閃紅'],['期間優先鎖定百分比血量最低的敵人'],['可在夢隱技能描述中選擇開關']])
 if(key==='影攝魂')return box('極影協襲',p.lv===2,[['釋放後自身進入「極影」狀態'],['若干殘影同步自身的所有行為'],['期間傷害提升5%、傷害減免20%'],['優先以無盡・滅／無盡・寂滅觸發']],2)
  +box('影刃',p.ranks.中03,[['影造成的流派技能傷害提高','4%']])
  +box('反照',!!talentOwner(p,talentGroups[1],3),[['影繼承係數提升至65%'],['在戰鬥時，影子不再消失，直至戰鬥結束後。'],['技能期間再次使用技能可以架刀。'],['在此期間受到怪物攻擊後，觸發彈刀和一段弧形反擊。'],['彈刀受到的傷害降低30%，並回復5%最大生命值血量。'],['降低的傷害不超過自身最大生命值的40%。'],['反擊過程中受到的傷害降低40%。'],['反擊結束或使用技能可以更新架刀。']])
 return skillLinks.filter(([re])=>re.test(key)).map(([,t])=>{
  const on=talentGroups.some(g=>g.list.includes(t)&&talentOwner(p,g,g.list.indexOf(t)))
  if(t===northPool[0])return box('回響',on,[['技能第三段命中怪物時'],['額外獲得一層充能'],['額外對怪物造成80%的傷害。']])
  if(t===southPool[1])return box('疾風・戰',on,[['位移距離提升，下一次釋放技能時'],['流派技能傷害提升','4%/8秒'],['不會打斷夢隱的隱身狀態'],['同時立即進入極意狀態','1.5秒'],['回復極意','15'],['輕功值','36%']])
  if(t===northPool[3])return box('涯夢',on,[['獲得15%首領克制'],['增加一段攻擊'],['技能造成傷害提升20%'],['可移動施放並對移動目標傷害加深5%'],['技能期間獲得20%首領抵禦'],['並持續觸發一夢千一']])
  if(t===sidePool[1])return box('寂滅',on,[['解鎖無盡・寂滅分支，提升影的屬性繼承比例。第二段可消耗影發動終結攻擊。']])
  if(t===sidePool[0])return box('回斬',on,[['技能形態變化為朝目標進行一段圓形斬擊'],['動作期間可按下燕迴風調整位置'],['並對技能目標施加鎖魂印記'],['8秒內自身流派技能命中後附加傷害'],['派生燕迴風途經當前鎖定的敵人後'],['結算所有鎖魂層數'],['造成終結傷害']])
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
 const unit=(name,rate)=>hit(a,t,pve,{...move(name),rate,elem:rate}).avg
 const lines=[]
 if(v[0])lines.push('剎那·回斬 ｜ 鎖魂每層 '+fmt(unit('鎖魂',90))+'，四層終結 '+fmt(unit('鎖魂',360)))
 if(v[3]&&pve)lines.push('影攝魂·反照 ｜ 單次反擊 '+fmt(unit('反照',420))+'，回復氣血 '+fmt(a.氣血上限*.05)+'，彈刀減傷上限 '+fmt(a.氣血上限*.4))
 return lines.length?'<p>'+goldSkills(lines.join('<br>'))+'<br><small>依攻擊與元素同倍率估算單次觸發，未併入總傷害。</small></p>':''
}
function northFactor(a,m,pve,single=true){
 const v=a.副本天賦||[]
 const name=m.name.trim().replace(/[・．]/g,'·')
 if(name==='碧血丹青'&&a.極影協襲)return 1.2
 if(v[0]&&pve&&name==='無盡·絕')return 1.8
 if((v[2]||a.競技天賦?.[3])&&name.startsWith('荊軻'))return (name.startsWith('荊軻現匕')||name==='荊軻·影絕'?1.15:1)
 if(v[3]&&name.startsWith('百裂千擊'))return 1.2*1.05*(pve?1.15:1)
 return 1
}
const northText=f=>f===1?'':' · 武韻 ×'+Number(f.toFixed(4))
function normalizeOrbit(raw){
 const ranks={},pools={},choices={},ids=[]
 for(const id in outerPools){const list=raw.choices?.[id];if(Array.isArray(list))choices[id]=[...new Set(list.filter(x=>typeof x==='string').map(x=>x.trim().slice(0,32)).filter(Boolean))].slice(-32)}
 for(const {id} of constellation){
  if(starParent[id]&&!ranks[starParent[id]]||opposed(ids,id))continue
  const rank=Number(raw.ranks?.[id])
  if(!Number.isInteger(rank)||rank<=0)continue
  if(id==='中02'&&!['war','raid','pending'].includes(raw.talent))continue
  ranks[id]=Math.min(starMax(id),rank)
  ids.push(id)
  if(outerPools[id]&&typeof raw.pools?.[id]==='string')pools[id]=raw.pools[id].trim().slice(0,32)
 }
 return {ranks,pools,choices,ids,lv:ranks.中01||0,talent:ranks.中02?raw.talent:''}
}
function decodeOrbit(raw){
 if(typeof raw==='string'&&raw.startsWith('{')){try{return normalizeOrbit(JSON.parse(raw))}catch{}}
 const tokens=typeof raw==='string'?raw.split(','):[],ranks={}
 if(tokens[0]==='v2')for(const {id} of constellation)if(tokens.includes(id))ranks[id]=id==='中01'&&tokens.includes('max')?2:1
 return normalizeOrbit({ranks,talent:tokens.includes('war')?'war':tokens.includes('raid')?'raid':'pending'})
}
function packOrbit(p){const {ranks,talent,pools,choices}=normalizeOrbit(p);return JSON.stringify({ranks,talent,pools,choices})}
function usedOrbit(p){return p.ids.reduce((sum,id)=>sum+(id[0]==='中'?0:outerPools[id]?2:p.ranks[id]),0)}
function effectRank(p,id){const n=p.ranks[id]||0;return n+(n&&p.lv===2&&starMax(id)===3?1:0)}
function orbitStats(p){
 const stats={}
 for(const id of p.ids)for(const [key,value] of Object.entries(starStats[id]?.[1]||{}))stats[key]=(stats[key]||0)+value*effectRank(p,id)
 return stats
}
function addOrbitStats(s){
 for(const [key,value] of Object.entries(orbitStats(orbitData())))add(s,key==='全元素抗性'?'元素抗性':key,value)
}
function readStarPlans(raw){
 const out=starPlans()
 for(const k in out)out[k]=packOrbit(decodeOrbit(raw?.[k]))
 return out
}
function orbitData(){
 const p=decodeOrbit(d.starPlans?.[d.hero.job+d.starMode])
 if(d.hero.job==='碎夢')for(const g of talentGroups)for(const id of g.slots){
  if(!p.ranks[id])continue
  const name=p.pools[id]?.replace(/[・．]/g,'·').replace(/\s/g,'').replace('刹那','剎那')
  const i=g.list.findIndex(t=>t.name===name)
  if(i>=0)p.pools[id]=g.list[i].name
  if(i<0||talentOwner(p,g,i)!==id){delete p.ranks[id];delete p.pools[id]}
 }
 return normalizeOrbit(p)
}
function starBonuses(s){
 if(d.hero.job!=='碎夢')return 0
 const p=orbitData()
 const [active,shared,south]=talentGroups.map(g=>g.list.map((t,i)=>!!talentOwner(p,g,i)))
 if(p.lv===2)s.極影協襲=true
 if(south.some(Boolean))s.競技天賦=south
 if(shared.some(Boolean))s.通用進階=shared
 if(active.some(Boolean))s.副本天賦=active
 if(active[1]){
  for(const k of ['最小攻擊','最大攻擊','元素攻擊'])s[k]=Math.round(s[k]*1.02)
  add(s,'首領克制%',3)
 }
 if(['war','raid'].includes(p.talent))add(s,p.talent==='war'?'流派抵禦%':'首領克制%',5)
 return p.lv===2?20:0
}
let starSelect='',starNumbers=false,starFit=true,starPanel=''
const orbitNames={'中01':'【覺】極影協襲','中02':'天賦池','中03':'匿形 · 影刃',war:'萬夫不敵',raid:'千刃歸心'}
function completedStar(id,job){
 const g=groupForStar(id,job)
 if(g)return g.labels[g.slots.indexOf(id)]+g.title
 return starStats[id]?.[0]||(job==='碎夢'&&id.startsWith('中')?orbitNames[id]:'')
}
function starName(id,job){return completedStar(id,job)||id}
function orbitDetail(p,job){
 const id=starSelect,on=p.ids.includes(id),known=job==='碎夢'&&id.startsWith('中')
 const action=(label,k)=>btn(label,'stars:'+k,'activate')
 const title='<strong>'+(completedStar(id,job)||id+'　'+(outerPools[id]?'技能天賦池':id[0]==='中'?'中央天賦':'屬性節點'))+'</strong>'
 const reset=on?btn('洗點','stars:off'):''
 const parent=starParent[id],max=starMax(id),rank=p.ranks[id]||0,effect=effectRank(p,id)
 const reason=opposed(p.ids,id)?'上下路互斥，請先洗掉另一條路線。':parent&&!p.ranks[parent]?'需先啟用前置節點 '+starName(parent,job):''
 const blocked='<p class="lockReason">'+reason+'</p>'
 const g=groupForStar(id,job)
 if(g)return talentView(p,id,reason,g)
 if(outerPools[id]){
  const skill=p.pools[id]||'',choices=p.choices[id]||[]
  return title+'<p>獨立選擇 · 最高 1 級 · 消耗 2 點</p>'+(on?'<p>已啟用　<span class="orbitSkill">'+esc(skill||'尚未指定技能')+'</span></p>':'')+(reason?blocked:
  '<p>可先新增技能，僅記錄選擇，效果待補。</p><input id="poolName" maxlength="32" aria-label="技能名稱" placeholder="輸入技能名稱" value="'+esc(skill)+'">'+action(on?'儲存並切換':'啟用','pool')+reset+(choices.length?'<p>本節點可選技能</p>'+choices.map((x,i)=>btn((x===skill?'✓ ':'')+x,'stars:pool'+i,x===skill?'activate':'')).join(''):''))
 }
 if(max===3){
  const stat=starStats[id]?.[1],boost=p.lv===2
  return title+'<p>投入 '+rank+' / 3 點　效果 '+effect+' 級'+(boost?'　✦ 已覺醒':'')+'</p>'+
   (stat?Object.entries(stat).map(([key,v])=>'<div class="nodeStat"><span>'+key+'<small>每級 +'+fmt(v)+'</small></span><strong>+'+fmt(v*effect)+'</strong></div>').join(''):'<p>屬性待補，先記錄投入點數。</p>')+
   (boost?'<p>覺醒額外提供 1 級效果，至少須投入 1 點。</p>':'')+
   (reason?blocked:(rank<3?action('升 1 級','mark'):'<p>已滿級</p>')+(rank<2?btn('升至 3 級（+'+(3-rank)+' 點）','stars:max'):'')+(rank>1?btn('退 1 點','stars:down'):'')+reset)
 }
 if(reason)return title+blocked
 if(!known)return title+'<p>免費 · 職業效果待補　'+rank+' / '+max+' 級</p>'+(rank<max?action(on?'升至 2 級':'啟用','mark'):'')+(rank===2?btn('降至 1 級','stars:down'):'')+reset
 if(id==='中01')return title+'<p>'+p.lv+' / 2 級　'+(p.lv===2?'已滿級':'已知效果為 2 級，1 級僅預覽')+'</p><p>覺醒後，全部已投入的小節點額外提升 1 級效果，最高 4 級。氣血上限 +20%，碧血丹青傷害 +20%。</p><p>施放無盡・滅、無盡・寂滅或影攝魂後進入極影，殘影同步行動，傷害 +5%、減傷 20%。同時攜帶時由無盡系列觸發。</p>'+(p.lv<2?action(p.lv?'升至 2 級':'啟用','mark'):btn('降至 1 級','stars:down'))+reset
 if(id==='中03')return title+'<p>'+(on?'1 級 · 已滿級':'未啟用 · 上限 1 級')+'</p><p>【影】造成的流派技能傷害 +4%。</p><p>幫會聯賽擊殺敵人後可與屍體互動，易容並改變勢力。可主動結束，與模仿對象過近累計 10 秒會被識破。持續 60 秒，冷卻 120 秒。</p>'+(on?reset:action('啟用','mark'))
 return title+'<p>二選一 · 上限 1 級</p>'+['war','raid'].map((t,i)=>'<section class="choice '+(t===p.talent?'chosen':'')+'"><strong>'+orbitNames[t]+' · '+(i?'副本':'競技')+'</strong><p>'+(i?'首領克制 +5%。強化千刃一念，強化攻擊傷害 +10%。天門墜只需兩次強化攻擊即可發動，擴大範圍並追加一段傷害。鐵衣御姿態或滄瀾鎮海姿態施放御重巒，全隊會心傷害 +2%，持續 60 秒。':'流派抵禦 +5%。開啟四大皆空、善惡斷・白後減傷 25%，持續 1 秒。不攻揮刀結束後減傷 25%，持續 2 秒。')+'</p>'+(t===p.talent?'✦ 已啟用　'+reset:action(on?'切換選擇':'啟用',t))+'</section>').join('')
}
function starMap(){
 const mode=d.starMode,job=d.hero.job,p=orbitData(),plan=p.ids,lit=n=>plan.includes(n.id)
 const used=usedOrbit(p),core=job==='碎夢'
 const lines=constellation.map(n=>{
  const a=starParent[n.id]
  if(!a||!lit(n)||n.id[0]==='中')return ''
  const src=constellation.find(v=>v.id===a)
  const x=src.x,y=a==='中01'?323:src.y,u=n.x,v=n.y,k=n.id[0]
  const bend=a==='中01'?0:Math.abs('上下'.includes(k)?u-x:v-y)*.08
  return '<path d="M'+x+' '+y+' Q'+((x+u)/2+(k==='左'?-1:1)*bend)+' '+((y+v)/2+(k==='上'?-1:1)*bend)+' '+u+' '+v+'" stroke="#83baff" stroke-width="4"/>'
 }).join('')
 const nodes=constellation.map(n=>{
  const on=lit(n),lock=opposed(plan,n.id)
  const icon=({'中02':p.talent==='raid'?30:2,上01:31,上02:32,上05:33,上06:34,上07:34,上09:35,上10:36,右10:37})[n.id]??n.icon
  const pool=groupForStar(n.id,job),art=pool?pool.list.findIndex(t=>t.name===p.pools[n.id]):-1
  const done=art>=0?pool.list[art].name:completedStar(n.id,job)
  const label=(done||n.id+' · '+(outerPools[n.id]?p.pools[n.id]||'技能天賦池':n.id.startsWith('中')?'中央天賦':'屬性待補'))+(lock?' · 另一條路線已啟用':'')
  return '<button class="star '+(on?'mark':'dim')+'" style="left:'+((n.x-139)/12.56)+'%;top:'+n.y/7.07+'%;width:'+n.w/12.56+'%;height:'+n.h/7.07+'%" data-act="star:'+n.id+'" aria-label="武韻節點 '+(done||n.id)+'" title="'+esc(label)+'" aria-pressed="'+(starSelect===n.id)+'">'+(art>=0?'<i class="northIcon" style="background-image:'+pool.art[art]+'"></i>':on?'<i class="sprite'+icon+'" style="background-image:'+starIcons[icon]+'"></i>':'')+(starNumbers&&!done?'<span>'+n.id+'</span>':on&&starMax(n.id)>1?'<b>'+p.ranks[n.id]+'/'+starMax(n.id)+'</b>':'')+'</button>'
 }).join('')
 const effects=core?[p.lv===2?'氣血上限 +20%、碧血丹青傷害 +20%':'',p.talent==='raid'?'首領克制 +5%':p.talent?'流派抵禦 +5%':''].filter(Boolean):[]
 if(core)for(const g of talentGroups)for(const [i,t] of g.list.entries())if(talentOwner(p,g,i))effects.push(t.name)
 const branch=plan.find(x=>/^[上下]/.test(x))?.[0]
 effects.push(...Object.entries(orbitStats(p)).map(([name,num])=>name+' +'+fmt(num)))
 const detail=starSelect?orbitDetail(p,job):'<strong>屬性總覽</strong><p>已使用 '+used+' 點</p><p>'+ (effects.join('、')||'尚無常駐加成')+'</p>'
 const zone=(k,label,l,t,w,h,txt='')=>'<button class="zone '+k+'" data-act="stars:'+k+'" aria-label="'+label+'" title="'+esc(label)+'" style="left:'+l+'%;top:'+t+'%;width:'+w+'%;height:'+h+'%">'+txt+'</button>'
 return '<div data-art="compass" class="orbit '+(starFit?'fit':'')+'"><div class="skyView" id="skyView"><div class="sky" style="background:'+starIcons[38]+' center/100% 100%"><svg viewBox="139 0 1256 707" fill="none">'+lines+'</svg>'+nodes+
 zone('sum','屬性總覽',3,68,14,7)+zone('mode','切換競技與副本',8,88,13,5.4,mode)+zone('reset','一鍵洗點',91,69,9,12)+'<div class="points" title="已使用武韻點數">已用 '+used+' 點</div></div></div>'+
 '<aside class="starSheet orbitNote'+(starSelect||starPanel?'':' resting')+'" aria-live="polite">'+(starSelect||starPanel?btn('關閉','stars:close','sheetClose'):'')+'<div>'+goldSkills(detail)+'</div></aside>'+
 '<div class="orbitBar"><div><strong>'+job+' · '+mode+'</strong>　<small>已用 '+used+' 點 · '+(branch?branch+'路已選':'上下路擇一')+(p.lv===2?' · 已覺醒':'')+'</small></div>'+(branch?btn('洗掉'+branch+'路','stars:clearBranch'):'')+btn(starNumbers?'隱藏編號':'顯示編號','stars:ids')+btn(starFit?'放大羅盤':'完整羅盤','stars:fit','zoomKey')+'</div><div class="orbitNote"><small>中央免費 · '+(p.lv===2?'已點小節點效果 +1 級':'中央主節點升至 2 級可覺醒')+'。'+goldSkills(effects.join('、')||'尚無常駐加成')+'。</small></div></div>'
}
function starAction(act,k){
 const branchBefore=branchState(),key=d.hero.job+d.starMode,p=orbitData(),id=starSelect
 if(act==='star'||['mode','reset','clearBranch','close','sum','off'].includes(k))talentPreview=-1
 const g=groupForStar(id,d.hero.job)
 if(act==='stars'&&g&&/^peek[0-3]$/.test(k))talentPreview=Number(k.slice(4))
 else if(act==='star'){starPanel='';starSelect=starSelect===k?'':k}
 else if(k==='ids')starNumbers=!starNumbers
 else if(k==='fit')starFit=!starFit
 else if(id&&(['mark','max','off','war','raid','down'].includes(k)||/^pool[0-9]*$/.test(k))){
  if(opposed(p.ids,id)||starParent[id]&&!p.ranks[starParent[id]])return
  const r=p.ranks[id]||0
  if(k==='off'){
   delete p.ranks[id]
   const next=normalizeOrbit(p),lost=p.ids.filter(v=>v!==id&&!next.ranks[v])
   if(lost.length&&!confirm('洗掉'+starName(id,d.hero.job)+'也會移除失去連線的 '+lost.map(v=>starName(v,d.hero.job)).join('、')+'。共退回 '+(usedOrbit(orbitData())-usedOrbit(next))+' 點，確定洗點？'))return
  }else if(k==='down'&&r>1)p.ranks[id]=r-1
  else if(g){
   if(!/^pool[0-3]$/.test(k))return
   const i=Number(k.slice(4))
   if(talentOwner(p,g,i))return
   p.pools[id]=g.list[i].name
   p.ranks[id]=1
   talentPreview=i
  }
  else if(outerPools[id]){
   if(!k.startsWith('pool'))return
   const choices=p.choices[id]||[]
   const name=k==='pool'?$('poolName').value.trim().slice(0,32):choices[Number(k.slice(4))]
   if(!name){$('poolName').placeholder='請先輸入技能名稱';$('poolName').focus();return}
   p.choices[id]=[...new Set([...choices,name])]
   p.pools[id]=name
   p.ranks[id]=1
  }else if(id==='中02'){
   if(d.hero.job==='碎夢'&&!['war','raid'].includes(k))return
   p.talent=d.hero.job==='碎夢'?k:'pending';p.ranks[id]=1
  }else if(k==='mark'||k==='max')p.ranks[id]=Math.min(k==='mark'?r+1:3,starMax(id))
 }else{
  if(k==='reset'&&p.ids.length){if(!confirm('洗掉'+key+'全部星位？'))return;p.ranks={}}
  if(k==='clearBranch')for(const x of p.ids)if(/^[上下]/.test(x))delete p.ranks[x]
  if(k==='mode')d.starMode=d.starMode==='競技'?'副本':'競技'
  starPanel=k==='sum'?k:''
  starSelect=''
 }
 d.starPlans[key]=packOrbit(p)
 if(branchBefore!==branchState()&&$('moves')?.querySelector?.('.cellBlock')){
  $('moves').querySelector('.cellBlock').outerHTML=cellGrid('技能')
 }
 const holder=$('wuyun')
 if(holder?.open){
  const board=holder.querySelector('.orbit'),view=$('skyView')
  const top=view.getBoundingClientRect().top
  const template=document.createElement('template')
  template.innerHTML=starMap()
  const next=template.content.firstElementChild
  board.className=next.className
  const nodes=board.querySelectorAll('.star')
  next.querySelectorAll('.star').forEach((fresh,i)=>{
   const old=nodes[i]
   old.className=fresh.className
   old.title=fresh.title
   old.setAttribute('aria-label',fresh.getAttribute('aria-label'))
   old.setAttribute('aria-pressed',fresh.getAttribute('aria-pressed'))
   if(old.innerHTML!==fresh.innerHTML)old.replaceChildren(...fresh.childNodes)
  })
  for(const sel of ['.sky svg','.points','.zone.mode','.starSheet','.orbitBar + .orbitNote','.orbitBar']){
   const old=board.querySelector(sel),fresh=next.querySelector(sel)
   if(old.outerHTML!==fresh.outerHTML){
    const y=old.scrollTop
    old.replaceWith(fresh)
    if(sel==='.starSheet'&&act!=='star'&&starSelect)fresh.scrollTop=y
   }
  }
  if(k==='fit'){
   view.scrollLeft=(view.scrollWidth-view.clientWidth)/2
   view.scrollTop=(view.scrollHeight-view.clientHeight)/2
  }
  if(act!=='star'&&!['ids','close','sum','fit'].includes(k)&&!k.startsWith('peek'))refresh()
  const shift=view.getBoundingClientRect().top-top
  if(Math.abs(shift)>.5)window.scrollBy({top:shift,behavior:'instant'})
 }else render()
 save()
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
  case '火':for(const k of ['最小攻擊','最大攻擊','元素攻擊'])s[k]*=1.06;break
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
