// 每筆裝備以永久 id 識別。fixed 是面板固定加值，rolls 列出可變詞條。
const part=i=>slots[i].replace(/[一二]$/,'')
const art={"songyan":"equipment-0","shuangjin":"equipment-0","cuishan":"equipment-0","wuzong":"equipment-0","zhuixian":"equipment-0","qinglian":"equipment-0","qingsong":"equipment-0","dongsheng":"equipment-0","cuiwei":"equipment-0","qingliu":"equipment-0","yuehua":"equipment-0","songgu":"equipment-0","songhuang":"equipment-1","jinye":"equipment-1","qingquan":"equipment-1","liuyan":"equipment-1","jingke":"equipment-1","wen":"equipment-1","wenplus":"equipment-1","wuling":"equipment-1","wulingplus":"equipment-1","moon":"equipment-1","yin":"equipment-1","cang":"equipment-1","chao":"equipment-2","jinyu":"equipment-2","zhuang":"equipment-2","lan":"equipment-2","lanplus":"equipment-2","lion":"equipment-2","qingrui":"equipment-2","wuya":"equipment-2","wuji":"equipment-2","jiangzhu":"equipment-2","zhuyan":"equipment-2","tianhou":"equipment-2","liunian":"equipment-3","xifeng":"equipment-3","daiyu":"equipment-3","guizun":"equipment-3","huajing":"equipment-3","guizunplus":"equipment-3","huajingplus":"equipment-3","qianyi":"equipment-3","tianya":"equipment-3","yunjiao":"equipment-3","fumo":"equipment-3","wuchang":"equipment-3","baoyu":"equipment-4","mushi":"equipment-4","meng":"equipment-4"}
const tideStats=Object.entries({攻擊:600,破防:900,元素攻擊:400,忽視元素抗性:300})
const tideChoices=array(16,n=>{
 const selected=tideStats.filter((_,i)=>((n^7)&(1<<i)))
 return [selected.map(([k,v])=>k+' +'+v).join('、')||'溯潮未啟用',Object.fromEntries(selected)]
})
const relics=[
 {id:'guizun-137-453',slot:'手套',name:'鬼尊·懸絲馭傀手（137階 · 命中453）',use:'通用',effect:'馭傀',
  fixed:{命中:453,元素抗性:2345},bonus:{攻擊:1280},affixes:{耐力:190,技巧克制:2431,氣血上限:28427,攻擊:1395}},
 {id:'huajing-137-453',slot:'手套',name:'化鯨·鯨襲噬淵手（137階 · 命中453）',use:'通用',effect:'鯨鳴',
  fixed:{命中:453,元素抗性:2345},bonus:{元素攻擊:820},affixes:{耐力:190,技巧克制:2431,氣血上限:28427,攻擊:1395}},
 {id:'guizunplus-137-499',slot:'手套',name:'鬼尊·懸絲馭傀手（137階 · 命中499）',use:'通用',effect:'馭傀',
  fixed:{命中:499,元素抗性:2584},bonus:{攻擊:1280},affixes:{耐力:211,技巧克制:2709,氣血上限:31676,攻擊:1555}},
 {id:'huajingplus-137-499',slot:'手套',name:'化鯨·鯨襲噬淵手（137階 · 命中499）',use:'通用',effect:'鯨鳴',
  fixed:{命中:499,元素抗性:2584},bonus:{元素攻擊:820},affixes:{耐力:211,技巧克制:2709,氣血上限:31676,攻擊:1555}},
 {id:'zhuyan-141',slot:'飾品',name:'朱顏·御火神翎（141階）',use:'副本',effect:'涅槃之力 · 輪迴',cycle:true,
  fixed:{會心:2814,會心抗性:1372},bonus:{攻擊:800,元素攻擊:500},affixes:{首領克制:3102,氣血上限:36266,會心:972},
  choices:[['身法 +242',{身法:242}],['耐力 +242',{耐力:242}],['幸運 +10',{幸運:10}]],
  note:'攻擊首領時附加羽翼斬擊，持續 30 秒，冷卻 4 分鐘。斬擊傷害係數待補，暫不計入試算。'},
 {id:'wuji-141',slot:'飾品',name:'無寂·陰陽惑心傘（141階）',use:'副本',effect:'無常 · 輪迴',cycle:true,
  fixed:{會心:2814,會心抗性:1372},bonus:{命中:750},affixes:{首領克制:3102,氣血上限:36266,會心:972},
  choices:[['耐力 +242',{耐力:242}],['身法 +242',{身法:242}],['幸運 +10',{幸運:10}]]},
 {id:'qingrui-139',slot:'衣服',name:'清蕊·霜霧渡魂裳（139階）',use:'副本',effect:'渡魂 · 輪迴',cycle:true,
  fixed:{氣血上限:59878,元素攻擊:2056},bonus:{命中:300,會心:300},affixes:{首領克制:2899,氣血上限:33893,攻擊:1664},
  choices:[['根骨 +226',{根骨:226}],['力量 +226',{力量:226}],['氣海 +226',{氣海:226}]],
  note:'賽季期間，六道冥途獨珍有根骨詞綴時可使用「探索－思考」，犧牲 50% 氣血，全隊首領克制 +600（素心、妙音改為治療強度）。消耗不扣氣血上限。'},
 {id:'wuya-141',slot:'衣服',name:'巫雅·素璃淨蓮袍（141階）',use:'副本',effect:'登神 · 輪迴',cycle:true,
  fixed:{氣血上限:64070,元素攻擊:2200},bonus:{},affixes:{首領克制:3102,氣血上限:36266,攻擊:1780},
  choices:[['幸運 +10',{幸運:10}],['力量 +242',{力量:242}],['氣海 +242',{氣海:242}],['根骨 +242',{根骨:242}],['身法 +242',{身法:242}],['耐力 +242',{耐力:242}]],
  note:'每收集一件六道冥途獨珍，首領克制 +0.5%，滄瀾破浪賽季翻倍。背包每個化生清霜讓五維各 +10。'},
 {id:'yin-139',slot:'頭盔',name:'殷萬敵·斷義天殘盔（139階）',use:'副本',effect:'斷義 · 輪迴',cycle:true,bossKey:'破防',baseBonus:1500,
  fixed:{防禦:7618,破防:2004},bonus:{},affixes:{首領克制:2899,氣血上限:33893,破防:2270},
  choices:[['力量 +226',{力量:226}],['氣海 +226',{氣海:226}],['根骨 +226',{根骨:226}]],
  note:'攻擊首領時破防 +1500，脫戰時也生效。滄瀾破浪賽季每條六道冥途力量或氣海詞綴再加 300。'},
 {id:'cang-139',slot:'護腕',name:'蒼離·鯨鱗碧濤腕（139階）',use:'副本',effect:'飢淵 · 輪迴',cycle:true,bossKey:'忽視元素抗性',baseBonus:500,
  fixed:{防禦:7618,破防:2004},bonus:{},affixes:{首領克制:2899,氣血上限:33893,破防:2270},
  choices:[['氣海 +226',{氣海:226}],['力量 +226',{力量:226}],['根骨 +226',{根骨:226}]],
  note:'攻擊首領時忽視元素抗性 +500，脫戰時也生效。滄瀾破浪賽季每條六道冥途氣海或力量詞綴再加 100。'},
 {id:'wen-137',slot:'護腕',name:'問鬼·烏啼驚夜腕（137階 · 防禦 6462）',use:'通用',effect:'詭瞳',
  fixed:{防禦:6462,破防:1700},bonus:{忽視元素抗性:660},affixes:{根骨:190,技巧克制:2431,氣血上限:28427,破防:1904}},
 {id:'wenplus-137',slot:'護腕',name:'問鬼·烏啼驚夜腕（137階 · 防禦 7120）',use:'通用',effect:'詭瞳',
  fixed:{防禦:7120,破防:1873},bonus:{忽視元素抗性:660},affixes:{根骨:211,技巧克制:2709,氣血上限:31676,破防:2122}},
 {id:'jingke-141',slot:'武器',name:'荊軻·易水白虹（141階 · 神兵武器）',use:'通用',divine:true,effect:'神威',
  fixed:{最小攻擊:5192,最大攻擊:6345,元素攻擊:3543},bonus:{},affixes:{力量:267,'流派克制%':4.3,氣血上限:39986,元素攻擊:1144},
  choiceLabel:'逆水之寒 · 基礎屬性提高 28.5%',
  choices:[['沿用圖示數值（不重複加成）',{}],['另加 28.5%（僅武器基礎屬性）',{最小攻擊:Math.round(5192*.285),最大攻擊:Math.round(6345*.285),元素攻擊:Math.round(3543*.285)}]],
  note:'計入進攻部位獨珍。攻擊區間依職業自動轉換為內功或外功。逆水之寒預設採用截圖數值，若尚未含加成可另行開啟。承靈之嘯會提高自身攻擊並造成持續撕裂真實傷害，對非玩家傷害更高，持續攻擊可刷新時間。未提供增幅、傷害與持續時間，暫不計入。'},
 {id:'wuling-137',slot:'武器',name:'巫陵·凌淵溯潮槍（137階 · 攻擊 2938～3591）',use:'通用',effect:'溯潮',tide:true,choices:tideChoices,
  fixed:{最小攻擊:2938,最大攻擊:3591,元素攻擊:2006},bonus:{},affixes:{力量:190,氣海:190,攻擊:1395,氣血上限:28427,元素攻擊:813}},
 {id:'wulingplus-137',slot:'武器',name:'巫陵·凌淵溯潮槍（137階 · 攻擊 3237～3957）',use:'通用',effect:'溯潮',tide:true,choices:tideChoices,
  fixed:{最小攻擊:3237,最大攻擊:3957,元素攻擊:2210},bonus:{},affixes:{力量:211,氣海:211,攻擊:1555,氣血上限:31676,元素攻擊:906}},
 {id:'moon-141',slot:'戒指',name:'潮盈貫月（141階 · 競技神兵戒指）',use:'競技',effect:'熔煉',unique:true,forge:['氣血上限','防禦','元素抗性'],
  fixed:{命中:2853,格擋:900},bonus:{},affixes:{身法:273,流派克制:3652,'會心傷害%':10.3,忽視元素抗性:946},
  note:'計入獨珍件數。戒石打造三選一，數值手填，留空不加計。內外功防禦各加上所填數值。戒環效果待補。'},
 {id:'chao-141',slot:'戒指',name:'潮盈尋歌（141階 · 神兵戒指）',use:'神兵',effect:'熔煉',unique:true,forge:['首領克制','攻擊','會心'],
  fixed:{命中:2853,格擋:900},bonus:{},affixes:{身法:273,首領克制:3499,'會心傷害%':10.3,忽視元素抗性:946},
  note:'計入獨珍件數。戒石打造另填一項，留空不加計。戒環升級後解鎖，未提供的效果暫不計入。'},
 {id:'jinyu-139',slot:'飾品',name:'金玉顏·紫葉李花簪（139階）',use:'競技',effect:'簪刃 · 較藝',unique:true,
  fixed:{會心:2630,會心抗性:1283},bonus:{流派克制:1600},affixes:{力量:226,氣海:226,流派克制:3025,氣血上限:33893,會心:908},
  note:'攻擊霸體玩家後，對其傷害提高 5%。僅套用於競技。',choices:[['未觸發',{}],['已攻擊霸體玩家 · 對其傷害 +5%',{}]],choiceLabel:'簪刃狀態'},
 {id:'zhuang-139',slot:'飾品',name:'莊九公·遊方獻義棒（139階）',use:'競技',effect:'遊義 · 較藝',unique:true,
  fixed:{會心:2630,會心抗性:1283},bonus:{流派克制:1600},affixes:{力量:226,氣海:226,流派克制:3025,氣血上限:33893,會心:908},
  note:'攻擊帶護盾玩家後，對其傷害提高 5%。僅套用於競技。',choices:[['未觸發',{}],['已攻擊帶護盾玩家 · 對其傷害 +5%',{}]],choiceLabel:'遊義狀態'},
 {id:'lan-137',slot:'頭盔',name:'藍無意·風月盡歡顏（137階 · 防禦 6462）',use:'通用',effect:'覆心',
  fixed:{防禦:6462,破防:1700},bonus:{破防:2000},affixes:{根骨:190,技巧克制:2431,氣血上限:28427,破防:1904}},
 {id:'lanplus-137',slot:'頭盔',name:'藍無意·風月盡歡顏（137階 · 防禦 7120）',use:'通用',effect:'覆心',
  fixed:{防禦:7120,破防:1873},bonus:{破防:2000},affixes:{根骨:211,技巧克制:2709,氣血上限:31676,破防:2122}},
 {id:'lion-137',slot:'頭盔',name:'鳴鑼瑞獅·繡眼金睛（137階）',use:'副本',effect:'喝彩 · 繡逐',
  fixed:{防禦:6462,破防:1700},bonus:{首領克制:2000},affixes:{根骨:190,首領克制:2431,氣血上限:28427,破防:1904},
  choiceLabel:'喝彩狀態',choices:[['未觸發',{}],['觸發中（5 秒）',{首領克制:200}]],
  note:'戰鬥中使用燕迴風、跳躍或「繡球衝擊」後，首領克制額外 +200、移速 +30%，持續 5 秒。觸發時面板顯示即時值，240 秒結算按觸發一次估算。繡逐 · 釋放繡球衝擊時，每層福氣額外削減鳴鑼瑞獅 1% 擊破值，合力釋放時額外削減 5%。擊破值不計入傷害。'},
 {id:'tianhou-137',slot:'飾品',name:'天后·海晏定瀾珠（137階）',use:'通用',effect:'定瀾',
  fixed:{會心:2231,會心抗性:1088},bonus:{命中:666},affixes:{力量:190,氣海:190,技巧克制:2431,氣血上限:28427,會心:762},
  note:'造成傷害時，溢出命中等量轉為會心，上限 666。依目標格擋及試算命中率超過 100% 的部分換算，面板不預加。'},
 {id:'liunian-137',slot:'飾品',name:'流年·碧葉同心玨（137階）',use:'通用',effect:'偕諾',
  fixed:{會心:2458,會心抗性:1199},bonus:{},affixes:{力量:211,氣海:211,技巧克制:2709,氣血上限:31676,會心:849},
  note:'逗玩寵物後擇一生效。貓咪於戰鬥中隨機觸發，請選單次結果試算。狗狗為全隊效果，僅計本角色。',
  choices:[['其他 · 攻擊 +720、元素攻擊 +450',{攻擊:720,元素攻擊:450}],['未啟動',{}],['貓咪 · 攻擊 +1600',{攻擊:1600}],['貓咪 · 元素攻擊 +1000',{元素攻擊:1000}],['狗狗 · 攻擊 +240、元素攻擊 +150',{攻擊:240,元素攻擊:150}],['福寶寶 · 防禦 +1400、元素抗性 +480',{防禦:1400,元素抗性:480}]]},
 {id:'xifeng-137',slot:'飾品',name:'王熙鳳·風月寶鑑（137階）',use:'副本',effect:'風月',
  fixed:{會心:2458,會心抗性:1199},bonus:{破防:2200},affixes:{力量:211,氣海:211,首領克制:2709,氣血上限:31676,會心:849},
  note:'藏機 · 僅對朱顏狀態的王熙鳳提高 5% 傷害。選擇此情境會將副本木樁視為該首領，不影響競技。',
  choices:[['一般目標',{}],['王熙鳳 · 朱顏狀態（傷害 +5%）',{}]]},
 {id:'daiyu-137',slot:'飾品',name:'林黛玉·絳珠仙草（137階）',use:'副本',effect:'絳珠',
  fixed:{會心:2458,會心抗性:1199},bonus:{忽視元素抗性:660},affixes:{力量:211,氣海:211,首領克制:2709,氣血上限:31676,會心:849},
  note:'穿戴期間氣血回復速度歸零，卸下後恢復。'},
 {id:'jiangzhu-137',slot:'飾品',name:'林黛玉·絳珠仙草·木石盟（137階）',use:'副本',effect:'絳珠 · 前盟',
  fixed:{會心:2458,會心抗性:1199},bonus:{忽視元素抗性:730},affixes:{力量:211,氣海:211,首領克制:2709,氣血上限:31676,會心:849},
  note:'與賈寶玉戰鬥時，「木石前盟」階段拾取淚滴後的治療效果半徑增加 50%。不影響治療量或氣血回復速度。'},
 {id:'qianyi-137',slot:'飾品',name:'千弈·連橫同契珞（137階）',use:'通用',effect:'同契',
  fixed:{會心:2231,會心抗性:1088},bonus:{},affixes:{力量:190,氣海:190,技巧克制:2431,氣血上限:28427,會心:762}},

 {id:'wuchang-137',slot:'戒指',name:'無常·亦有道（137階）',use:'競技',effect:'我盜',
  fixed:{命中:2154,格擋:680},bonus:{流派克制:1300,流派抵禦:1300},affixes:{身法:190,流派克制:2537,氣血上限:28427,忽視元素抗性:657}},
 {id:'baoyu-137',slot:'項鍊',name:'賈寶玉·通靈寶玉（137階）',use:'副本',effect:'頑石',
  fixed:{最小攻擊:1428,最大攻擊:1746,會心抗性:2176},bonus:{會心:800,命中:-50},affixes:{身法:190,首領克制:2431,氣血上限:28427,元素攻擊:813}},
 {id:'mushi-137',slot:'項鍊',name:'賈寶玉·通靈寶玉·木石盟（137階）',use:'副本',effect:'頑石',
  fixed:{最小攻擊:1573,最大攻擊:1923,會心抗性:2398},bonus:{會心:850},affixes:{身法:211,首領克制:2709,氣血上限:31676,元素攻擊:906},
  note:'前盟 · 靠近林黛玉可緩慢恢復「絳珠生魂」生命值，效果不疊加。此效果不計入木樁傷害。'},
 {id:'meng-137',slot:'腰帶',name:'孟別緒·寄音離弦帶（137階）',use:'競技',effect:'守律',
  fixed:{格擋:1249,元素抗性:1214,忽視元素抗性:504},bonus:{流派克制:2800},affixes:{耐力:211,氣盾:2056,氣血上限:31676,忽視元素抗性:732}},
 {id:'meng-139',slot:'腰帶',name:'孟別緒·寄音離弦帶（139階）',use:'競技',effect:'守律',
  fixed:{格擋:1336,元素抗性:1299,忽視元素抗性:540},bonus:{流派克制:3000},affixes:{耐力:226,氣盾:2200,氣血上限:33893,忽視元素抗性:783}},

 {id:'tianya-137',slot:'鞋子',name:'天涯客·行山踏海履（137階）',use:'競技',effect:'坦途',
  fixed:{格擋:1249,元素抗性:1214,忽視元素抗性:504},bonus:{流派抵禦:2800},affixes:{耐力:211,氣盾:2056,氣血上限:31676,忽視元素抗性:732}},
 {id:'tianya-139',slot:'鞋子',name:'天涯客·行山踏海履（139階）',use:'競技',effect:'坦途',
  fixed:{格擋:1336,元素抗性:1299,忽視元素抗性:540},bonus:{流派抵禦:3000},affixes:{耐力:226,氣盾:2200,氣血上限:33893,忽視元素抗性:783}},
 {id:'yunjiao-137',slot:'戒指',name:'雲皎·蜃影鳴環（137階）',use:'競技',effect:'蜃影',
  fixed:{命中:2373,格擋:749},bonus:{破防:1300,忽視元素抗性:440},affixes:{身法:211,流派克制:2827,氣血上限:31676,忽視元素抗性:732}},
 {id:'yunjiao-139',slot:'戒指',name:'雲皎·蜃影鳴環（139階）',use:'競技',effect:'蜃影',
  fixed:{命中:2539,格擋:801},bonus:{破防:1400,忽視元素抗性:480},affixes:{身法:226,流派克制:3025,氣血上限:33893,忽視元素抗性:783}},
 {id:'fumo-137',slot:'戒指',name:'浮墨·千帆無恨戒（137階）',use:'通用',effect:'濯浪',
  fixed:{命中:2373,格擋:749},bonus:{會心:850},affixes:{身法:211,技巧克制:2709,氣血上限:31676,忽視元素抗性:732}}
]
const isDivine=e=>!!(e?.divine||e?.forge)
function itemIcon(e,large=false){
 if(!e?.bai&&!relics.includes(e))return ''
 const [key,level]=e.id.split('-')
 if(!Object.hasOwn(art,key))return ''
 return '<span aria-hidden="true" class="art '+(large?'diamondArt':'')+(isDivine(e)?' divine':'')+'"><img alt="" class="gear-'+key+'" data-art="'+art[key]+'">'+(large?'<b>'+esc(level)+'</b>':'')+(e.bai?'':'<i class="rareMark">'+(isDivine(e)?'神':'珍')+'</i>')+'</span>'
}
function relicView(e,job=d.hero.job){
 const kind=attackKey(job)
 const names={'流派克制%':'全流派克制',防禦:'內外功防禦各',破防:'內外功破防各',會心:'會心',命中:e.bai&&e.slot!=='手套'?kind.slice(0,2)+'命中':'內外功命中各',格擋:'內外功格擋各',氣盾:'所有氣盾',會心抗性:'抗外功會心、抗內功會心各',攻擊:kind,最小攻擊:'最小'+kind,最大攻擊:'最大'+kind}
 const value=(v,k)=>'<strong'+(v<0?' class="loss"':'')+'>'+(v>=0?'+':'')+(k?.endsWith('%')?percent(v):fmt(v))+'</strong>'
 const group=(title,data)=>'<div class="gearMeta">'+title+'</div>'+Object.entries(data).map(([k,v])=>'<div class="row"><span>'+(names[k]||k.replace(/%$/,''))+'</span>'+value(v,k)+'</div>').join('')
 const mods=fixedMods(e)
 const totals=unique(mods.map(m=>m.key)).map(k=>{
  const rows=mods.filter(m=>m.key===k)
  return rows.length>1?'<div class="row ignoreSum"><span>'+k+'合計</span>'+value(sum(rows.map(m=>m.val)))+'</div>':''
 }).join('')
 return '<div class="relic"><div class="artTitle">'+itemIcon(e)+'<b>'+esc(e.name)+'</b></div>'+group(e.use+' · 基礎屬性（唯讀）',e.fixed)+(e.bai?'':group((isDivine(e)?'神兵 · ':'獨珍 · ')+e.effect,e.bonus))+(e.note?'<p>'+esc(e.note)+'</p>':'')+group('固定詞綴',e.affixes)+totals+'</div>'
}
const bailian=[
 ['songyan','玉韻·松顏戒','戒指','副本',{命中:2373,格擋:749},{身法:211,首領克制:2709,氣血上限:31676,忽視元素抗性:732},137],
 ['shuangjin','犀照·霜金手','手套','副本',{命中:534,元素抗性:2765},{耐力:226,首領克制:2899,氣血上限:33893,攻擊:1664}],
 ['cuishan','燭幽·翠山袖','護腕','競技',{防禦:7618,破防:2004},{根骨:226,氣盾:2200,氣血上限:33893,破防:2270}],
 ['wuzong','犀照·霧蹤冠','頭盔','副本',{防禦:7618,破防:2004},{根骨:226,首領克制:2899,氣血上限:33893,破防:2270}],
 ['zhuixian','遊園·追弦冠','頭盔','競技',{防禦:7120,破防:1873},{根骨:211,氣盾:2056,氣血上限:31676,破防:2122},137],
 ['qinglian','犀照·青蓮履','鞋子','副本',{格擋:1336,元素抗性:1299,忽視元素抗性:540},{耐力:226,首領克制:2899,氣血上限:33893,忽視元素抗性:783}],
 ['qingsong','燭幽·青松甲','衣服','競技',{氣血上限:59878,元素攻擊:2056},{根骨:226,流派抵禦:3025,氣血上限:33893,攻擊:1664}],
 ['dongsheng','鶯音·東昇甲','衣服','副本',{氣血上限:55961,元素攻擊:1921},{根骨:211,首領克制:2709,氣血上限:31676,攻擊:1555},137],
 ['cuiwei','燭幽·翠微帶','腰帶','競技',{格擋:1336,元素抗性:1299,忽視元素抗性:540},{耐力:226,氣盾:2200,氣血上限:33893,忽視元素抗性:783}],
 ['qingliu','犀照·清流帶','腰帶','副本',{格擋:1336,元素抗性:1299,忽視元素抗性:540},{耐力:226,首領克制:2899,氣血上限:33893,忽視元素抗性:783}],
 ['yuehua','燭幽·月華手','手套','競技',{命中:534,元素抗性:2765},{耐力:226,流派抵禦:3025,氣血上限:33893,攻擊:1664}],
 ['songgu','犀照·松谷袖','護腕','副本',{防禦:7618,破防:2004},{根骨:226,首領克制:2899,氣血上限:33893,破防:2270}],
 ['songhuang','燼明·松篁戒','戒指','競技',{命中:2539,格擋:801},{身法:226,流派克制:3025,氣血上限:33893,忽視元素抗性:783}],
 ['jinye','洞玄·金葉鐲','飾品','副本',{會心:2630,會心抗性:1283},{力量:226,首領克制:2899,氣血上限:33893,會心:908}],
 ['qingquan','燼明·清泉鐲','飾品','競技',{會心:2630,會心抗性:1283},{力量:226,流派克制:3025,氣血上限:33893,會心:908}],
 ['liuyan','燼明·流雁鏈','項鍊','競技',{最小攻擊:1684,最大攻擊:2058,會心抗性:2566},{身法:226,流派克制:3025,氣血上限:33893,元素攻擊:970}]
].map(([key,title,slot,use,fixed,affixes,tier=139])=>({id:key+'-'+tier,name:title+'（'+tier+'階 · 百鍊'+use+'）',tier,slot,use,fixed,affixes,bonus:{},bai:true}))
const baiTable={
 '上身競技':{137:{2:[15.4,1920],4:[15.4,2016]},139:{2:[15.6,1976],4:[15.6,2074]}},
 '上身副本':{137:{2:[16.3,1276],4:[16.3,1322]},139:{2:[16.6,1316],4:[16.6,1363]}},
 '下身副本':{137:{2:[16.3,1276]},139:{2:[16.6,1316]}},
 '下身競技':{139:{2:[13.1,1864]}}
}
function baiPlan(parts){
 const buckets=['上身副本','上身競技','下身副本','下身競技'].map(key=>{
  const levels=parts.filter(o=>o.side+o.use===key).map(o=>o.tier).sort((a,b)=>b-a)
  return {side:key.slice(0,2),use:key.slice(2),levels,key}
 })
 const winner=buckets.find(b=>b.levels.length>=2)
 const rows=[],mods=[]
 for(const {levels,side,use,key} of buckets){
  if(!levels.length)continue
  for(const n of side==='上身'?[2,4]:[2]){
   const tier=levels[n-1],active=!!tier&&winner?.use===use
   const effect=baiTable[key]?.[tier||levels[levels.length-1]]?.[n],stat=use==='副本'?'首領克制':side==='上身'?'流派抵禦':'流派克制'
   if(active&&effect)mods.push({key:stat,val:effect[1]},{key:stat+'%',val:effect[0]})
   rows.push({side,use,n,count:levels.length,tier,active,effect,stat})
  }
 }
 return {rows,mods,winner}
}
function baiState(items){
 const parts=[]
 items.forEach((x,i)=>{
  const e=lookup(i,x.id)
  if(i!==6&&e?.bai&&equipped(x))parts.push({side:i<6?'上身':'下身',use:e.use,tier:e.tier})
 })
 return baiPlan(parts)
}
function baiView(items){
 const {rows,winner}=baiState(items)
 if(!rows.length)return ''
 return '<div class="baiPanel"><strong>百鍊套裝　'+(winner?winner.use+'向':'尚未成套')+'</strong>'+rows.map(r=>{
  const status=r.active?(r.effect?'已啟用':'數值待補'):r.tier?'未啟用 · '+winner.side+winner.use+'優先':'差 '+(r.n-r.count)+' 件'
  return '<div class="baiRow"><div>'+r.side+' · '+r.use+' '+r.n+' 件'+(r.tier?'（'+r.tier+' 階）':'')+'<br><small>'+(r.effect?r.stat+' +'+fmt(r.effect[0])+'%、+'+fmt(r.effect[1]):'效果待補')+'</small></div><span class="'+(r.active&&r.effect?'baiOn':'')+'">'+status+'</span></div>'
 }).join('')+'</div>'
}
const equipmentBook=[
 ...bailian,
 ...relics,
 ...unique(slots.map((_,i)=>part(i))).map(slot=>({id:'base-'+slot,slot,name:'固定'+slot+'（待補）',fixed:{}})),
 {id:'roll-ring',slot:'戒指',name:'隨機戒指',fixed:{},rolls:aff},
 {id:'roll-weapon',slot:'武器',name:'隨機武器',fixed:{},rolls:aff}
]
const lookup=(i,id)=>equipmentBook.find(e=>e.slot===part(i)&&e.id===id)
const fixedMods=e=>[e.fixed,e.bonus,e.affixes].filter(Boolean).flatMap(o=>Object.entries(o)).map(([key,val])=>({key,val}))
const randomPart=e=>!!e?.rolls&&['戒指','武器'].includes(e.slot)
function ringBusy(items,i){
 return part(i)==='戒指'&&items.some((x,j)=>j!==i&&part(j)==='戒指'&&equipped(x)&&randomPart(lookup(j,x.id)))
}
const scenario=(e,n)=>e?.choices?.[Number.isInteger(n)&&n>=0&&n<e.choices.length?n:0]
function robeStat(a){
 return a.job==='妙音'||a.job==='素問'&&a.suMode==='素心'?'治療強度':'首領克制'
}
const countOf=(n,def=0)=>Number.isSafeInteger(n)&&n>=0&&n<=1e9?n:def
function robeStats(items){
 const x=items[3],robe=equipped(x)&&x.id==='wuya-141'
 return {pct:robe?countOf(x.collected,5)*(x.season===false?0.5:1):0,
 points:robe?countOf(x.frost)*10:0,
 think:!!(activeCycle(items,'qingrui-139')&&x.think&&cycleCount(items,'根骨'))}
}
function robeInputs(e){
 if(e.id==='wuya-141')return '<div class="grid"><label>六道冥途獨珍收集件數<input id="collected" type="number" min="0" step="1" max="1000000000" required value="'+countOf(pickState.collected,5)+'"></label><label>背包化生清霜數量<input id="frost" type="number" min="0" step="1" max="1000000000" required value="'+countOf(pickState.frost)+'"></label></div><p>'
 if(e.id==='qingrui-139')return '<label>探索－思考<select id="think"><option value="no">未使用</option><option value="yes" '+(pickState.think?'selected':'')+'>已使用（犧牲 50% 氣血）</option></select></label><p>'
 return ''
}
function scenarioView(e,n){
 if(e.tide){
  const active=scenario(e,n)[1]
  return '<div class="row"><strong id="tideCount">溯潮 · '+Object.keys(active).length+' / 4</strong><button type="button" id="tideAll">全部啟用</button><button type="button" id="tideNone">全關</button></div>'+
   tideStats.map(([k,v],i)=>'<label class="tideLine"><input type="checkbox" id="tide'+i+'" '+(active[k]?'checked':'')+'>'+k+' +'+v+'</label>').join('')+'<p>試算可同時開啟四條，截圖中的遊戲上限為三條。</p>'
 }
 if(!e.choices)return ''
 if(e.cycle)return '<label>輪迴 · 第一條詞綴<select id="gearScenario">'+e.choices.map(([label],j)=>'<option value="'+j+'" '+(scenario(e,n)===e.choices[j]?'selected':'')+'>'+label+'</option>').join('')+'</select></label>'+
 '<label>滄瀾破浪賽季<select id="featherSeason"><option value="on">套用賽季效果</option><option value="off" '+(pickState.season===false?'selected':'')+'>不套用</option></select></label>'+
 (e.bossKey?'<p>以下加成僅計入副本首領試算。':e.slot==='衣服'?robeInputs(e):e.id==='wuji-141'?'<label>六道冥途難度<select id="umbrellaMode"><option value="normal">一般</option><option value="double" '+(pickState.double?'selected':'')+'>榮譽／史詩挑戰（雙倍）</option></select></label><p>六道冥途獨珍每條耐力詞綴提供全隊 1% 首領抵禦，榮譽及史詩挑戰翻倍。':'<p>六道冥途獨珍每條身法詞綴提供 0.5% 首領克制。')+'<br><strong id="featherPreview"></strong></p>'
 return '<label>'+(e.choiceLabel||(e.id==='liunian-137'?'逗玩寵物':'藏機目標'))+'<select id="gearScenario">'+e.choices.map(([label],j)=>'<option value="'+j+'" '+(scenario(e,n)===e.choices[j]?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select></label>'
}
function cycleCount(items,key){
 return items.filter((x,i)=>{
  const e=lookup(i,x.id)
  return equipped(x)&&e?.cycle&&scenario(e,x.scenario)[1][key]
 }).length
}
function activeCycle(items,id){
 return items.find(x=>equipped(x)&&x.id===id&&x.season!==false)
}
function seasonBonus(items){
 return activeCycle(items,'zhuyan-141')?cycleCount(items,'身法')*0.5:0
}
function umbrellaBonus(items){
 const umbrella=activeCycle(items,'wuji-141')
 return umbrella?cycleCount(items,'耐力')*(umbrella.double?2:1):0
}
function bossBonus(items,e){
 const count=activeCycle(items,e.id)?cycleCount(items,'力量')+cycleCount(items,'氣海'):0
 return e.baseBonus+count*(e.baseBonus/5)
}
function cycleSummary(items,id){
 const e=relics.find(v=>v.id===id)
 if(e?.bossKey)return '對首領'+e.bossKey+' +'+fmt(bossBonus(items,e))
 if(id==='wuya-141'){
  const v=robeStats(items)
  return '收集首領克制 +'+percent(v.pct)+' · 五維各 +'+v.points
 }
 if(id==='qingrui-139'){
  if(!activeCycle(items,id))return '渡魂賽季效果未開啟'
  if(!cycleCount(items,'根骨'))return '渡魂未啟用，需根骨詞綴'
  return robeStats(items).think?'渡魂 · '+robeStat(items===d.enemy.load.裝備||items.previewEnemy?d.enemy:d.hero)+' +600':'渡魂 · 未使用思考'
 }
 return id==='wuji-141'?'全隊首領抵禦 +'+umbrellaBonus(items)+'%':'賽季首領克制 +'+percent(seasonBonus(items))
}
function cycleBusy(items,i,e){
 return (e?.cycle||e?.unique)&&items.some((x,j)=>j!==i&&equipped(x)&&x.id===e.id)
}
function forgeMod(e,m){
 return {key:e.forge.includes(m?.key)?m.key:e.forge[0],val:e.forge.includes(m?.key)&&Number.isFinite(m.val)&&m.val>=0?m.val:0}
}
function forgeView(e){
 const m=pickState.forge=forgeMod(e,pickState.forge)
 return '<div class="gearMeta">神兵打造 · 戒石</div><label>打造屬性<select id="forgeKey">'+e.forge.map(k=>'<option value="'+k+'" '+(k===m.key?'selected':'')+'>'+(k==='防禦'?'內外功防禦':k)+'</option>').join('')+'</select></label><label>打造數值<input id="forgeValue" type="number" min="0" max="1000000000" step="any" inputmode="decimal" placeholder="手動填寫" value="'+(m.val||'')+'"></label><p id="forgePreview"></p>'
}
function equipmentMods(x,i){
 if(!x.id)return x.mods
 const e=lookup(i,x.id)
 if(e?.forge)return fixedMods(e).concat(forgeMod(e,x.mods?.[0]))
 if(e?.choices){
  const mods=fixedMods(e).concat(Object.entries(scenario(e,x.scenario)[1]).map(([key,val])=>({key,val})))
  return mods
 }
 return e?fixedMods(e).concat(randomPart(e)?x.mods.filter(m=>e.rolls.includes(m.key)):[]):[]
}
function bond(items){
 let defense=0,offense=0,lv=0,enabled=false
 items.forEach((x,i)=>{
  if(!equipped(x)||!relics.includes(lookup(i,x.id)))return
  if(x.id==='qianyi-137')enabled=true
  if(i<6)defense++
  else offense++
  if(x.id.split('-')[1]==='137')lv++
 })
 if(!enabled)return null
 const mods=[]
 if(defense>=2)mods.push({key:'破防',val:400},{key:'忽視元素抗性',val:140})
 if(offense>=2)mods.push({key:'技能增強',val:750})
 if(lv>=2)mods.push({key:'會心',val:lv>=4?200:100})
 return {defense,offense,lv,mods}
}
function bondView(items){
 const b=bond(items)
 if(!b)return ''
 const line=(active,text)=>'<p>'+(active?'<strong>已啟用</strong>':'未啟用')+'　'+text+'</p>'
 return '<div class="gearMeta">同契 · 獨珍羈絆試算</div>'+
 line(b.defense>=2,'防禦部位 '+b.defense+'/2　破防 +400、忽視元素抗性 +140')+
 line(b.offense>=2,'進攻部位 '+b.offense+'/2　全技能傷害提高 +750（按技能增強估算）')+
 line(b.lv>=2,'137 階 '+b.lv+' 件　會心 +'+(b.lv>=4?200:b.lv>=2?100:0))+
 '<p>含同契珞自身。僅計 137 階時，2 件會心 +100，4 件改為 +200。</p>'
}
// 以各階完美度依序比對，不能單用總和推算。
// 各列依序為三至五階完美度（每 10% 一格）及兩項黃色加成。
// 係數為前兩階合計、三至五階每 10% 增量。以飾品兩屬性滿階占比的平均為參考，
// 在符合所有實測值的解中，選取各階滿值與等比例參考值平方差最小者。
const observedStages={},stageRates={}
function registerStages(indices,keys,rows,rates){
 const presets=rows.map(([a,b,c,x,y])=>({levels:[100,100,a*10,b*10,c*10,0],bonus:{[keys[0]]:x,[keys[1]]:y}}))
 for(const i of indices){
  observedStages[i]=presets
  stageRates[i]=Object.fromEntries(keys.map((k,j)=>[k,rates[j]]))
 }
}
registerStages([8, 9],["會心", "會心抗性"],[[7, 10, 4, 533, 314], [9, 7, 8, 607, 357], [10, 7, 8, 620, 365], [10, 6, 10, 654, 384]],[[134.0, 13.0, 20.0, 27.0], [88.0, 8.0, 11.0, 15.0]])
registerStages([6],["攻擊", "元素攻擊"],[[9, 9, 8, 322, 534], [10, 8, 8, 319, 528]],[[70.7358227, 6.6413147, 9.6413147, 13.090064], [117.3522722, 10.502637, 16.502637, 21.7000328]])
registerStages([0],["防禦", "破防"],[[10, 8, 10, 1031, 728], [10, 8, 7, 912, 644]],[[209.1687319, 19.6040413, 28.6405235, 39.6666667], [147.7300807, 13.8459841, 20.2262598, 28.0]])
registerStages([2],["命中", "元素抗性"],[[10, 7, 7, 381, 296], [9, 8, 8, 402, 312]],[[90.8322514, 8.4216323, 12.497303, 16.9243293], [70.7229997, 6.663353, 9.6128591, 13.0504938]])
registerStages([1],["防禦", "破防"],[[10, 6, 10, 793, 491], [10, 10, 6, 761, 471]],[[172.3023195, 16.1586098, 23.6944739, 31.6944739], [106.6635115, 10.0029689, 14.644175, 19.644175]])
registerStages([4],["元素抗性", "忽視元素抗性"],[[10, 6, 8, 209, 216], [10, 10, 8, 237, 244]],[[48.6822139, 4.5607136, 7.0, 9.0888312], [50.8744622, 4.7702489, 7.0, 9.4278811]])
registerStages([3],["氣血上限", "元素攻擊"],[[9, 9, 9, 16968, 129], [9, 10, 9, 17472, 133]],[[3528.4400135, 331.1078304, 504.0, 658.1766125], [26.2410772, 2.4647633, 4.0, 4.9528948]])
registerStages([7],["攻擊", "會心抗性"],[[9, 7, 9, 116, 401], [9, 7, 10, 121, 418]],[[25.2291835, 2.3689422, 3.4929052, 5.0], [88.3345065, 8.2898571, 12.1509685, 17.0]])
registerStages([5],["元素抗性", "忽視元素抗性"],[[8, 8, 8, 214, 220], [9, 8, 7, 209, 216]],[[49.5423256, 4.4020192, 6.7531708, 9.4020192], [50.8666666, 5.0983647, 6.9449374, 9.0983647]])
registerStages([10, 11],["命中", "格擋"],[[7, 9, 6, 170, 155], [8, 9, 7, 182, 166], [9, 9, 8, 194, 177]],[[42.0764243, 4.0538565, 5.7633021, 7.9461435], [38.1504659, 3.7238399, 5.2361883, 7.2761601]])
function stageInfo(work,i){
 if(work.legacy[i])return {bonus:work.boosts[i],status:''}
 const levels=work.stages[i], [one,two,a,b,c,six]=levels
 if(!levels.some(Boolean))return {status:'未強化'}
 if(one!==100||two!==100)return {status:'單件加成須第 1、2 階皆為 100%，未計入單件屬性'}
 if((!a&&(b||c))||(!b&&c))return {status:'請先選擇前一階，未計入'}
 const sample=observedStages[i].find(r=>r.levels.slice(0,5).every((v,j)=>v===levels[j]))
 const bonus=sample?.bonus??Object.fromEntries(Object.entries(stageRates[i]).map(([k,[base,x,y,z]])=>
  [k,Math.round(base+(x*a+y*b+z*c)/10+1e-7)]))
 const status=sample?'截圖實測':i===8||i===9?'飾品公式推算':'依飾品比例推算'
 return {bonus,status:status+(six?' · 第 6 階未計入單件屬性':'')}
}
function stageBonus(work,i){return stageInfo(work,i).bonus}
const enhanceTiers=[
 {tier:'一階',level:1,quality:100,points:6382,stats:{攻擊:425,元素攻擊:250,氣血上限:21000}},
 {tier:'二階',level:4,quality:360,points:6834,stats:{攻擊:435,元素攻擊:300,氣血上限:22000}},
 {tier:'三階',level:6,quality:450,points:7270,stats:{攻擊:440,元素攻擊:350,氣血上限:23000}}
]
function enhanceSet(work){
 const pieces=work.stages.map((levels,i)=>{
  let level=0,quality=0
  if(!work.legacy[i])for(const n of levels){if(!n)break;level++;quality+=n}
  return {level,quality}
 })
 let strength=0,perfect=0,score=0
 const rows=enhanceTiers.map((t,j)=>{
  const count=pieces.filter(v=>v.level>=t.level).length
  const good=pieces.filter(v=>v.quality>=t.quality).length
  if(count===12){
   strength=j+1
   score+=640
   if(good===12){perfect=j+1;score+=t.points}
  }
  return {...t,count,good}
 })
 const stats={}
 if(strength)for(const k of ['根骨','力量','氣海','耐力','身法'])stats[k]=8*strength
 for(const t of rows.slice(0,perfect))for(const [k,v] of Object.entries(t.stats))stats[k]=(stats[k]||0)+v
 return {strength,perfect,score,stats,rows}
}
function enhanceView(work){
 const {strength,perfect,score,rows,stats}=enhanceSet(work)
 const progress=(n,label)=>'<div class="setProgress"><span>'+label+'</span><b class="'+(n===12?'met':'')+'">'+n+' / 12 件</b></div>'
 const column=(name,rank,quality)=>'<section><h4>'+name+'<b>'+(rank?rows[rank-1].tier:'未啟動')+'</b></h4>'+rows.map((t,j)=>{
  const live=j<rank
  const effect=quality?Object.entries(t.stats).map(([k,v])=>k+' +'+v).join('　'):'根骨、力量、氣海、耐力、身法各 +8'
  return '<div class="setRow '+(live?'effective':'')+'"><div class="setTitle"><strong>'+t.tier+'</strong><small>評分 +'+(quality?t.points:640)+'</small><b>'+(live?'已啟動':'未達成')+'</b></div>'+
   progress(t.count,'強化等級 +'+t.level)+(quality?progress(t.good,'完美度 '+t.quality+'%'):'')+'<div class="setEffect">'+effect+'</div></div>'
 }).reverse().join('')+'</section>'
 return '<div class="setHeading"><strong>強化套裝</strong><b>套裝評分 +'+score+'</b></div>'+(strength?'<div class="setTotal">累計加成　五維各 +'+stats.力量+(perfect?'　攻擊 +'+stats.攻擊+'　元素攻擊 +'+stats.元素攻擊+'　氣血上限 +'+stats.氣血上限:'')+'</div>':'')+'<div class="setColumns">'+column('全身強化',strength,false)+column('全身完美度',perfect,true)+'</div><p>達標的各階同時啟動，屬性與評分都會累加。每件從第 1 階連續計算，沿用舊加成的部位不計件數。</p>'
}
function applyWorkshop(s,work){
 const set=enhanceSet(work)
 add(s,'總評',set.score)
 for(const [stat,v] of Object.entries(set.stats))add(s,stat,v)
 for(const id of activeCraftIds(d.hero.job)){
  const {manual,fixed,art,q}=craftStats(work[id],d.hero.job,id)
  if(art?.skill)s.項鍊強化={skill:art.skill,branches:art.branches,pct:2+2*q}
  if(id==='shoes'&&fixed['首領克制%'])s.鞋子首領=fixed['首領克制%']
  for(const group of [manual,fixed])for(const [k,v] of Object.entries(group))if(v)add(s,k,v)
 }
 for(let i=0;i<slots.length;i++){
  const bonus=stageBonus(work,i)
  if(bonus)apply(s,Object.entries(bonus).filter(([,val])=>val).map(([key,val])=>({key,val})))
 }
 for(const [i] of socketSlots)apply(s,jadePlan(work,i).mods)
}
function jadePlan(work,i){
 const stones=work.stones[i],kind=jadeType(i),mods=[]
 const valid=[]
 const rows=stones.map((stone,j)=>{
  const {name,level,key,val}=stone
  if(!name&&specialHole(i,j))return val?'舊值不適用專孔，未計入':'僅限臨風青玉'
  if(name&&specialHole(i,j)!==(name===windJade))return '舊配裝孔位不符，未計入'
  if(name)valid.push(stone)
  if(!name){
   if(key==='空孔'||!val||!stone.useOld)return ''
   mods.push({key,val})
   return '沿用舊值 · '+key+' +'+val
  }
  const match=r=>r.kind===kind&&r.name===name&&r.level===level
  const local=work.records.filter(match),effects=local.length?local:jadeValues.filter(match)
  if(!effects.length)return '此級數值待補，未計入'
  mods.push(...effects.map(r=>({...r,key:jadeStat(r.key)})))
  return (local.length?'自訂 · ':'')+effects.map(r=>jadeLabel(r.key,kind)+' +'+r.val).join('、')
 })
 const rules=jadeSets.filter(r=>r.slot===i).sort((a,b)=>b.names.length-a.names.length)
 const active=[],sets=[]
 let winner=0
 for(const rule of rules){
  const levels=rule.names.map(n=>Math.max(0,...valid.filter(t=>t.name===n).map(t=>t.level)))
  const min=Math.min(...levels),level=min||1
  const dim=!rule.extra&&winner>rule.names.length
  const on=!!min&&(rule.extra||!winner)
  const effects=Object.entries(rule.stats).map(([key,rate])=>({key,val:typeof rate==='function'?rate(level):rate*level}))
  const text=effects.map(m=>m.key+' +'+m.val).join('、')
  const pending=level>3&&Object.values(rule.stats).includes(jadeFive)
  sets.push({rule,levels,level,preview:!min,on,dim,text,pending})
  if(!on)continue
  if(!rule.extra)winner=rule.names.length
  mods.push(...effects)
  active.push(rule.title+' '+level+' 級　'+text)
 }
 return {rows,mods,active,sets,summary:active.join('\n')}
}
function equipSoul(work,index){
 const rule=jadeSets[index]
 if(!rule)return false
 const status=jadePlan(work,rule.slot).sets.find(s=>s.rule===rule)
 if(!status||status.dim||status.on)return false
 const pool=work.stones[rule.slot].filter((_,j)=>specialHole(rule.slot,j)===rule.extra)
 const keep=new Set(),missing=[]
 for(const name of rule.names){
  const found=pool.filter(t=>t.name===name).sort((a,b)=>b.level-a.level)[0]
  if(found)keep.add(found)
  else missing.push(name)
 }
 const cost=t=>t.name?t.level:0
 const free=pool.filter(t=>!keep.has(t)).sort((a,b)=>cost(a)-cost(b))
 if(free.length<missing.length)return false
 missing.forEach((name,j)=>Object.assign(free[j],{name,level:1}))
 return true
}
function jadeSetView(plan){
 return plan.sets.map(({rule,levels,level,preview,on,dim,text,pending})=>{
  const chips=rule.names.map((name,j)=>'<span class="soulStone'+(levels[j]?' fitted':'')+'">'+(levels[j]?'✓ ':'')+esc(name)+(levels[j]?' '+levels[j]+'級':'')+'</span>').join('')
  const quick=dim?'':'<button class="soulQuick" data-act="equipSoul:'+jadeSets.indexOf(rule)+'" aria-label="'+shopLabel(rule.slot)+' '+esc(rule.title)+' 一鍵啟用" '+(on?'disabled':'')+'>'+(on?'已啟用':'一鍵啟用')+'</button>'
  return '<section class="soulItem'+(on?' live':dim?' muted':'')+'"><div class="soulTitle"><b>'+esc(rule.title)+(on?'（啟用）':'（未啟用）')+'</b><span>'+(preview?'預覽 ':'')+level+' 級</span></div><div>'+esc(text)+(pending?' · 五維每級 +12 延伸計算':'')+'</div><div class="soulList" aria-label="所需玉石">'+chips+quick+'</div></section>'
 }).join('')
}
const shopLabel=i=>i===3?'胸甲':slots[i]
function shopHead(i){
 const x=d.hero.load.裝備[i],e=equipped(x)&&lookup(i,x.id)
 return '<button class="shopHead" data-act="pick:hero:'+i+'">'+(e?itemIcon(e):'')+'<span><strong>'+shopLabel(i)+'</strong><small>'+esc(e?.name||x.name||'未裝備')+'</small></span><b>›</b></button>'
}
function shopNumber(p,label){
 return field(p,'',null,'min="0" inputmode="decimal"').replace('aria-label="'+p+'"','aria-label="'+label+'"')
}
function stageSummary(i){
 const work=d.hero.workshop,levels=work.stages[i],{bonus,status}=stageInfo(work,i)
 const keys=(stageRates[i]?Object.keys(stageRates[i]):enhanceKeys[i]).join('、').replace('最小攻擊、最大攻擊','攻擊')
 const head=work.legacy[i]?'沿用舊加成':'總完美度 '+sum(levels)+'%'
 const line=bonus?Object.entries(bonus).filter(([,v])=>v).map(([k,v])=>k+' +'+fmt(v)).join('、'):''
 return '<strong>'+head+'</strong>　'+esc(status)+(line?'<br>'+line:'')+(!bonus?'<small>基礎屬性 · '+keys+'</small>':'')
}
function stageCard(i){
 const work=d.hero.workshop,levels=work.stages[i],name=shopLabel(i)
 const choices=[0,100,90,80,70,60,50,40,30,20,10]
 const fields=levels.map((v,j)=>'<label>第 '+(j+1)+' 階<select aria-label="'+name+'第'+(j+1)+'階完美度" data-stage="'+i+'" data-rank="'+j+'">'+choices.map(n=>'<option value="'+n+'" '+(v===n?'selected':'')+'>'+(n?n+'%':'未強化')+'</option>').join('')+'</select></label>').join('')
 const presets=observedStages[i],old=Object.values(work.boosts[i]).some(Boolean)
 const rates=stageRates[i]
 const diff={3:'第 4 階 90% → 100% 時，氣血上限 +504、元素攻擊 +4。',7:'第 5 階 90% → 100% 時，攻擊 +5、會心抗性 +17。',5:'第 3～5 階由 90／80／70% 改為 80／80／80% 時，元素抗性 +5、忽視元素抗性 +4。',4:'第 4 階 60% → 100% 時，元素抗性與忽視元素抗性各 +28。'}[i]
 const detail=rates?'<details id="stageRates'+i+'" class="stageRates"><summary>第 3～5 階每提升 10% 的推算加成</summary>'+(diff?'<p>實測差值　'+diff+'</p>':'')+Object.entries(rates).map(([key,r])=>'<div>'+key+'　'+r.slice(1).map(v=>'+'+Number(v.toFixed(2))).join(' ／ ')+'</div>').join('')+'</details>':''
 const observed=presets?'<div class="fv">'+fileValues.fold('實測黃字 · '+presets.length+' 組',fileValues.table(['第 3～5 階完美度',...Object.keys(presets[0].bonus)],presets.map(r=>[r.levels.slice(2,5).join(' / ')+'%',...Object.values(r.bonus)]))+'<small>前兩階各 100%，第 6 階未強化。只列出強化黃字。</small>')+'</div>':''
 const preset=presets?'<select aria-label="'+name+'實測組合" data-preset="'+i+'"><option value="">套用實測組合</option>'+presets.map((r,j)=>'<option value="'+j+'">'+r.levels.slice(0,5).join(' / ')+'%</option>').join('')+'</select>':''
 return '<div class="shopCard" data-stage-card="'+i+'">'+shopHead(i)+'<div class="stageGrid">'+fields+'</div><div class="stageTools">'+preset+'<button data-clear-stage="'+i+'">清空</button>'+(old?'<button data-old-stage="'+i+'">沿用舊加成</button>':'')+'</div><div class="stageResult" aria-live="polite" id="stageResult'+i+'">'+stageSummary(i)+'</div>'+observed+detail+'</div>'
}
function editStages(i,levels,old=false){
 const work=d.hero.workshop
 work.stages[i]=levels.slice()
 work.legacy[i]=old
 const card=document.querySelector('[data-stage-card="'+i+'"]')
 if(card){
  card.querySelectorAll('[data-rank]').forEach((el,j)=>el.value=levels[j])
  $('stageResult'+i).innerHTML=stageSummary(i)
  $('enhanceSet').innerHTML=enhanceView(work)
 }
 refresh();save()
}
function workshopView(){
 const work=d.hero.workshop
 const cards=[6,0,1,2,3,4,5,7,8,9,10,11].map(stageCard).join('')
 const grid=html=>'<div class="shopGrid">'+html+'</div>'
 const boost=fold('裝備強化　·　12 個部位',mobile10.boost()+'<div id="enhanceSet">'+enhanceView(work)+'</div><p>從第 3 階開始選擇時，空白的前兩階會自動設為 100%。也可直接套用實測組合。第 6 階計入套裝條件，單件屬性暫算至第 5 階。</p><p>截圖實測與推算值都會加入角色面板。飾品以四組數據反推，其他部位依飾品的各階比例及該部位實測差值推算，合計後取整。12 個欄位均可套用實測組合。換裝保留設定。</p>'+grid(cards),'heroEnhance')
 const forge=fold('裝備打造　·　6 個部位',activeCraftIds(d.hero.job).map(craftView).join(''),'heroCraft')
 return boost+forge+fold('鑲嵌玉石　·　32 孔',jadeView(work,grid),'heroStones')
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
function equipmentList(w){
 const items=d[w].load.裝備
 return fold('裝備欄　·　'+items.filter(equipped).length+' / 12','<div class="kit">'+items.map((x,i)=>
 '<button data-act="pick:'+w+':'+i+'"><small>'+slots[i]+'</small><span>'+(equipped(x)?itemIcon(lookup(i,x.id))+esc(lookup(i,x.id)?.name||x.name)+(lookup(i,x.id)?.forge?'<br><small>打造 · '+(x.mods[0]?.val?(x.mods[0].key==='防禦'?'內外功防禦各':esc(x.mods[0].key))+' +'+fmt(x.mods[0].val):'未填寫')+'</small>':'')+(scenario(lookup(i,x.id),x.scenario)?'<br><small>'+esc(scenario(lookup(i,x.id),x.scenario)[0])+(lookup(i,x.id)?.cycle?' · '+cycleSummary(items,x.id):'')+'</small>':''):'未裝備')+'</span><span>›</span></button>').join('')+'</div>'+baiView(items)+bondView(items),w+'裝備')
}
let pickState
const picker=$('picker')
function pickSlot(w,i,anchor){
 const items=d[w].load.裝備,x=items[i]
 const old=x.saved||(!x.id&&(x.name||x.mods.length)?{name:x.name||'舊版配置',mods:x.mods}:null)
 const options=equipmentBook.filter(e=>e.slot===part(i)&&(e.id===x.id||!e.id.startsWith('base-')||!relics.some(r=>r.slot===e.slot)))
 if(old)options.push({name:'舊版 · '+old.name,id:'old',slot:part(i),fixed:{}})
 pickState={items,i,old,options,anchor,forge:lookup(i,x.id)?.forge?forgeMod(lookup(i,x.id),x.mods[0]):null,enemy:w==='enemy',collected:countOf(x.collected,5),frost:countOf(x.frost),think:x.think===true,double:x.double===true,season:x.season!==false,scenarios:{[x.id]:x.scenario||0},rolls:structuredClone(randomPart(lookup(i,x.id))?x.mods:x.cachedRolls||[])}
 picker.innerHTML='<form><div class="row"><h3 id="pickTitle">◆　'+slots[i]+'</h3><button type="button" data-close>取消</button></div><label>穿戴裝備<select id="pickName"><option value="">未裝備</option>'+
 options.map(e=>'<option value="'+esc(e.id)+'" '+((randomPart(e)&&ringBusy(items,i))||cycleBusy(items,i,e)?'disabled':'')+'>'+esc(e.name)+(cycleBusy(items,i,e)?'（另一欄已穿戴）':'')+'</option>').join('')+
 '</select></label><div id="pickStats"></div><div class="row"><button type="button" data-clear>卸下</button><button class="primary" type="submit">確認穿戴</button></div></form>'
 $('pickName').value=equipped(x)?x.id||'old':''
 $('pickName').onchange=drawGear
 picker.querySelector('[data-close]').onclick=()=>picker.close()
 picker.querySelector('[data-clear]').onclick=()=>commitGear('')
 picker.querySelector('form').onsubmit=ev=>{ev.preventDefault();commitGear($('pickName').value)}
 picker.showModal()
 drawGear()
}
function placeGear(){
 const rect=pickState.anchor.getBoundingClientRect(),p=picker.style
 const right=rect.right+14
 p.left=Math.max(10,Math.min(innerWidth-picker.offsetWidth-10,right+picker.offsetWidth<=innerWidth-10?right:rect.left-picker.offsetWidth-14))+'px'
 p.top=Math.max(10,Math.min(innerHeight-picker.offsetHeight-10,rect.top+rect.height/2-picker.offsetHeight/2))+'px'
}
function drawGear(){
 const {i,options,items,old,rolls}=pickState,e=options.find(a=>a.id===$('pickName').value)
 const box=$('pickStats')
 let html=randomPart(e)&&ringBusy(items,i)?'<p>隨機戒指已穿戴在'+slots[i===10?11:10]+'，請先卸下。</p>':''
 if(e){
  const fixed=e.id==='old'?old.mods:fixedMods(e)
  html+=e.bonus?relicView(e,pickState.enemy?d.enemy.job:d.hero.job)+(e.forge?forgeView(e):'')+scenarioView(e,pickState.scenarios[e.id])+bondView(items.map((x,j)=>i===j?e:x))+baiView(items.map((x,j)=>i===j?e:x)):'<div class="gearMeta">固定屬性　·　唯讀</div>'+(fixed.length?fixed.map(m=>'<div class="row"><span>'+esc(m.key)+'</span><strong>'+esc(String(m.val))+'</strong></div>').join(''):'<p>固定數值待補，暫不加計。</p>')
  if(randomPart(e)||e.forge){
   html+='<p>通用攻擊依目前職業計為'+attackKey(pickState.enemy?d.enemy.job:d.hero.job)+'。通用防禦同時增加內功與外功防禦。</p>'
  }
  if(randomPart(e)){
   if(!rolls.length)rolls.push(mod(e.rolls[0]))
   html+='<div class="gearMeta">隨機詞條</div>'+rolls.map((m,j)=>'<div class="roll"><select aria-label="隨機屬性 '+(j+1)+'">'+e.rolls.map(k=>'<option '+(m.key===k?'selected':'')+'>'+esc(k)+'</option>').join('')+'</select><input aria-label="隨機數值 '+(j+1)+'" type="number" inputmode="decimal" required step="any" min="0" max="1000000000" value="'+m.val+'"><button type="button" aria-label="移除詞條 '+(j+1)+'" '+(rolls.length===1?'disabled':'')+'>−</button></div>').join('')+'<button type="button" id="addRoll">＋ 隨機詞條</button>'
  }
 }else html+='<p>選擇裝備後可查看屬性。裝備資料將陸續補上。</p>'
 box.innerHTML=html
 if(e?.forge){
  const key=box.querySelector('#forgeKey'),num=box.querySelector('#forgeValue')
  const update=()=>{
   const m=pickState.forge=forgeMod(e,{key:key.value,val:num.valueAsNumber})
   box.querySelector('#forgePreview').textContent=e.id==='moon-141'?'流派克制 +3652'+(m.val?' · '+(m.key==='防禦'?'內外功防禦各':m.key)+' +'+fmt(m.val):''):'首領克制合計 +'+fmt(e.affixes.首領克制+(m.key==='首領克制'?m.val:0))+(m.val&&m.key!=='首領克制'?' · '+m.key+' +'+fmt(m.val):'')
  }
  key.onchange=()=>{num.value='';update()}
  num.oninput=update
  update()
 }
 if(e?.tide){
  const checks=tideStats.map((_,i)=>box.querySelector('#tide'+i))
  const sync=()=>{
   pickState.scenarios[e.id]=checks.reduce((mask,c,i)=>c.checked?mask|(1<<i):mask,0)^7
   box.querySelector('#tideCount').textContent='溯潮 · '+checks.filter(c=>c.checked).length+' / 4'
  }
  checks.forEach(c=>c.onchange=sync)
  for(const [name,on] of [['tideAll',true],['tideNone',false]])box.querySelector('#'+name).onclick=()=>{checks.forEach(c=>c.checked=on);sync()}
  sync()
 }else if(e?.choices)box.querySelector("#gearScenario").onchange=ev=>pickState.scenarios[e.id]=Number(ev.target.value)
 if(e?.cycle){
  const first=box.querySelector('#gearScenario'),season=box.querySelector('#featherSeason')
  const difficulty=e.id==='wuji-141'?box.querySelector('#umbrellaMode'):null
  const inputs=e.id==='wuya-141'?['collected','frost']:e.id==='qingrui-139'?['think']:[]
  const preview=()=>{
   pickState.scenarios[e.id]=Number(first.value)
   pickState.season=season.value==='on'
   const copy=items.slice()
   if(difficulty)pickState.double=difficulty.value==='double'
   copy.previewEnemy=pickState.enemy
   copy[i]={id:e.id,name:e.name,scenario:Number(first.value),season:pickState.season,double:pickState.double}
   for(const k of inputs){
    const input=box.querySelector('#'+k)
    if(k==='think'){
     input.disabled=!pickState.season||!cycleCount(copy,'根骨')
     if(input.disabled)input.value='no'
    }
    pickState[k]=copy[i][k]=k==='think'?input.value==='yes':countOf(input.valueAsNumber)
   }
   box.querySelector('#featherPreview').textContent=copy.filter((x,j)=>equipped(x)&&lookup(j,x.id)?.cycle).map(x=>cycleSummary(copy,x.id)).join(' ／ ')

  }
  first.onchange=season.onchange=preview
  for(const k of inputs)box.querySelector('#'+k).oninput=preview
  if(difficulty)difficulty.onchange=preview
  preview()
 }
 box.querySelectorAll('.roll').forEach((row,j)=>{
  const [sel,num,remove]=row.children
  sel.onchange=()=>rolls[j].key=sel.value
  num.oninput=()=>rolls[j].val=num.valueAsNumber
  remove.onclick=()=>{rolls.splice(j,1);drawGear()}
 })
 if(randomPart(e))$('addRoll').onclick=()=>{if(rolls.length<200){rolls.push(mod(e.rolls[0]));drawGear();$('addRoll').scrollIntoView({block:'nearest'})}}
 placeGear()
}
function commitGear(id){
 const {items,i,old,rolls,anchor}=pickState,e=lookup(i,id)
 if(cycleBusy(items,i,e)||randomPart(e)&&ringBusy(items,i))return
 const x=id==='old'&&old?{...old}:e?{name:e.name,id:e.id,mods:randomPart(e)?structuredClone(rolls):[]}:item()
 if(e?.forge)x.mods=[forgeMod(e,pickState.forge)]
 if(id==='wuya-141'){x.collected=countOf(pickState.collected,5);x.frost=countOf(pickState.frost)}
 if(id==='qingrui-139')x.think=pickState.think===true
 if(id==='wuji-141')x.double=pickState.double===true
 if(e?.cycle)x.season=pickState.season!==false
 if(e?.choices)x.scenario=pickState.scenarios?.[id]||0
 if(old&&id!=='old')x.saved=old
 if(!randomPart(e)){
  const prev=items[i],cache=randomPart(lookup(i,prev.id))?prev.mods:prev.cachedRolls
  if(cache)x.cachedRolls=cache
 }
 items[i]=x
 picker.close();save();render()
 document.querySelector('[data-act="'+anchor.dataset.act+'"]')?.focus({preventScroll:true})
}
