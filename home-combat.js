// 此處只讀取角色結算。各來源的限時加成和情境選項不回寫 total() 或木樁。
const combat=(()=>{
 const {statGroups,flat,scale,allowed,read}=buffConfig
 const stat=k=>k==='攻擊'?attackKey(d.hero.job):k[0]==='×'?stat(k.slice(1))+'增幅':k.replace(/%$/,'')
 const plus=v=>v>0?'+':v<0?'−':''
 const fmtN=v=>Number(v.toFixed(1)).toString()
 const describe=m=>Object.entries(m).map(([k,v])=>stat(k)+' '+plus(v)+Math.abs(v)+(k[0]==='×'||k.endsWith('%')?'%':'')).join('、')
 function collect(a){
  const cfg=read(d.combat),groups=[],sources=new Map(),h=d.hero
  const orbit=orbitData(),talents=selectedTalents(orbit),activeKeys=new Set(talents.map(x=>x.key))
  function source(t,n,detail='',spirit=false){
   const key=t+'|'+n
   if(!n||sources.has(key))return
   const entry={key,t,n,detail}
   sources.set(key,entry)
   const tags=t==='技能'?(skillPacks[h.job]?.nativeCards?.[n]??skillPacks.百家?.baiCards?.[n])?.tags:''
   const extend=hasStudy(h,'聚靈')&&(t==='特質'&&n!=='聚靈'||/(^|\s)(強化|護盾)(\s|$)/.test(tags))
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
    sec=opts.durations?.[idx]??sec
    if(extend&&!opts.resource&&sec>0&&n!=='千嶂重圍'){
     sec*=1.25
     trigger+='（聚靈延長 25%）'
    }
    groups.push({...entry,...opts,id,label,trigger,sec,ways,pick,allowed,idx,mods:ways[idx][1]})
   }
   const S=n.replace(/[．・]/g,'·')
   if(t==='武韻'){
    const id=Object.keys(orbitBranches).find(k=>orbitBranches[k].name===n)
    if(id){
     const node=orbitBranches[id],level=effectRank(orbit,id),v=node.step*level
     if(!level)return
     const opt={off59:true}
     if(id==='下04')effect(node.extra,node.trigger,0,Array.from({length:5},(_,j)=>[(j+1)+' 人',{流派克制:v*(j+1)}]),opt)
     else if(id==='下05')effect('受到強控',node.trigger,5,[['一般',{流派抵禦:v,護盾:Math.round(a.氣血上限*.04*level)}],['比武大會',{流派抵禦:v,護盾:Math.round(a.氣血上限*.01*level)}]],opt)
     else effect(node.extra,node.trigger,0,id==='上03'?{攻擊:v}:{元素攻擊:v},opt)
     return
    }
   }
   orbitProfile().combatEffects?.(t,S,effect,activeKeys)
   const cast={mutex:'施放中'}
   const count=(max,f)=>Array.from({length:max},(_,i)=>[max-i+' 層',f(max-i)])
   if(t==='技能'){
    if(d.buff.增傷&&[S,S+'·悟'].includes(d.buff.名稱.replace(/（.*?）/g,'').trim()))effect('木樁自訂增益','沿用自訂增傷，不套用平均覆蓋率',0,{'增傷%':d.buff.增傷})
    else if(S==='清泉'||S==='清泉·悟')effect('清泉·悟','副本設定的 53 級參考值',0,{'增傷%':1.2},{ref:true})
    switch(S){
     case '大風起·橫流':{
      const known=[54,55].includes(skillLevel(S))
      effect('傳功減傷','按目標目前氣血擇一，僅傳功期間生效。',0,known?[['氣血 ≥ 50%',{'傷害減免%':30}],['30% ≤ 氣血 < 50%',{'傷害減免%':50}],['氣血 < 30%',{'傷害減免%':60}]]:{},{off59:true,unknownLevel:!known})
      break
     }
     case '飛光追羽·哀弦':{
      const known=[54,55].includes(skillLevel(S))
      effect('哀弦減傷','蓄勢期間依實際減傷選一檔。受到多名玩家近距離攻擊時提升更快。',0,known?[30,40,50].map(v=>[v+'%',{'傷害減免%':v}]):{},{off59:true,unknownLevel:!known})
      break
     }
     case '飛光追羽':{
      const known=[54,55].includes(skillLevel(S))
      effect('驚弦','僅驚弦觸發後 2.1 秒生效，冷卻 80 秒。',0,known?{'傷害減免%':25}:{},{...cast,off59:true,unknownLevel:!known})
      break
     }
     case '奔雷震寰宇':
     case '大風起':{
      const known=[54,55].includes(skillLevel(S)),wind=S==='大風起'
      effect(wind?'引風減傷':'憑雷勢',wind?'兩人協力期間生效。來自霸體或無敵敵人的條件減傷 20% 另計。':'揮刀前生效，揮刀後關閉。',0,known?{'傷害減免%':wind?35:25}:{},{...cast,off59:true,unknownLevel:!known})
      break
     }
     case '攬芳相攜':{
      const known=[54,55].includes(skillLevel(S))
      effect('劍舞與雙蝶齊飛','按當前階段選一項。雙蝶齊飛限比武大會，無敵與解控不換算為減傷。',0,known?[['劍舞期間',{'傷害減免%':35}],['雙蝶齊飛結束後霸體',{'傷害減免%':35}],['雙蝶齊飛冷卻期間',{'傷害減免%':3}]]:{},{off59:true,unknownLevel:!known})
      break
     }
     case '山萌海誓·絕':{
      const known=[54,55].includes(skillLevel(S))
      effect('海誓','施放後提高主人的首領克制與抵禦。',18,known?{'首領克制%':3,'首領抵禦%':2}:{},{off59:true,unknownLevel:!known});break
     }
     case '無敵領域·絕':{
      const shield=({52:53142,53:54428})[skillLevel(S)]
      effect('無敵領域','護盾存在時，最多吸收2個飛行物體。護盾採截圖值，未計性格加成。',8,shield?{'護盾承受傷害總量':shield,'傷害減免%':15,'移動攻擊類傷害減免%':15}:{},{off59:true,unknownLevel:!shield});break
     }
     case '與子同袍':{
      const known=[54,55].includes(skillLevel(S))
      effect('破竹','援護之印期間，限非人型召喚物的傷害與控制。',0,known?{'非人型召喚物減傷%':70}:{},{off59:true,unknownLevel:!known});break
     }
     case '龍騰水嘯':{
      const known=[54,55].includes(skillLevel(S))
      effect('解除浮空','成功解除浮空後獲得霸體與減傷。',3.6,known?{'傷害減免%':25}:{},{off59:true,unknownLevel:!known});break
     }
     case '咚咚跳台':{
      const known=[54,55].includes(skillLevel(S))
      effect('友方彈射','友方踩中跳台，彈射約 1 秒期間獲得霸體減傷。',1,known?{'傷害減免%':25}:{},{off59:true,unknownLevel:!known});break
     }
     case '千機馭器·迅':
     case '千機馭器':{
      const known=[1,2].includes(skillLevel(S))
      effect('千機玄甲','玄甲狀態期間，仍可被擊落。非副本延長時間未列。',15,known?{'傷害減免%':25}:{},{off59:true,unknownLevel:!known})
      break
     }
     case '千刃一念':{
      if(orbitHas('千刃歸心')&&((h.job==='鐵衣'&&h.stance==='御')||h.job==='滄瀾'))
       effect('歸心 · 御重巒','僅鐵衣御或滄瀾鎮海姿態施放御重巒後開啟。',60,{'會心傷害%':2},{off59:true})
      break
     }
     case '流雲步':{
      const known=[54,55].includes(skillLevel(S)),opts={off59:true,unknownLevel:!known}
      effect('流雲步移速','流雲步狀態期間。受到無法格擋的技能攻擊時移除。',9,known?{'×移動速度':40}:{},opts)
      effect('格擋後減傷','疾跑或燕迴風成功格擋時短暫生效，實際秒數未列。',0,known?{'傷害減免%':50}:{},opts)
      break
     }
     case '古刃千鋒':{
      const known=[54,55].includes(skillLevel(S))
      effect('千鈞','僅技能動作期間生效。',0,known?{'傷害減免%':25}:{},{...cast,off59:true,unknownLevel:!known})
      break
     }
     case '牽絲縛影':{
      const known=[54,55].includes(skillLevel(S))
      effect('自身受到影幢減益','敵對雙方在領域內且自身受影響時選擇實際層數。公平模式請關閉。領域持續 20 秒。',0,known?count(5,i=>({防禦:-200*i,元素抗性:-100*i})):{},{off59:true,unknownLevel:!known})
      break
     }
     case '如封似閉':{
      const known=[54,55].includes(skillLevel(S))
      effect('形意','屏障期間生效，高障持續 2.5 秒。',5.5,known?{'傷害減免%':25,'遠程抗性%':15}:{},{...cast,off59:true,unknownLevel:!known})
      break
     }
     case '打狗棍·截':
     case '打狗棍·絆':
     case '移步生塵':{
      const known=[54,55].includes(skillLevel(S)),float=S==='移步生塵'
      effect(float?'飄然':'棍法減傷',float?'飄然期間生效，提前落地時關閉。':'僅施放期間生效。忽視減傷由該招直接計算。',float?5:0,known?{'傷害減免%':float?30:25}:{},{...cast,off59:true,unknownLevel:!known})
      break
     }
     case '風雪驚濤':
     case '九天扶搖':
     case '混沌一破':{
      const lv=skillLevel(S),known=lv===54||lv===55,opts={off59:true,unknownLevel:!known}
      if(S==='風雪驚濤')effect('蓄勢減傷','依附近敵方玩家人數選擇，蓄勢結束後關閉。',0,known?['1～3人','4～6人','7人以上'].map((n,i)=>[n,{'傷害減免%':25*(i+1)}]):{},{...opts,...cast})
      else if(S==='九天扶搖')effect('初始減傷','起飛時觸發，僅前 1.5 秒。',1.5,known?{'傷害減免%':25}:{},opts)
      else effect('龍門破','從所選階段開始計時。拖刀滿 1 秒後最多剩 4 秒，提前下劈時切換或關閉。',4,known?[['拖刀滿 1 秒',{'傷害減免%':25,'遠程抗性%':20}],['命中後',{'遠程抗性%':20}]]:{},{...opts,durations:[4,5]})
      break
     }
     case '換生訣':
     case '換生訣·永生':{
      const lv=skillLevel(S),known=lv===54||lv===55,base=S==='換生訣',hp=a.氣血上限
      const ways=[100,75,50,25,10].map(p=>{
       const shield=hp*Math.max(p/100*(base?.35:.14),base?.08:.07)
       const cost=hp*p/100*(base?.2:.03)
       return ['施放前 '+p+'% · 消耗約 '+Math.round(cost)+' 氣血',{護盾:shield,'傷害減免%':15,...(base?{'自身重創%':95}:{})}]
      })
      effect(base?'藥人化':'換生蠱法','依常駐氣血上限及施放前血量估算，不扣面板氣血。破盾時請關閉。',base?10:7,known?ways:{},{off59:true,unknownLevel:!known})
      break
     }
     case '風雪載途':
     case '風雪載途·同歸':
     case '善惡斷·白':{
      const lv=skillLevel(S),known=lv===54||lv===55,opts={off59:true,unknownLevel:!known}
      if(S==='風雪載途')effect('歸途之心','位於風牆附近的友方',10,known?{'遠程抗性%':10}:{},opts)
      else if(S==='風雪載途·同歸'){
       effect('風護','可被驅散，僅計指定來源的減傷。依實際狀態選擇。',5,known?[10,40].flatMap(v=>[5,9.9].map(sec=>['玩家減傷 '+v+'% · '+sec+'秒',{'受到玩家傷害降低%':v,'霸體或無敵敵人減傷%':25}])):{},{...opts,durations:[5,9.9,5,9.9]})
      }else{
       effect('主動減傷','開啟後生效，可被驅散',12.5,known?{'傷害減免%':15}:{},opts)
       effect('受控減傷','只在受控時生效，解除控制後請取消',0,known?{'受控減傷%':25}:{},opts)
      }
      break
     }
     case '酣飲忘塵·獨醒':{
      const lv=skillLevel(S),known=lv===54||lv===55
      effect('引導減傷','只在引導期間生效，最長 4 秒。護盾與回復另計。',4,known?{'傷害減免%':25}:{},{...cast,off59:true,unknownLevel:!known})
      break
     }
     case '五氣朝元':{
      const lv=skillLevel(S),known=lv===54||lv===55
      effect('氣血上限',known?'自身與半徑 20 內的小隊成員，依常駐氣血上限計算':'僅有 54、55 級紀錄',1800,known?{'×氣血上限':6,氣血上限:1800}:{},{off59:true,unknownLevel:!known})
      break
     }
     case '猿戲功':{
      const lv=skillLevel(S),known=lv===54||lv===55
      const shield=lv===55?320:315,recovery=lv===55?665:655
      const mods={'格擋':shield,'持續與群體技能減傷%':15}
      for(const k of ['氣盾','內功氣盾','外功氣盾']){
       mods[k]=shield
       mods['×'+k]=5
      }
      effect('切換增益',known?lv+' 級，三種增益擇一':'本級無資料，僅供參照。請切至 54 或 55 級',1800,[
       ['體碩如猿住',known?{'×氣血回復':5,氣血回復:recovery}:{}],
       ['力壯如猿威',known?mods:{}],
       ['身輕如猿飛',known?{'×移動速度':7,移動速度:0.7}:{}]
      ],{off59:true,unknownLevel:!known})
      break
     }
     case '金鐘不壞':
      effect('黃金之軀','可驅散。8 丈內反彈所受傷害的 35%，反彈傷害另計',8,{'傷害減免%':25,'×移動速度':-35,'×攻擊速度':-35},{off59:true});break
     case '金鐘不壞·法身':
      effect('法身','可驅散。施放 4 次技能後提前結束，8 丈內的反彈傷害另計',6,{'傷害減免%':25,'×攻擊':-56,'×元素攻擊':-56},{off59:true});break
     case '流風千刃':
      effect('利刃','施放流風千刃後',60,{會心:600})
      effect('輕揚','釋放二段技能後',2,{'×移動速度':50,'傷害減免%':30},{off59:true});break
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
     case '影攝魂':if(a.通用進階?.[3])effect('反照','彈刀僅對怪物生效，減傷量上限為氣血 40%。幫會聯賽不生效。',0,[['彈刀',{'傷害減免%':30}],['反擊期間',{'傷害減免%':40}]],cast);break
    }
   }else if(t==='內功'){
    switch(n){
     case '墜虛燼':{
      const v=ember227(spirit)
      effect('命中增益',(spirit?'靈韻推算':'一般')+' · 全技能增強已計入，公平論武降幅待核',10,
       healing()?[['素心',{治療強度:v.heal}]]:[['攻擊怪物',{破防:v.pierce}],['攻擊玩家',{流派克制:v.player}]])
      break
     }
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
     case '鋒鏑奪魄':effect('首領會心','攻擊首領觸發會心，無冷卻。首領克制已計入面板',3,{'會心傷害%':3});break
     case '千嶂重圍':{
      const ways=[],durations=[]
      for(const fair of [false,true])for(let count=fair?2:5;count>=1;count--){
       const step=fair?4:2,left=Math.max(0,count-Math.floor(cfg.elapsed/step))
       ways.push([(fair?'公平':'一般')+' · '+count+' 人（剩 '+left+' 層）',fair?{'流派抵禦%':4*left}:{流派抵禦:400*left,'流派抵禦%':2*left}])
       durations.push(step*count)
      }
      effect('友方援護','受到敵方玩家傷害，冷卻 10 秒。一般每 2 秒、公平每 4 秒衰減一層',10,ways,{durations})
      break
     }
     case '烈焰槍':{
      const x=schoolGrowth(n,h['等級'+n])
      effect('不屈滿值','戰鬥中累積至滿，期間不屈值持續衰減且無法累積',10,{攻擊:x.flat,'×攻擊速度':5})
      break
     }
     case '龍泉鳴':effect('破抗','戰鬥中施放消耗戰鬥資源的流派技能後，冷卻 10 秒',15,{'忽視防禦%':8,'忽視全元素抗性%':8});break
     case '龍泉聽濤':effect('換劍','切換長劍或重劍，技能增強量待核',0,{'忽視減傷%':5});break
     case '冰焰鳴決':
      effect('琴意','本門兩種狀態擇一',25,[['熾熱',{'×攻擊':8,'×元素攻擊':8}],['極寒',{'內外功減傷%':12}]],{mutex:'琴意'});break
     case '丹焰凝冰':{
      const cold=['極寒',{'內外功減傷%':10}],hot=['熾熱',{'×攻擊':6,'×元素攻擊':6,'×移動速度':20}]
      const guard=h.job==='素問'&&h.suMode==='素心'||h.job==='鐵衣'&&h.stance==='御'
      effect('冰火','攻擊時 20% 機率，冷卻 6 秒。鎮海選極寒，狂瀾選熾熱',8,h.job==='滄瀾'?[cold,hot]:[guard?cold:hot]);break
     }
     case '穿雲滅':effect('命中優勢','攻擊時命中高於敵人格擋，冷卻 5 秒。常駐加成已計入面板',5,{'×會心':3,'技能增強%':2});break
     case '麟佑':effect('護盾生效','施放技能後且護盾仍存在，冷卻 10 秒',10,h.job==='鐵衣'&&h.stance==='御'?{'內外功減傷%':8}:{'增傷%':5,'治療效果%':5});break
     case '夢燼千一':
      if(h.job!=='碎夢')break
      effect('白刃夢極','碎夢技能連擊觸發千一'+(a.副本天賦?.[1]?'，已含煥極':'，未解鎖煥極'),12,dreamBonus(a))
      effect('歸刃','擊殺後夢隱剩餘冷卻 −2 秒，內置冷卻 3 秒',1,{'傷害減免%':40})
      break
     case '極意':{
      if(h.job!=='碎夢')break
      const focus=dreamFocus(h)
      effect('靈勁',(focus.veil?'影遁裝配中，需手動進入':'蓄滿後攻擊觸發')+'。計入 '+focus.restores+' 次有效千一回復，耗盡即結束',focus.seconds,{'內外功減傷%':15},{resource:true,off59:focus.veil})
      break
     }
     case '聲聲慢':{
      const speed=jiangEffects(h).get(n)?.speed
      if(speed)effect('驅散成功','驅散自身的減速或封脈，觸發間隔 3 秒',2,{'×移動速度':speed})
      break
     }
     case '金鼓博徒':{
      const x=jiangEffects(h).get(n)
      if(x)effect('戰鬥判定','每 8 秒判定，成功率 20%。效果期間 '+x.chance+'%'+(x.chance>20?'（估）':'')+'。預設達蓋世絕倫並擊敗玩家',25.1,
       [['達段位且擊敗玩家',{'流派克制%':5.5,'流派抵禦%':5.5}],['僅判定成功',{'流派克制%':5,'流派抵禦%':5}]])
      break
     }
     case '混元一氣':{
      const x=jiangEffects(h).get(n)
      if(x)effect('反擊成功','反擊後提高攻防。平天門技能反制成功另減全技能剩餘冷卻 2 秒',4,{'×攻擊':x.counter,'×防禦':7})
      break
     }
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
  for(const [id,node] of Object.entries(orbitBranches))if(orbit.ranks[id])source('武韻',node.name,node.trigger)
  for(const talent of talents)if(talent.combatSource)source('武韻',talent.name,talent.desc)
  for(const raw of h.skills.filter(equipped))source('技能',commonName(liveBranch(raw).name.trim()))
  for(const t of ['內功','特質'])for(const raw of h.load[t].filter(equipped)){
   if(t==='特質'&&studyOwner(raw.name)&&!hasStudy(h,raw.name))continue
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
   e.reason=e.unknownLevel?'本級待補':blocked?'互斥':e.pick<0?'未勾選':cfg.opening&&!e.start?'尚未觸發':e.sec&&cfg.elapsed>=e.sec?'已結束':e.peak&&cfg.elapsed>0?'衰減待核':''
  }
  return {cfg,groups,sources:[...sources.values()]}
 }
 function calculate(a,groups){
  const b={...a},fixed={},pct={}
  function inc(k,v,rate=false){
   if(k==='攻擊'){inc('最小攻擊',v,rate);inc('最大攻擊',v,rate);return}
   if(k==='元素攻擊')for(const sub of elementStats)inc(sub,v,rate)
   const pair=pairs.find(r=>r[0]===k)
   if(pair){for(const key of pair.slice(1))inc(key,v,rate);return}
   const bucket=rate?pct:fixed
   bucket[k]=(bucket[k]||0)+v
  }
  for(const e of groups)if(!e.reason)for(const [k,v] of Object.entries(e.mods))inc(k.replace(/^×/,''),v,k.startsWith('×'))
  // 穿雲滅兩段均以未套用常駐 3% 前的會心為基準。
  if(groups.some(e=>!e.reason&&e.n==='穿雲滅'&&e.label==='命中優勢')){
   inc('會心',-3,true)
   inc('會心',(a.會心||0)/1.03*.03)
  }
  const delta=k=>(fixed[k]||0)+(a[k]||0)*(pct[k]||0)/100
  for(const k of Object.keys(observed)){
   if(k===unused(d.hero.job)||!delta(k))continue
   const gain=Object.fromEntries(gains(k,delta(k)))
   // 面板已含碎夢常駐特質，僅補入戰新增身法帶來的會心與格擋。
   if(k==='身法'&&d.hero.job==='碎夢'){
    const {shadow,blade}=dreamSchool(d.hero)
    if(shadow){
     const extra=shadowBonus(delta(k))
     gain.會心+=extra.會心
     gain.格擋+=extra.格擋
    }
    if(blade)gain.會心*=1+blade.pct/100
   }
   for(const [key,v] of Object.entries(gain))inc(key,v)
  }
  for(const k of new Set([...Object.keys(fixed),...Object.keys(pct)]))b[k]=(a[k]||0)+delta(k)
  // 面板已包含素心濟塵，入戰只補上首領克制或命中變動的差額。
  if(jiangEffects(d.hero).get('素心濟塵')?.suxin){
   const adv=readJiang(d.hero.jianghu).濟塵無拘
   b.治療強度=(b.治療強度||0)+suxinJiang(b,adv).value-suxinJiang(a,adv).value
  }
  for(const [key,x,y]of pairs)b[key]=(b[x]+b[y])/2
  return b
 }
 function snapshot(a=total()){
  const data=collect(a)
  const b=calculate(a,data.groups)
  const active=data.groups.filter(x=>!x.reason)
  const value=(o,k)=>k==='攻擊'?(o.最小攻擊+o.最大攻擊)/2:o[k]||0
  const rows=['攻擊',...statGroups.flatMap(r=>r[1]),'持續與群體技能減傷%','受到玩家傷害降低%','霸體或無敵敵人減傷%','受控減傷%','非人型召喚物減傷%','護盾承受傷害總量','移動攻擊類傷害減免%','自身重創%'].map(k=>{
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
   ['技能','武韻','內功','特質','周天'].map(t=>{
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

function battleOverview(){
 const main=overview()
 const keys=html=>Array.from(html.matchAll(/data-stat="([^"]+)"/g),m=>m[1])
 const shown=new Set(keys(main))
 const fields=[]
 statSections((title,list)=>{
  for(const k of list)fields.push(k,...statChildren(k))
  return ''
 })
 const other=unique([...fields,...combat.keys]).filter(k=>!shown.has(k)&&!k.endsWith('攻擊區間')&&!['最小攻擊','最大攻擊'].includes(k))
 const labels={'武蘊等級':'武韻等級','武蘊階段':'武韻階段','副本進攻能力':'進攻能力','氣血回復':'氣血回復加成'}
 const more=['最小攻擊','最大攻擊',...other].filter(k=>!k.endsWith('%')||!statPairs.includes(k.slice(0,-1))||shown.has(k.slice(0,-1)))
 const row=k=>{
  const label=labels[k]||k.replace(/%$/,'')+(k.endsWith('%')&&shown.has(k.slice(0,-1))?'比例':'')
  return '<div class="line"><span>'+label+'<em></em></span><output data-stat="'+k+'"></output></div>'
 }
 return '<div class="battleOverview">'+main+'<section class="briefBlock moreStats" aria-label="額外屬性"><div class="briefGrid">'+more.map(row).join('')+'</div><h3>額外屬性</h3></section></div>'
}
function combatView(job){
 return '<div class="attrContext">'+job+'<div id="battlePanel" role="region" aria-label="入戰屬性試算"></div></div>'+battleOverview()
}
