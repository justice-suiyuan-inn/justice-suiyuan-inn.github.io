const statPairs=['怪物克制','首領克制','建築克制','流派克制','流派抵禦','怪物抵禦','首領抵禦','技能增強','技能減免']
function statPanel(title,keys){
 const row=(key,name=key.replace('武蘊','武韻').replace('副本進攻能力','進攻能力').replace('氣血回復','氣血回復加成').replace(/%$/,''),tag='div')=>'<'+tag+' class="line"><span>'+name+'<em data-net="'+key+'"></em></span><output data-stat="'+key+'"></output></'+tag+'>'
 const group=(key,name,children)=>'<details class="statGroup" id="stat-'+key+'">'+row(key,name,'summary')+children+'</details>'
 return '<section class="stat"><h3>'+title+'</h3>'+keys.map(k=>{
  if(k==='攻擊區間')return group(k,'攻擊',row('外功攻擊區間','外功攻擊')+row('內功攻擊區間','內功攻擊')+row('攻擊速度')+row('攻擊範圍'))
  if(k==='怪物克制')return group(k,k,row('首領克制')+row('建築克制'))
  if(k==='防禦')return group(k,k,row('外功防禦')+row('內功防禦'))
  if(['氣盾','元素抗性'].includes(k))return group(k,k,row('外功'+k)+row('內功'+k))
  if(k==='格擋')return group(k,k,row('外功格擋')+row('內功格擋'))
  if(k==='會心抗性')return group(k,k,row('抗外會心','抗外功會心')+row('抗內會心','抗內功會心'))
  return row(k)
 }).join('')+'</section>'
}
function panelValue(a,k){
 if(k==='怪物克制'||k==='怪物克制%'){
  const unit=k.endsWith('%')?'%':''
  return ((a['首領克制'+unit]||0)+(a['建築克制'+unit]||0))/2
 }
 return a[k]||0
}
function displayStat(a,k){
 const val=x=>Number(panelValue(a,x)),pct=x=>val(x).toFixed(x==='傷害減免%'?2:1)+'%'
 if(statPairs.includes(k))return (k==='怪物克制'?String(+val(k).toFixed(2)):fmt(val(k)))+' / '+pct(k+'%')
 if(k.endsWith('攻擊區間')){
  const kind=k.slice(0,2)
  if(k==='攻擊區間'||kind+'攻擊'===attackKey(d.hero.job))return fmt(a.最小攻擊)+'–'+fmt(a.最大攻擊)
  return Number.isFinite(a[kind+'最小攻擊'])&&Number.isFinite(a[kind+'最大攻擊'])?fmt(a[kind+'最小攻擊'])+'–'+fmt(a[kind+'最大攻擊']):'—'
 }
 if(k==='攻擊速度'||k==='攻擊範圍')return val(k).toFixed(3)
 if(k.endsWith('%'))return pct(k)
 if(k==='移動速度')return val(k).toFixed(1)
 return Number.isInteger(val(k))?fmt(val(k)):val(k).toFixed(1)
}
const slotLayout=[
 [3,1,'M9 23Q10 10 22 9L24 4 27 9Q39 11 39 23L44 27 35 29 34 39 27 43 27 26 21 26 21 43 14 39 13 29 4 27Z M13 22H35L24 18Z'],
 [4,2,'M8 13L16 5 24 10 11 23 5 18Z M14 25L26 13 43 30 30 43Z M20 25L30 35 35 30 25 20Z'],
 [2,2,'M11 16L21 6 32 10 37 17 34 36 31 36 29 22 27 41 23 41 21 23 19 39 16 39 15 22 12 34 9 33Z M15 16L24 20 31 15 22 10Z'],
 [3,3,'M16 5L24 12 32 5 41 10 46 27 38 30 34 19 38 41 27 43 24 25 21 43 10 41 14 19 10 30 2 27 7 10Z M14 22H34V25H14Z M23 15L28 20 32 9Z'],
 [1,3,'M3 13L20 17 28 17 45 13 42 24 29 24 39 36 34 39 25 25 20 43 15 41 19 24 6 24Z M19 17L24 23 29 17Z'],
 [2,4,'M9 6H24L21 24 16 29 2 29 2 24 10 19Z M27 12H43L39 35 42 39 35 42 17 42 15 37 28 30Z'],
 [4,5,'M14 30L35 6 46 2 42 13 18 34Z M18 30L41 7 21 30Z M7 26L22 41 19 43 14 37 6 45 3 42 11 34 5 29Z'],
 [3,9,'M8 8Q23 3 40 9L34 21 25 29 29 36 24 44 19 36 23 29 13 21Z M11 10L15 19 24 26 32 19 37 11Q24 7 11 10Z'],
 [2,6,'M10 11L20 6 28 15 19 23Z M23 6Q48 14 38 34L25 44 13 41 8 33 16 36Q29 38 32 23Z M8 15L15 24 9 30 4 24Z'],
 [3,7,'M10 11L20 6 28 15 19 23Z M23 6Q48 14 38 34L25 44 13 41 8 33 16 36Q29 38 32 23Z M8 15L15 24 9 30 4 24Z'],
 ...[[1,7],[2,8]].map(([x,y])=>[x,y,'M5 25A19 12 0 1 0 43 25A19 12 0 1 0 5 25 M10 24A14 8 0 1 1 38 24A14 8 0 1 1 10 24 M29 13L35 5 43 11 38 17Z'])
]
function diamonds(){
 return '<div class="gear" data-school="'+esc(d.hero.job)+'">'+slotLayout.map(([x,y,shape],i)=>{
  const item=d.hero.load.裝備[i],label=slots[i]+' · '+(equipped(item)?(relics.includes(lookup(i,item.id))?'獨珍 · ':'')+(lookup(i,item.id)?.name||item.name)+(lookup(i,item.id)?.cycle?' · '+scenario(lookup(i,item.id),item.scenario)[0]:''):'未裝備')
  const icon=equipped(item)?itemIcon(lookup(i,item.id),true):''
  return '<button data-act="slot:'+i+'" style="--x:'+x*100/6+'%;--y:'+y*10+'%" title="'+esc(label)+'" aria-label="'+esc(label)+'" class="'+(i===6?'weapon ':'')+(equipped(item)?'on':'')+'">'+(icon||'<svg aria-hidden="true" viewBox="0 0 48 48"><path fill-rule="evenodd" fill="currentColor" d="'+shape+'"/></svg>')+'</button>'
 }).join('')+'</div>'
}
// 此處只讀取角色結算。各來源的限時加成和情境選項不回寫 total() 或木樁。
const combat=(()=>{
 const {statGroups,flat,scale,allowed,read}=buffConfig
 const stat=k=>k==='攻擊'?attackKey(d.hero.job):k[0]==='×'?stat(k.slice(1))+'增幅':k.replace(/%$/,'')
 const plus=v=>v>0?'+':v<0?'−':''
 const fmtN=v=>Number(v.toFixed(1)).toString()
 const describe=m=>Object.entries(m).map(([k,v])=>stat(k)+' '+plus(v)+Math.abs(v)+(k[0]==='×'||k.endsWith('%')?'%':'')).join('、')
 function collect(a){
  const cfg=read(d.combat),groups=[],sources=new Map(),h=d.hero
  function source(t,n,detail='',spirit=false){
   const key=t+'|'+n
   if(!n||sources.has(key))return
   const entry={key,t,n,detail}
   sources.set(key,entry)
   function effect(label,trigger,sec,mods,opts={}){
    const ways=Array.isArray(mods)?mods:[['',mods]]
    const id=key+'|'+label
    let chosen=cfg.picks[id]??(opts.ref||opts.off59?-1:0)
    const linked=t==='內功'&&ways.some(w=>w[0].startsWith('靈韻'))
    const allowed=ways.map((_,i)=>i).filter(i=>!linked||!ways[i][0].startsWith(spirit?'一般':'靈韻'))
    let idx=Math.max(0,chosen)
    if(!allowed.includes(idx)){
     const suffix=ways[idx]?.[0].split(' · ')[1]
     idx=allowed.find(i=>suffix&&ways[i][0].split(' · ')[1]===suffix)??allowed[0]
    }
    const pick=chosen<0?-1:idx
    if(linked)trigger=(spirit?'靈韻效果':'一般效果')+' · '+trigger
    groups.push({...entry,...opts,id,label,trigger,sec:opts.durations?.[idx]??sec,ways,pick,allowed,idx,mods:ways[idx][1]})
   }
   const S=n.replace(/[．・]/g,'·')
   const cast={mutex:'施放中'}
   const count=(max,f)=>Array.from({length:max},(_,i)=>[max-i+' 層',f(max-i)])
   if(t==='技能'){
    if(d.buff.增傷&&[S,S+'·悟'].includes(d.buff.名稱.replace(/（.*?）/g,'').trim()))effect('木樁自訂增益','沿用自訂增傷，不套用平均覆蓋率',0,{'增傷%':d.buff.增傷})
    else if(S==='清泉'||S==='清泉·悟')effect('清泉·悟','副本設定的 53 級參考值',0,{'增傷%':1.2},{ref:true})
    switch(S){
     case '劍霄飛流':
      effect('空中劍陣','空中霸體期間，千機的10%招式傷害另計',0,[['基礎',{'首領克制%':2,'傷害減免%':25}],['凌雲',{'首領克制%':3,'傷害減免%':25,'×移動速度':16.7}],['凌雲 · 千機',{'首領克制%':7,'傷害減免%':25,'×移動速度':16.7}]],cast);break
     case '花繁凌波':
      effect('花海','含繁茂，固定值按59級截圖，不再疊加盛放',20,[2,4].map(v=>[v===2?'一般':'千機紀年',{'×攻擊':v,'×元素攻擊':v,破防:1483,元素攻擊:593,'首領克制%':7,'流派抵禦%':15,流派抵禦:1500}]),{mutex:'小隊鼓舞'});break
     case '長歌獻君':
      effect('獻曲','含弦語。隊友數不含施放者，未計摧破與歸雲。',13,[true,false].flatMap(self=>Array.from({length:self?6:5},(_,i)=>{
       const n=self?i:i+1
       return [(self?'自身':'隊友')+' · '+n+'名隊友',{'×攻擊速度':self?20+5*n:10+4*n,'×移動速度':self?45:30,'×元素攻擊':5+n,'×攻擊':5+n}]
      })),{mutex:'小隊鼓舞'});break
     case '大鬧天宮':
      effect('如意金箍','僅攻擊期間生效，金箍持續15秒',0,{'傷害減免%':25},cast)
      effect('金剛不壞','普攻命中後額外減傷',0,{'傷害減免%':5},{off59:true});break
     case '萬想鷹揚':effect('俯衝','從機關鷹背跳下後',5,{'傷害減免%':20},{off59:true});break
     case '九天雷引':effect('引雷陣・以恆','引雷陣期間',5,{'×移動速度':40,'輕功回復速度%':20});break
     case '蝶舞清夢':
      effect('結界','陣法期間，離火額外提供100會心及2%會心傷害',12,[['含離火',{會心:800,'會心傷害%':17}],['基礎',{會心:700,'會心傷害%':15}]],{mutex:'小隊鼓舞'})
      effect('邀舞','僅在施放蝶步時',0,{'傷害減免%':50},{mutex:'施放中',off59:true})
      effect('疏影','結界結束時有未觸碰的離火蝶，從效果觸發時計時',10,{'傷害減免%':35},{off59:true})
      break
     case '流風輕雲':effect('舞蹈','僅舞蹈期間，含拆招按額外10個百分點估算',5,[['含拆招',{'傷害減免%':50}],['基礎',{'傷害減免%':40}]],cast);break
     case '狂發一怒':
      effect('怒火焚身・焚心','鬆鍵後，依長按時間選擇增益',4,[8,16,24,32,50].map((v,i)=>[['傷門','第2檔','第3檔','第4檔','危門'][i]+' · '+[4,5,6,8,12][i]+'秒',{'×攻擊':v,'×攻擊速度':v,'×元素攻擊':[5,7,9,12,15][i]}]),{durations:[4,5,6,8,12]});break
     case '冰火絕滅':effect('熾焰寒冰','絕塵・施放後',10,{'技能增強%':0.5});break
     case '無盡·滅':case '無盡·寂滅':effect('護身','施放後',S==='無盡·滅'?3:2,{'傷害減免%':30});break
     case '無盡·閃':
      effect('逐夢','位移後',5,{'×移動速度':35})
      effect('疾風減傷','出招後提前解除',5,{'傷害減免%':20})
      if(a.競技天賦?.[1])effect('疾風·戰','下次施放技能',8,{'流派技能傷害%':4},{mutex:'疾風或掠影'})
      break
     case '逐影同塵':effect('解控','施放後',0,{'傷害減免%':30});break
     case '汐海遙歌':effect('護身','技能生效期間',0,{'傷害減免%':15});break
     case '月輪':case '月輪·漫天':effect('月佑','施放漫天時',0,{格擋:305},cast);break
     case '百裂千擊':case '百裂千擊·連擊':
      effect('極意','極意期間施放',S.includes('連擊')?1.26:2.15,{格擋:350,...(a.副本天賦?.[3]?{'首領克制%':15,'首領抵禦%':20}:{})},cast);break
     case '碧血丹青':effect('亂舞','亂舞期間',0,{格擋:1220},cast);break
     case '夢隱':
      effect('隱身','53 級舊紀錄，現版時間與移速待核',4,{'傷害減免%':40,'×移動速度':70},{ref:true});break
     case '影攝魂·遁':
      effect('影遁','對玩家，出招時解除',15,{'格擋比例%':50,'輕功回復速度%':100},cast)
      effect('餘勢','對玩家，最長影遁加解除後 2 秒',17,{'流派抵禦%':45,'遠程抗性%':40});break
     case '入夢之光':case '入夢·掠影步':
      if(a.競技天賦?.[0]||S==='入夢·掠影步'){
       effect('掠影','每驅散 1 個效果增加 1%',8,count(4,l=>({'增傷%':l})),{mutex:'疾風或掠影'})
       effect('掠影步','施放後',5,{'輕功回復速度%':30})
      }break
     case '碎影':case '碎影·斬':if(a.競技天賦?.[2])effect('霜魄','翻滾期間',0,[['一般',{'傷害減免%':15}],['擋下強控',{'傷害減免%':30}]],cast);break
     case '影攝魂':if(a.通用進階?.[3])effect('反照','架刀彈反怪物，減傷量上限為氣血 40%',0,{'傷害減免%':30},cast);break
    }
   }else if(t==='內功'){
    switch(n){
     case '逢虛':if(spirit)effect('入戰','靈韻 · 公平論武中增益降低',0,{攻擊:1250,元素攻擊:800},{start:true});else effect('入戰',healing()?'素心候選公式，非圖鑑數值':'滿級，公平論武增益降低',0,healing()?{攻擊:1000,治療強度:2995.2}:{攻擊:1000,元素攻擊:640},{start:true,ref:healing()});break
     case '汲川':if(spirit)effect('會傷','靈韻 · 攻擊怪物時會心，冷卻 10 秒',6,{'會心傷害%':15});else effect('會傷','一般版候選值，入戰時觸發',0,{'會心傷害%':7.2},{start:true});break
     case '珠明':if(spirit)effect('治療光環','靈韻 · 施放技能機率觸發，每 2 秒治療周圍隊友，與浴春霖共用 20 秒冷卻',10,{'增傷%':2,'治療效果%':2});break
     case '捍海門':if(spirit)effect('援護','靈韻 · 施放技能，冷卻 10 秒，僅無友方時套用至自身',10,[['有友方 · 增益友方',{}],['無友方 · 增益自身',{首領克制:1100,元素攻擊:450}]]);break
     case '破戟':{
      const [r,p,q]=spirit?[4.5,1800,1125]:[3.5,1400,875]
      effect('攻勢',(spirit?'靈韻':'一般')+' · 攻擊或治療時擇一，按常駐值的 '+r+'%',0,[['攻擊上限 '+p,{攻擊:+Math.min((a.最小攻擊+a.最大攻擊)*r/200,p).toFixed(6)}],['元素上限 '+q,{元素攻擊:+Math.min(a.元素攻擊*r/100,q).toFixed(6)}]]);break}
     case '破霄摧星':effect('破霄','施放技能後機率觸發，冷卻 15 秒',10,[['一般 · 最多 4 次',{會心:1800}],['靈韻 · 最多 6 次',{會心:1800}]],{durations:[10,15]});break
     case '昆吾斷玉':effect('會傷',spirit?'施放技能時機率觸發，直接滿層，冷卻 20 秒':'施放技能時機率觸發，每次會心再疊 1 層，冷卻 20 秒',12,[...Array.from({length:5},(_,i)=>['一般 · '+(4-i)+' 層',{'會心傷害%':24-i}]),['靈韻 · 直接滿層',{'會心傷害%':24}]],{durations:[12,12,12,12,12,16]});break
     case '灼鋒淨域':if(!healing())effect('命中增益','攻擊命中後依套路擇一，公平論武數值另計',8,[['一般 · 攻擊',{攻擊:1200}],['一般 · 元素',{元素攻擊:750}],['靈韻 · 攻擊',{攻擊:1800}],['靈韻 · 元素',{元素攻擊:1125}]]);break
     case '貫山月':effect('全流派克制','攻擊時，冷卻 20 秒',6,[['一般 6 秒',{'流派克制%':10}],['參與擊敗一次 9 秒',{'流派克制%':10}]],{durations:[6,9]});break
     case '掠時紋':if(!healing())effect('怪物克制','施放技能機率觸發，冷卻 8 秒，持續時間未列',0,{首領克制:1600,建築克制:1600});break
     case '梵鈴訣':effect('周圍敵方','只計附近敵方的額外點數，公平論武另計',0,count(3,l=>({技能增強:400*l})));break
     case '盈濟':effect('冷卻加成','只計冷卻中的流派技能，每層額外 1.4%',0,count(3,l=>({'增傷%':+(1.4*l).toFixed(1),'治療效果%':+(1.4*l).toFixed(1)})));break
     case '銳鋒':if(!healing())effect('首領克制','每 5 秒疊 1 層，從選定層數開始計時，滿層維持 15 秒',15,count(4,l=>({'首領克制%':+(2.7*l).toFixed(1)})),{durations:[15,0,0,0]});break
     case '嘯淩雲':effect('怪物克制','冷卻 12 秒，命中至少 3 個目標時為 6 秒，持續時間未列',0,{'首領克制%':5.5,'建築克制%':5.5});break
     case '日月兩儀':effect('氣血條件','依當前氣血擇一，正好 50% 時效果未列',0,[['一般 · 高於 50%',{'增傷%':5,'治療效果%':5}],['靈韻 · 高於 50%',{'增傷%':7.5,'治療效果%':7.5}],['一般 · 低於 50%',{'傷害減免%':5}],['靈韻 · 低於 50%',{'傷害減免%':7.5}],['50% · 暫不計入',{}]]);break
     case '暗棘':effect('背擊','初始峰值，3 秒內衰減，曲線待核',3,{'×攻擊':12},{ref:true,peak:true});break
     case '束魂':effect('擊敗','擊敗玩家，不疊加',5,{'增傷%':4},{ref:true});break
     case '殘陽引':effect('殘血','依氣血擇一',0,[['低於 60%',{'×攻擊':3}],['低於 20%',{'×攻擊':10}]],{ref:true});break
     case '俯仰太虛':effect('受控減傷','受控時所有解控技能皆在冷卻，冷卻 12 秒',3,[['一般 · 解控冷卻縮短 3 秒',{'傷害減免%':15}],['靈韻 · 解控冷卻縮短 4 秒',{'傷害減免%':15}]],{durations:[3,4]});break
     case '不動明王':effect('抵擋強控',spirit?'抵擋強控並獲得 2 秒霸體與減傷，冷卻 35 秒':'僅抵擋強控，冷卻 35 秒',0,[['一般 · 僅抵擋強控',{}],['靈韻 · 霸體及減傷',{'傷害減免%':30}]],{durations:[0,2]});break
     case '止水訣':effect('殘血','氣血低於 70% 時，每降低 20% 疊 1 層，常駐 2% 已另計',0,count(3,l=>({'傷害減免%':l*4})));break
     case '楚狂歌':effect('群戰','每名附近敵方玩家 1 層，常駐 1% 已另計',0,count(4,l=>({[healing()?'治療效果%':'增傷%']:l})));break
    }
   }else if(t==='特質'){
    switch(n){
     case '龍泉鳴':effect('破抗','觸發後',15,{'忽視防禦%':8,'忽視全元素抗性%':8});break
     case '龍泉聽濤':effect('換劍','切換長劍或重劍，技能增強量待核',0,{'忽視減傷%':5});break
     case '丹焰凝冰':case '冰焰鳴決':
      if(h.job==='神相'||n==='冰焰鳴決'){
       effect('琴意','本門兩種狀態擇一',25,[['熾熱',{'×攻擊':8,'×元素攻擊':8}],['極寒',{'內外功減傷%':12}]],{mutex:'琴意'})
      }else{
       effect('潛學','攻擊分支觸發',8,{'×攻擊':6,'×元素攻擊':6},{mutex:'丹焰分支'})
       effect('條件減傷','檔案 915677 的防禦分支，條件待核',0,{'傷害減免%':10},{mutex:'丹焰分支',ref:true})
      }
      break
     case '穿雲滅':effect('命中優勢','命中高於敵方格擋，分組待核',0,[['輸出 2 或 3',{'×會心':3,'技能增強%':2}],['輸出 1',{'×會心':6,'技能增強%':4}]],{ref:true});break
     case '麟佑':effect('護盾','護盾存在時，檔案 923815 配對待核',0,[['一般',{'增傷%':5}],['狀態 641112',{'傷害減免%':8}]],{ref:true});break
     case '金鼓博徒':effect('擊敗','擊敗玩家，分數與階數擇一',0,[2.55,3.75,2.805,4.125].map((v,i)=>[(i>1?'任一 > 28':'皆 ≤ 28')+(i%2?' · 進階':' · 0 階'),{'流派克制%':v,'流派抵禦%':v}]),{ref:true});break
     case '混元一氣':effect('反擊','攬雀尾反擊成功，分支待核',0,[6,7].flatMap(p=>[0,30].map(v=>[(p===7?'門派 4':'其他門派')+(v?' · 進階':' · 0 階'),{'×攻擊':p,攻擊:v}])),{ref:true});break
    }
   }else if(t==='周天'){
    const z=d.zhou[n[0]],high=z===3
    if(n[0]==='金'){
     effect('會傷','攻擊觸發，冷卻 20 秒',8,{'會心傷害%':high?27:20})
    }else if(n[0]==='火'&&high)effect('疊層','每 5 秒增加 1 層',0,count(5,l=>({'增傷%':l,'治療效果%':l})))
    else if(n[0]==='水'){
     effect('受控',high?'被控制時':'被強控時',0,{'傷害減免%':high?15:12})
     if(high)effect('五維','施放技能觸發，冷卻 15 秒',9,Object.fromEntries(Object.keys(observed).flatMap(k=>[[k,20],['×'+k,10]])))
    }else if(n[0]==='土'){
     effect('土盾','每 12 秒獲得，未扣除吸收量',0,{護盾:+(a.氣血上限*(high?.06:.04)).toFixed(4)})
     if(high)effect('反守','受擊觸發，冷卻 20 秒',12,{'×防禦':15,'×破防':10,'×破盾':10})
    }
   }
  }
  for(const raw of h.skills.filter(equipped))source('技能',commonName(liveBranch(raw).name.trim()))
  for(const t of ['內功','特質'])for(const raw of h.load[t].filter(equipped)){
   const info=training.named(t,raw.name)
   source(t,info?.n||raw.name.trim(),innerCurrent(info,raw.gem)?.a,spiritOn(raw.gem))
  }
  for(const s of specialsFor(h.job))source('技能',s.name,s.desc)
  for(const k of elements)if(d.zhou[k]>=2)source('周天',k+'周天 · '+d.zhou[k]+' 階',zhouText(k,d.zhou[k]).slice(1).join(''))
  if(a.極影協襲){
   const entry=[...sources.values()].find(x=>x.t==='技能'&&isRuin(x.n))||sources.get('技能|影攝魂')
   if(entry)groups.push({...entry,id:entry.key+'|極影',label:'極影協襲',trigger:'殘影同步期間，僅計一次',sec:0,mods:{'增傷%':5,'傷害減免%':20},ways:[['',{'增傷%':5,'傷害減免%':20}]],pick:cfg.picks[entry.key+'|極影']===-1?-1:0})
  }
  cfg.custom.forEach((x,i)=>{
   const entry=sources.get(x.src)
   if(!entry)return
   const mods={[x.k]:x.val}
   groups.push({...entry,id:'manual'+i,manual:i,label:'自訂',trigger:x.start?'入戰即生效':'條件觸發',sec:x.sec,mods,ways:[['',mods]],pick:x.off?-1:0,start:x.start})
  })
  // 先確定互斥選項，再判斷秒數。某一招到期時，不會自動施放另一招。
  const selected=new Map()
  for(const e of groups)if(e.mutex&&e.pick>=0&&(!selected.has(e.mutex)||cfg.picks[e.id]>=0))selected.set(e.mutex,e)
  for(const e of groups){
   const blocked=e.mutex&&selected.has(e.mutex)&&selected.get(e.mutex)!==e
   if(blocked)e.pick=-1
   e.reason=blocked?'互斥':e.pick<0?'未勾選':cfg.opening&&!e.start?'尚未觸發':e.sec&&cfg.elapsed>=e.sec?'已結束':e.peak&&cfg.elapsed>0?'衰減待核':''
  }
  return {cfg,groups,sources:[...sources.values()]}
 }
 function calculate(a,groups){
  const b={...a},fixed={},pct={}
  function inc(k,v,rate=false){
   if(k==='攻擊'){inc('最小攻擊',v,rate);inc('最大攻擊',v,rate);return}
   const pair=pairs.find(r=>r[0]===k)
   if(pair){for(const key of pair.slice(1))inc(key,v,rate);return}
   const bucket=rate?pct:fixed
   bucket[k]=(bucket[k]||0)+v
  }
  for(const e of groups)if(!e.reason)for(const [k,v] of Object.entries(e.mods))inc(k.replace(/^×/,''),v,k.startsWith('×'))
  const delta=k=>(fixed[k]||0)+(a[k]||0)*(pct[k]||0)/100
  for(const k of Object.keys(observed))if(k!==unused(d.hero.job)&&delta(k))for(const [key,v] of gains(k,delta(k)))inc(key,v)
  for(const k of new Set([...Object.keys(fixed),...Object.keys(pct)]))b[k]=(a[k]||0)+delta(k)
  for(const [key,x,y]of pairs)b[key]=(b[x]+b[y])/2
  return b
 }
 function snapshot(a=total()){
  const data=collect(a)
  const b=calculate(a,data.groups)
  const active=data.groups.filter(x=>!x.reason)
  const value=(o,k)=>k==='攻擊'?(o.最小攻擊+o.最大攻擊)/2:o[k]||0
  const rows=['攻擊',...statGroups.flatMap(r=>r[1])].map(k=>{
   const start=value(a,k),end=value(b,k)
   return {k,start,end,delta:end-start,changed:Math.abs(end-start)>1e-8}
  })
  return {...data,a,b,active,rows}
 }
 const nice=(v,k)=>fmtN(v)+(k.endsWith('%')?'%':'')
 const stripRow=({k,start,end,delta,changed})=>'<div class="cbRow'+(changed?' cbUp':'')+'" data-combat-key="'+k+'"><span>'+stat(k)+'</span><span>'+nice(start,k)+'</span><strong>'+nice(end,k)+'</strong><span class="'+(delta<0?'cbNeg':'')+'">'+(changed?plus(delta)+(Math.abs(delta)<.05?'＜0.1':nice(Math.abs(delta),k)):'—')+'</span></div>'
 const head='<div class="cbRow cbHead"><span>屬性</span><span>常駐</span><span>入戰</span><span>增減</span></div>'
 const modebar=cfg=>'<div class="cbModes"><button data-cb="full" aria-pressed="'+!cfg.opening+'">全觸發</button><button data-cb="start" aria-pressed="'+cfg.opening+'">剛入戰</button></div>'
 const time=x=>x.sec?x.sec+' 秒':x.start?'入戰期間':'依狀態'
 const chips=active=>active.length?'<div class="cbChips">'+unique(active.map(e=>e.n)).map(n=>'<span>'+esc(n)+'</span>').join('')+'</div>':'<p class="cbNone">目前沒有生效中的限時加成，入戰值與常駐值相同。</p>'
 function paint(a){
  const box=$('battlePanel')
  if(!box)return
  const {cfg,active,groups,rows,b}=snapshot(a)
  paintAttributes(b,a)
  const changed=rows.filter(r=>r.changed)

  const wasOpen=box.querySelector('.cbCompare')?.open
  const top=box.querySelector('.cbList')?.scrollTop||0
  const summary=(cfg.elapsed?'觸發後 '+cfg.elapsed+' 秒':'當下數值')+'　·　'+active.length+' 項生效'
  box.innerHTML='<div class="cbTop">'+modebar(cfg)+'<button data-cb="edit" class="primary">增益設定 · '+groups.length+'</button></div>'+
   '<div class="cbSummary" aria-live="polite">'+summary+'</div>'+chips(active)+

   (changed.length?'<details class="cbCompare" id="cbCompare"'+(wasOpen?' open':'')+'><summary>常駐與入戰對照 · '+changed.length+' 項變動</summary>'+head+'<div class="cbList" tabindex="0" aria-label="入戰屬性對照">'+changed.map(stripRow).join('')+'</div></details>':'')
  if(changed.length)box.querySelector('.cbList').scrollTop=top
 }
 const modal=$('combatDialog')
 modal.onclose=()=>{if(!modal.open)modal.replaceChildren()}
 const help='全觸發假設已滿足勾選的條件，互斥效果只選一項。剛入戰只算入戰即生效的增益。參考值預設關閉。'
 function editor(keep=false){
  const {cfg,sources,groups,active,rows}=snapshot()
  const scroll=keep?modal.scrollTop:0,prev=keep?modal.querySelector('#cbSource')?.value:''
  const details=keep?[...modal.querySelectorAll('details[open]')].map(x=>x.id):[]
  const miss=sources.filter(s=>!groups.some(x=>x.key===s.key))
  const card=(e,i)=>{
   const on=!e.reason,opt=e.ways[e.idx??Math.max(e.pick,0)]
   const icon=sojPics.get(e.t,e.n,d.hero.job)
   return '<div class="cbCard'+(on?' cbOn':'')+'"><label class="cbCheck"><input type="checkbox" data-effect="'+i+'" aria-label="'+esc(e.n+' '+e.label)+'" '+(e.pick>=0?'checked':'')+'>'+icon+'<span>'+esc(e.n)+' · '+esc(e.label)+'</span></label>'+
   '<div class="cbMeta">'+esc([e.trigger,time(e),e.ref?'參考值':'',e.mutex?'互斥 · '+e.mutex:''].filter(Boolean).join('　／　'))+'</div>'+
   '<div class="cbValue">'+esc(describe(e.mods))+'</div><div class="cbBottom">'+((e.allowed||e.ways).length>1?'<select aria-label="'+esc(e.n+' 分支')+'" data-branch="'+i+'">'+e.ways.map((w,j)=>e.allowed&&!e.allowed.includes(j)?'':'<option value="'+j+'" '+(w===opt?'selected':'')+'>'+esc(w[0])+'</option>').join('')+'</select>':esc(opt[0]))+
   '<small>'+(on?'生效中':e.reason)+'</small>'+(e.manual!=null?'<button data-cb="remove" data-index="'+e.manual+'">移除</button>':'')+'</div></div>'
  }
  modal.innerHTML='<div class="cbTop cbSticky"><h2 id="cbTitle">入戰增益</h2><button data-cb="close">完成</button></div>'+
   '<p>'+help+'</p><div class="cbTop">'+modebar(cfg)+'<label class="cbTime">觸發後 <input type="number" id="cbTime" min="0" max="3600" step="0.1" value="'+cfg.elapsed+'"> 秒</label></div>'+
   '<small>假設同時觸發一次。到期即移除，不自動刷新。未標秒數的效果由勾選控制。</small>'+
   '<div class="cbMini" aria-live="polite"><strong>'+active.length+' 項生效</strong>'+rows.filter(r=>r.changed).map(r=>'<span>'+stat(r.k)+' '+nice(r.end,r.k)+'</span>').join('')+'</div>'+
   '<div class="cbActions"><button data-cb="all">套用已知效果</button><button data-cb="clear">全部關閉</button><button data-cb="addView">＋ 自訂增益</button></div>'+
   ['技能','內功','特質','周天'].map(t=>{
    const set=groups.filter(e=>e.t===t)
    return set.length?'<h3>'+t+'　'+set.filter(e=>!e.reason).length+' / '+set.length+'</h3><div class="cbCards">'+set.map(e=>card(e,groups.indexOf(e))).join('')+'</div>':''
   }).join('')+
   (miss.length?'<details id="cbMissing"><summary>未套用限時數值 · '+miss.length+' 個來源</summary><p>常駐詞條、單招倍率、對敵減益和未核實的加成不列入。可依遊戲提示補上限時數值。</p>'+miss.map(e=>'<div class="cbMissing"><button data-cb="supply" data-src="'+esc(e.key)+'">補值</button>'+esc(e.t+' · '+e.n)+'<small>'+esc(e.detail||'沒有已核對的自身限時屬性。')+'</small></div>').join('')+'</details>':'')+
   '<details id="cbCustom"><summary>自訂限時增益</summary><p>只填尚未計入的數值。若要取代現有增益，請先取消勾選原效果。來源卸下後停止套用，重新裝備時恢復。</p>'+
   '<form id="cbForm"><label>來源<select id="cbSource" required>'+sources.map(e=>'<option value="'+esc(e.key)+'" '+(e.key===prev?'selected':'')+'>'+esc(e.t+' · '+e.n)+'</option>').join('')+'</select></label>'+
   '<label>屬性<select id="cbKey">'+[flat,scale].map((keys,i)=>'<optgroup label="'+(i?'按常駐值提高百分比':'增加點數或百分點')+'">'+keys.map(k=>'<option value="'+k+'">'+stat(k)+(k.startsWith('×')?'（%）':k.endsWith('%')?'（百分點）':'（點）')+'</option>').join('')+'</optgroup>').join('')+'</select></label>'+
   '<label>增減量<input id="cbVal" required type="number" min="-10000000" max="10000000" step="any" placeholder="例 5 或 -5"></label><label>持續秒數<input id="cbSec" type="number" min="0" max="3600" step="any" placeholder="空白為依狀態"></label><label class="cbCheck"><input id="cbStart" type="checkbox">入戰即生效</label><button class="primary" '+(sources.length?'':'disabled')+'>加入增益</button></form><small id="cbError" role="alert"></small></details>'+
   '<small>常駐值取自角色面板。相同屬性的百分比增幅相加後乘以常駐值，再加固定點數。會傷、減傷等比例按百分點加總，僅供比較，不等於最終傷害。此處不更動木樁、裝備或常駐面板。</small>'
  details.forEach(id=>{if($(id))$(id).open=true})
  modal.scrollTop=scroll
 }
 function commit(cfg){
  d.combat=read(cfg)
  save();paint(total())
  if(modal.open)editor(true)
 }
 function setChoice(groups,cfg,e,i){
  if(e.manual!=null)cfg.custom[e.manual].off=i<0
  else cfg.picks[e.id]=i
  if(e.mutex)for(const other of groups)if(other!==e&&other.mutex===e.mutex)cfg.picks[other.id]=-1
 }
 modal.onchange=ev=>{
  const el=ev.target,{groups,cfg}=snapshot()
  if(el.id==='cbTime'){
   cfg.elapsed=Math.max(0,Math.min(3600,el.valueAsNumber||0))
   commit(cfg);return
  }
  const idx=el.dataset.effect??el.dataset.branch
  if(idx==null)return
  const e=groups[idx]
  const i=el.tagName==='SELECT'?+el.value:el.checked?+(el.closest('.cbCard').querySelector('select')?.value??e.idx??0):-1
  setChoice(groups,cfg,e,i)
  if(i>=0&&!e.start)cfg.opening=false
  commit(cfg)
  modal.querySelector('[data-'+(el.tagName==='SELECT'?'branch':'effect')+'="'+idx+'"]')?.focus({preventScroll:true})
 }
 modal.onsubmit=ev=>{
  ev.preventDefault()
  const {cfg,sources}=snapshot(),val=$('cbVal').valueAsNumber,src=$('cbSource').value,k=$('cbKey').value
  if(!val||cfg.custom.length>=180||!sources.some(r=>r.key===src)){$('cbError').textContent=!val?'請輸入非零的增減量。':'請先移除不使用的增益。';return}
  const start=$('cbStart').checked,sec=+$('cbSec').value
  cfg.custom.push({src,k,val,sec,start});if(!start)cfg.opening=false
  if(sec&&cfg.elapsed>=sec)cfg.elapsed=0
  commit(cfg)
  modal.querySelector('[data-index="'+(cfg.custom.length-1)+'"]')?.closest('.cbCard').scrollIntoView({block:'center'})
 }
 function action(b){
  const cmd=b.dataset.cb
  if(cmd==='edit'){editor();modal.showModal();modal.scrollTop=0;return}
  if(cmd==='close'){modal.close();return}
  if(cmd==='supply'||cmd==='addView'){
   $('cbCustom').open=true
   if(cmd==='supply')$('cbSource').value=b.dataset.src
   $('cbCustom').scrollIntoView({block:'center'});$('cbSource').focus({preventScroll:true});return
  }
  const {groups,cfg}=snapshot()
  if(cmd==='remove')cfg.custom.splice(+b.dataset.index,1)
  if(cmd==='clear')for(const e of groups)setChoice(groups,cfg,e,-1)
  if(cmd==='all'){
   cfg.opening=false;cfg.elapsed=0
   for(const e of groups)if(e.manual==null)delete cfg.picks[e.id];else cfg.custom[e.manual].off=false
  }
  if(cmd==='start'||cmd==='full'){cfg.opening=cmd==='start';cfg.elapsed=0}
  commit(cfg)
 }
 return {read,action,snapshot,paint,keys:statGroups.flatMap(r=>r[1])}
})()

