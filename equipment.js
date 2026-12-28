// 每筆裝備以永久 id 識別。fixed 是面板固定加值，rolls 列出可變詞條。
const part=i=>slots[i].replace(/[一二]$/,'')
const gear141Icons={"yueyou": "data:image/webp;base64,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", "xunyou": "data:image/webp;base64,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", "suilang": "data:image/webp;base64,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","luochun": "data:image/webp;base64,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", "meixiang": "data:image/webp;base64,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", "liangchan": "data:image/webp;base64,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", "yingxia": "data:image/webp;base64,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", "muyun": "data:image/webp;base64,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"}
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
 const src=gear141Icons[key]
 if(!src&&!Object.hasOwn(art,key))return ''
 return '<span aria-hidden="true" class="art '+(large?'diamondArt':'')+(isDivine(e)?' divine':'')+'"><img alt="" class="gear-'+key+'" '+(src?'src="'+src+'"':'data-art="'+art[key]+'"')+'>'+(large?'<b>'+esc(level)+'</b>':'')+(e.bai?'':'<i class="rareMark">'+(isDivine(e)?'神':'珍')+'</i>')+'</span>'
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
 return '<div class="relic"><div class="artTitle">'+itemIcon(e)+'<b>'+esc(e.name)+'</b></div>'+group(e.use+' · 基礎屬性（唯讀）',e.fixed)+(e.bai?'':group((isDivine(e)?'神兵 · ':'獨珍 · ')+e.effect,e.bonus))+(e.note?'<p>'+esc(e.note)+(gearFits(e,job)?'':' · 流派不符，屬性與套裝不生效')+'</p>':'')+group('固定詞綴',e.affixes)+totals+'</div>'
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
const outer141=['碎夢','鐵衣','玄機','血河','滄瀾']
for(const [key,title,slot,use,fixed,affixes,score,jobs] of [
 ['yueyou','業焚·月遊帶','腰帶','競技',{格擋:1430,元素抗性:1390,忽視元素抗性:578},{耐力:242,氣盾:2354,氣血上限:36266,忽視元素抗性:838},39319],
 ['xunyou','引魄·尋幽手','手套','副本',{命中:572,元素抗性:2958},{耐力:242,首領克制:3102,氣血上限:36266,攻擊:1780},39913],
 ['suilang','業焚·碎浪冠','頭盔','競技',{防禦:8151,破防:2145},{根骨:242,氣盾:2354,氣血上限:36266,破防:2429},39917,['碎夢','玄機','龍吟']],
 ['luochun','引魄·落春履','鞋子','副本',{格擋:1430,元素抗性:1390,忽視元素抗性:578},{耐力:242,首領克制:3102,氣血上限:36266,忽視元素抗性:838},39319],
 ['meixiang','往生·梅香戒','戒指','副本',{命中:2717,格擋:858},{身法:242,首領克制:3102,氣血上限:36266,忽視元素抗性:838},40775,outer141],
 ['liangchan','斷妄·涼蟬鐲','飾品','競技',{會心:2814,會心抗性:1372},{力量:242,流派克制:3237,氣血上限:36266,會心:972},40255,outer141],
 ['yingxia','斷妄·映霞鏈','項鍊','競技',{最小攻擊:1801,最大攻擊:2202,會心抗性:2745},{身法:242,流派克制:3237,氣血上限:36266,元素攻擊:1038},39054,outer141],
 ['muyun','業焚·暮雲甲','衣服','競技',{氣血上限:64070,元素攻擊:2200},{根骨:242,流派抵禦:3237,氣血上限:36266,攻擊:1780},41634,['碎夢','玄機','龍吟']]
]){
 const level=({頭盔:80,衣服:81,腰帶:81,手套:81})[slot]??82
 bailian.push({id:key+'-141',name:title+'（141階 · 百鍊'+use+'）',tier:141,slot,use,fixed,affixes,bonus:{},bai:true,jobs,score,level,
 note:'評分 '+score+' · 佩戴等級 '+level+' · '+(jobs?jobs.join('、'):'全流派')})
}
const gearFits=(e,job)=>!e?.jobs||e.jobs.includes(job)
const baiTable={
 '上身競技':{141:{2:[15.8,2032],4:[15.8,2133]},137:{2:[15.4,1920],4:[15.4,2016]},139:{2:[15.6,1976],4:[15.6,2074]}},
 '上身副本':{141:{2:[16.8,1356],4:[16.8,1404]},137:{2:[16.3,1276],4:[16.3,1322]},139:{2:[16.6,1316],4:[16.6,1363]}},
 '下身副本':{141:{2:[16.8,1356]},137:{2:[16.3,1276]},139:{2:[16.6,1316]}},
 '下身競技':{141:{2:[13.3,1920]},139:{2:[13.1,1864]}}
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
function baiState(items,job=d.hero.job){
 const parts=[]
 items.forEach((x,i)=>{
  const e=lookup(i,x.id)
  if(i!==6&&e?.bai&&gearFits(e,job)&&equipped(x))parts.push({side:i<6?'上身':'下身',use:e.use,tier:e.tier})
 })
 return baiPlan(parts)
}
function baiView(items,job=d.hero.job){
 const {rows,winner}=baiState(items,job)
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
function equipmentMods(x,i,job=d.hero.job){
 if(!gearFits(lookup(i,x.id),job))return []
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
// 第六階每 10% 的黃字估值。鞋、戒指依不同前階組合反推，同類欄位共用。
function registerSixth(indices,steps,rows){
 for(const i of indices){
  const keys=Object.keys(stageRates[i])
  keys.forEach((k,j)=>stageRates[i][k]=[...stageRates[i][k],steps[j]])
  for(const [a,b,c,x,y] of rows)observedStages[i].push({
   levels:[100,100,a,b,c,20],bonus:{[keys[0]]:x,[keys[1]]:y}
  })
 }
}
registerSixth([0],[39.5,28],[[100,80,100,1110,784]])
registerSixth([1],[32.5,20],[[100,60,100,858,531]])
registerSixth([2],[17,13],[[100,70,70,415,322]])
registerSixth([3],[672,5],[[90,90,90,18312,139]])
registerSixth([4],[9.5,9.5],[[100,60,80,228,235]])
registerSixth([5],[9.25,9.5],[[90,80,80,237,244]])
registerSixth([6],[13.5,22.5],[[100,80,80,346,573]])
registerSixth([7],[5,17],[[90,70,90,126,435]])
registerSixth([8,9],[27,15.5],[[100,70,80,674,396]])
registerSixth([10,11],[8.5,22/3],[[80,90,80,207,188],[70,90,100,219,199]])
function stageInfo(work,i){
 if(work.legacy[i])return {bonus:work.boosts[i],status:''}
 const levels=work.stages[i], [one,two,a,b,c,six]=levels
 if(!levels.some(Boolean))return {status:'未強化'}
 if(one!==100||two!==100)return {status:'單件加成須第 1、2 階皆為 100%，未計入單件屬性'}
 if((!a&&(b||c||six))||(!b&&(c||six))||(!c&&six))return {status:'請先選擇前一階，未計入'}
 const sample=observedStages[i].find(r=>r.levels.every((v,j)=>v===levels[j]))
 if(sample)return {bonus:sample.bonus,status:'截圖實測'}
 const bonus=Object.fromEntries(Object.entries(stageRates[i]).map(([k,[base,x,y,z,w]])=>
  [k,Math.round(base+(x*a+y*b+z*c+w*(six||0))/10+1e-7)]))
 return {bonus,status:six?'含第 6 階推算':'依各階完美度推算'}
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
const shopLabel=i=>i===3?'胸甲':slots[i]
function shopHead(i){
 const x=d.hero.load.裝備[i],e=equipped(x)&&lookup(i,x.id)
 return '<button class="shopHead" data-act="pick:hero:'+i+'">'+(e?itemIcon(e):'')+'<span><strong>'+shopLabel(i)+'</strong><small>'+esc(e?.name||x.name||'未裝備')+'</small></span><b>›</b></button>'
}
function equipmentList(w){
 const items=d[w].load.裝備
 return fold('裝備欄　·　'+items.filter(equipped).length+' / 12','<div class="kit">'+items.map((x,i)=>
 '<button data-act="pick:'+w+':'+i+'"><small>'+slots[i]+'</small><span>'+(equipped(x)?itemIcon(lookup(i,x.id))+esc(lookup(i,x.id)?.name||x.name)+(gearFits(lookup(i,x.id),d[w].job)?'':'（流派不符）')+(lookup(i,x.id)?.forge?'<br><small>打造 · '+(x.mods[0]?.val?(x.mods[0].key==='防禦'?'內外功防禦各':esc(x.mods[0].key))+' +'+fmt(x.mods[0].val):'未填寫')+'</small>':'')+(scenario(lookup(i,x.id),x.scenario)?'<br><small>'+esc(scenario(lookup(i,x.id),x.scenario)[0])+(lookup(i,x.id)?.cycle?' · '+cycleSummary(items,x.id):'')+'</small>':''):'未裝備')+'</span><span>›</span></button>').join('')+'</div>'+baiView(items,d[w].job)+bondView(items),w+'裝備')
}
let pickState
const picker=$('picker')
function pickSlot(w,i,anchor){
 const items=d[w].load.裝備,x=items[i]
 const old=x.saved||(!x.id&&(x.name||x.mods.length)?{name:x.name||'舊版配置',mods:x.mods}:null)
 const options=equipmentBook.filter(e=>e.slot===part(i)&&(gearFits(e,d[w].job)||e.id===x.id)&&(e.id===x.id||!e.id.startsWith('base-')||!relics.some(r=>r.slot===e.slot)))
 if(old)options.push({name:'舊版 · '+old.name,id:'old',slot:part(i),fixed:{}})
 pickState={items,i,old,options,anchor,forge:lookup(i,x.id)?.forge?forgeMod(lookup(i,x.id),x.mods[0]):null,enemy:w==='enemy',collected:countOf(x.collected,5),frost:countOf(x.frost),think:x.think===true,double:x.double===true,season:x.season!==false,scenarios:{[x.id]:x.scenario||0},rolls:structuredClone(randomPart(lookup(i,x.id))?x.mods:x.cachedRolls||[])}
 picker.innerHTML='<form><div class="row"><h3 id="pickTitle">◆　'+slots[i]+'</h3><button type="button" data-close>取消</button></div><label>穿戴裝備<select id="pickName"><option value="">未裝備</option>'+
 options.map(e=>'<option value="'+esc(e.id)+'" '+(!gearFits(e,d[w].job)||(randomPart(e)&&ringBusy(items,i))||cycleBusy(items,i,e)?'disabled':'')+'>'+esc(e.name)+(cycleBusy(items,i,e)?'（另一欄已穿戴）':'')+'</option>').join('')+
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
  html+=e.bonus?relicView(e,pickState.enemy?d.enemy.job:d.hero.job)+(e.forge?forgeView(e):'')+scenarioView(e,pickState.scenarios[e.id])+bondView(items.map((x,j)=>i===j?e:x))+baiView(items.map((x,j)=>i===j?e:x),pickState.enemy?d.enemy.job:d.hero.job):'<div class="gearMeta">固定屬性　·　唯讀</div>'+(fixed.length?fixed.map(m=>'<div class="row"><span>'+esc(m.key)+'</span><strong>'+esc(String(m.val))+'</strong></div>').join(''):'<p>固定數值待補，暫不加計。</p>')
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
 if(!gearFits(e,pickState.enemy?d.enemy.job:d.hero.job)||cycleBusy(items,i,e)||randomPart(e)&&ringBusy(items,i))return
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