function overview(){
 const attack=attackKey(d.hero.job)
 function block(title,keys){
  return '<div class="briefBlock"><div class="briefGrid">'+split(keys).map(k=>'<div class="line"><span>'+({氣血上限:'氣血',忽視元素抗性:'忽視抗性'}[k]||k)+'<em></em></span><output data-stat="'+k+'"></output></div>').join('')+'</div><h3>'+title+'</h3></div>'
 }
 return '<section class="brief">'+block('基礎',attack==='內功攻擊'?'氣血上限 氣海 力量 根骨 身法 耐力':'氣血上限 力量 氣海 根骨 身法 耐力')+block(attack,attack+' 破防 元素攻擊 忽視元素抗性 命中 會心 '+(healing()?'治療強度':'首領克制')+' 流派克制')+block('防禦','外功防禦 內功防禦 外功格擋 內功格擋 抗外會心 抗內會心 元素抗性 流派抵禦')+'</section>'
}
function stancePicker(){
 if(d.hero.job==='素問')return '<div class="stance" role="group" aria-label="素問模式">'+['天問','素心'].map(k=>'<button data-act="suMode:'+k+'" aria-pressed="'+(d.hero.suMode===k)+'">'+k+(k==='天問'?' · 輸出':' · 治療')+'</button>').join('')+'</div>'
 if(d.hero.job!=='鐵衣')return ''
 return '<div class="stance" role="group" aria-label="鐵衣姿態">'+['御','破'].map(k=>'<button data-act="stance:'+k+'" aria-pressed="'+(d.hero.stance===k)+'">'+k+(k==='御'?' · 防禦':' · 攻擊')+'</button>').join('')+'</div>'
}
function detailedStats(){
 const basicKeys=Object.keys(base)
 const iron=d.hero.job==='鐵衣',guard=iron&&d.hero.stance==='御'
 if(iron)basicKeys.splice(1,0,'怒氣')
 if(healing())basicKeys[basicKeys.indexOf('副本進攻能力')]='副本治療能力'
 if(guard)basicKeys[basicKeys.indexOf('副本進攻能力')]='防守能力'
 if(d.hero.job==='血河')basicKeys.splice(1,0,'不屈')
 return statPanel('◇　基礎',[...basicKeys,'氣血回復'])+
  statPanel('⚔　攻擊',['攻擊區間',...(healing()?['治療強度']:[]),...split('命中 會心 會心率% 會心傷害% 流派技能傷害% 流派技能冷卻縮減% 治療效果% 受到治療% 破盾 元素攻擊 控制增強 流派克制 內功克制 外功克制 怪物克制 技巧克制 忽視元素抗性 破防 技能增強 增傷%')])+
  statPanel('♢　防禦',split('防禦 格擋 會心抗性 會心防禦% 氣盾 元素抗性 控制抗性 流派抵禦 內功抵禦 外功抵禦 怪物抵禦 首領抵禦 傷害減免% 技能減免 技能傷害減免%'))
}
function battleOverview(){
 const main=overview()
 const keys=html=>Array.from(html.matchAll(/data-stat="([^"]+)"/g),m=>m[1])
 const shown=new Set(keys(main))
 const other=unique([...keys(detailedStats()),...combat.keys]).filter(k=>!shown.has(k)&&!k.endsWith('攻擊區間')&&!['最小攻擊','最大攻擊'].includes(k))
 const labels={'武蘊等級':'武韻等級','武蘊階段':'武韻階段','副本進攻能力':'進攻能力','氣血回復':'氣血回復加成'}
 const more=['最小攻擊','最大攻擊',...other].filter(k=>!k.endsWith('%')||!statPairs.includes(k.slice(0,-1))||shown.has(k.slice(0,-1)))
 const row=k=>{
  const label=labels[k]||k.replace(/%$/,'')+(k.endsWith('%')&&shown.has(k.slice(0,-1))?'比例':'')
  return '<div class="line"><span>'+label+'<em></em></span><output data-stat="'+k+'"></output></div>'
 }
 return '<div class="battleOverview">'+main+'<section class="briefBlock moreStats" aria-label="額外屬性"><div class="briefGrid">'+more.map(row).join('')+'</div><h3>額外屬性</h3></section></div>'
}
function home(){
 const battle=mode==='入戰屬性',main=mode==='主要屬性'
 const job='<div class="jobPanel"><div class="schoolSwitch">◆ '+field('hero.job','',schools).replace('aria-label="hero.job"','aria-label="切換職業"')+'</div>'+stancePicker()+'</div>'
 const grid=main?'<div class="stats overview"><section class="armory">'+job+'<div class="score">總評 <b id="rating"></b></div>'+diamonds()+'<p>點選部位選擇裝備</p></section>'+overview()+'</div>':
  '<div class="attrContext">'+job+(battle?'<div id="battlePanel" role="region" aria-label="入戰屬性試算"></div>':'')+'</div>'+(battle?battleOverview():'<div class="stats fullStats">'+detailedStats()+'</div>')
 return '<div class="row" id="attrBar"><h2>角色面板</h2><div class="tools" role="group" aria-label="屬性顯示方式">'+['主要屬性','入戰屬性','詳細屬性'].map(n=>'<button type="button" class="'+(n===mode?'active':'')+'" data-act="view:'+n+'" aria-pressed="'+(n===mode)+'">'+n+'</button>').join('')+'</div></div><p class="baseNote">'+(Object.hasOwn(schoolBases,d.hero.job)?heroLabel()+'空裝基礎　·　唯讀':'此職業基礎值待補，暫用碎夢空裝基礎試算')+(battle?'　｜　顯示套用增益後的數值，金字為相較常駐的增減。其餘數值列在下方「額外屬性」。':'　｜　下方配置自動加總，金字顯示加成。詳細屬性可展開攻擊與怪物克制。斜線分隔點數與百分比，未提供的攻擊區間顯示「—」。')+(d.hero.job==='素問'?'<br>氣盾已含「清風·悟」53 級的 680 點，無須再加。':'')+'</p>' +grid+baiView(d.hero.load.裝備)+bondView(d.hero.load.裝備)+'<p>總評包含強化套裝、周天與已填的評分詞條。每點加成可在修行配點查看。</p><section id="job"><h2>角色養成</h2><div class="row"><strong>'+esc(d.hero.job)+'技能組</strong>'+btn('改用本職技能組','class')+'</div><p>換職後不相容的技能會移到未裝備清單，按上方按鈕可重建技能組。所有資料自動儲存在此瀏覽器。</p><small>空裝已含化境精通的氣血上限 +1,600、攻擊 +30，無須另加。</small></section>'+types.slice(0,3).map(t=>loadout('hero',t)).join('')+fold('攜帶技能　·　'+d.hero.skills.filter(equipped).length+' 項',rotation(),'moves')+specialPanel()+fold('武韻 · 星樞羅盤',starMap(),'wuyun')+practice()+settings()
}
function paintAttributes(a,origin){
 const value=(o,k)=>k===attackKey(d.hero.job)?(o.最小攻擊+o.最大攻擊)/2:mode!=='主要屬性'?panelValue(o,k):o[k]||0
 document.querySelectorAll('[data-stat]').forEach(el=>{
 const detail=mode==='詳細屬性'||!!el.closest('.moreStats')
 const number=(x,k='')=>detail?(Number.isFinite(x)?x.toFixed(1)+(k.endsWith('%')?'%':''):'—'):k.endsWith('%')?percent(x):fmt(x)
  let k=el.dataset.stat,v=value(a,k),diff=v-value(origin,k)
  el.textContent=k==='氣血上限'&&!detail?number(v,k)+' / '+number(v,k):number(v,k)
  if(['滄瀾','潮光'].includes(d.hero.job)&&['武蘊等級','武蘊階段'].includes(k))el.textContent='待補'
  if(k==='怒氣')el.textContent=number(v)+'/'+number(a.怒氣上限)
  if(detail&&!['武蘊等級','武蘊階段','怒氣'].includes(k))el.textContent=displayStat(a,k)
  if(k==='不屈')el.textContent=number(v)+'/'+number(a.不屈上限)
  const deltaLabel=(n,pct=false)=>Math.abs(n)<.05?'':(n>0?'+':'')+Number(n.toFixed(1))+(pct?'%':'')
  let net=detail?deltaLabel(diff,k.endsWith('%')):(Math.trunc(diff)||diff&&k.endsWith('%'))?(diff>0?'+':'')+number(diff,k):''
  if(detail&&statPairs.includes(k))net=[net,deltaLabel(value(a,k+'%')-value(origin,k+'%'),true)].filter(Boolean).join(' / ')
  if(detail&&(k==='攻擊區間'||k===attackKey(d.hero.job)+'區間')){
   const lo=deltaLabel(a.最小攻擊-origin.最小攻擊),hi=deltaLabel(a.最大攻擊-origin.最大攻擊)
   net=lo||hi?(lo||'0')+'～'+(hi||'0'):''
  }
  el.previousElementSibling.querySelector('em').textContent=net
  if(mode==='入戰屬性')el.closest('.line').classList.toggle('hasBonus',!!net)
 })
}
const renderPage=home
function paintPanel(a){
 document.querySelectorAll('[data-dagger-panel]').forEach(el=>{
  el.innerHTML=daggerSummary(a,liveBranch(d.hero.skills[el.dataset.daggerPanel]))
 })
 document.querySelectorAll('[data-skill-state]').forEach(el=>{
  const html=skillStatus(el.dataset.special||liveBranch(d.hero.skills[el.dataset.skillState]).name)
  if(el.innerHTML!==html)el.innerHTML=html
 })
 if(mode==='入戰屬性')combat.paint(a)
 else paintAttributes(a,baseFor(d.hero.job))
 if($('rating'))$('rating').textContent=fmt(a.總評)
 for(const key of Object.keys(observed)){
  const n=d.hero.points[key]
  $('bonus'+key).textContent=key===unused(d.hero.job)?'本職不生效':n?n+' 點　'+gainText(key,n):'尚未配點'
 }
}
