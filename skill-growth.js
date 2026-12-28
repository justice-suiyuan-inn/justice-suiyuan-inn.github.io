// 固定階數的技能說明估值。保留未取整的物理與元素部分供木樁分別套用防禦。
const skillGrowth=(()=>{
 const revised='等級成長（修正版推估）',original='等級成長（原版推估）'
 const active=z=>z.面板校正===revised||z.面板校正===original
 const base=(lv,z)=>81.6*lv-(z.面板校正===original?301:300.63)
 const display=(v,z)=>Math.max(0,z.面板校正===original?Math.round(v+1e-9):Math.ceil(v-1e-9))
 // 萬鈞只看較高的未取整均攻，與一般傷害分開估算。
 function wanjun(a,lv){
  const means=['','內功','外功'].map(k=>(a[k+'最小攻擊']+a[k+'最大攻擊'])/2).filter(Number.isFinite)
  const value=Math.max(0,Math.max(0,...means)+81.6*lv-300.53)
  return {boss:Math.floor(value*31.801+1e-9),other:Math.floor(value*11.55+1e-9)}
 }
 const nonDamage=new Set(['夢隱','無盡·閃','影攝魂·遁','花繁凌波','長歌獻君','流風輕雲','狂發一怒','其餘傷害'])
 // 以同面板相鄰兩級的基值為錨點。其餘等級為線性推估，僅適用已核對的傷害分段。
 function sharedCurve(card){
  if(!card?.parts.length)return null
  const levels=Object.keys(card.sampleBases||{}).map(Number)
  if(!levels.length)return {start:54,anchor:4105.78,step:81.6}
  const [start,end]=levels
  if(end!==start+1)return null
  const anchor=card.sampleBases[start],step=+(card.sampleBases[end]-anchor).toFixed(6)
  return step===40.8||step===81.6?{start,anchor,step}:null
 }
 function estimate(a,m,z,level){
  if(!active(z)||!m.name||nonDamage.has(m.name)||m.mode==='圖 5 參照'||m.flat||!(m.rate>0))return null
  // 潛學剎那僅有 54、55 級截圖。原版保留半點均攻，可同時重現兩級。
  const studySlash=m.name==='剎那'&&borrowed(m.name)
  if(studySlash)z={...z,面板校正:original}
  const bai=window.showSuiyuanAtlas?.baiRecord?.(m.name)
  const native=skillPacks.素問.nativeCards?.[m.name]
  // 未標級的落花預覽只計倍率。遺光每段及收尾共用分支曲線。
  if(native?.previewPair)return null
  const matched=native?.curve&&m.elem===m.rate&&(m.rate===native.rate||native.parts?.some(([,p])=>p===m.rate))
  if((native?.levelFrom||native?.curve===skillPacks.素問.skyCurve)&&!matched)return null
  const curve=matched?native.curve:sharedCurve(bai)
  if(native?.levelFrom||native?.curve===skillPacks.素問.skyCurve)z={...z,面板校正:revised}
  if(bai&&(!curve||bai.heldRate===m.rate||!bai.parts.some(r=>r.p===m.rate&&r.q===(m.elem||0))||bai.sampleBases&&z.面板校正!==revised))return null
  const mean=(a.最小攻擊+a.最大攻擊)/2
  // 碎夢千一 53/54 級截圖 108813、109009。保留半點均攻，僅面板合計四捨五入。
  const qianyi=m.name==='一夢千一'&&d.hero.job==='碎夢'&&m.rate===240&&m.elem===240
  const attack=!qianyi&&z.面板校正===revised?Math.floor(mean):mean
  const atkRate=m.rate/100,elemRate=(m.elem||0)/100
  const {element,elementValue}=skillElement(a,m)
  const elemental=elementValue*elemRate
  const companion=sharedSkills.群俠.includes(m.name)
  // 只對已核對的百家傷害使用群俠的修正值。心鋒持續攻擊在 54 級差 1 點。
  const sharedBase=companion||!!bai?.parts.length
  const levelBase=lv=>qianyi?81.6*lv-300.63:curve&&z.面板校正===revised?+(curve.anchor+(lv-curve.start)*curve.step).toFixed(6):companion&&z.面板校正===revised?81.6*lv-300.62:base(lv,z)
  const value=lv=>(attack+levelBase(lv))*atkRate
  // 天問連擊與持續傷害依遊戲欄位分段取整，木樁保留未取整的攻擊與元素。
  const rounded=lv=>{
   const v=attack+elementValue+levelBase(lv)
   if(qianyi)return Math.max(0,Math.round(v*atkRate+1e-9))
   if(matched&&native.roundedSelection){
    const result=native.roundedSelection(v,m.rate)
    if(result!=null)return Math.max(0,result)
   }
   return native?.roundedTotal&&m.rate===native.rate?native.roundedTotal(v):display(value(lv)+elemental,z)
  }
  const physical=value(level),panel=rounded(level)
  const next=rounded(level+1)
  return {growth:true,studySlash,level,attack,atkRate,elemRate,elementValue,element,base:levelBase(level),
   fixed:levelBase(level)*atkRate,physical,elemental,panel,next,curve,step:(curve?.step??81.6)*atkRate,
   levelDelta:panel-rounded(53),companion,sharedBase,model:z.面板校正}
 }
 function preview(x){
  return '<div>'+(x.element||'元素')+'攻擊<b>'+Number(x.elementValue.toFixed(1))+'</b></div><div>等級基值<b>'+Number(x.base.toFixed(2))+'</b></div>'
 }
 function info(n,lv,m){
  if(!active(d.calc))return ''
  const reference=m?.mode==='圖 5 參照'
  const candidate=m&&!reference?m:dbMove(n,0,true)
  if((!m||reference)&&!dreamForm(n)&&!showSuiyuanAtlas.has(d.hero.job,n)&&!ult53[n]&&!borrowed(n)&&!nativeGate(n))return reference?'<small>圖 5 參照沒有已確認倍率，沿用原表。</small>':''
  const x=estimate(total(),candidate,d.calc,lv)
  const note=reference?'<small>副本仍按圖 5 參照結算，等級估值僅供對照。</small>':''
  if(skillPacks.素問.nativeCards?.[n]?.previewPair)return '<small>技能預覽未標等級，僅按倍率試算。</small>'
  if(!x&&!m&&!candidate.flat&&!nonDamage.has(n)){
   const a=total(),rows=showSuiyuanAtlas.growthRows(n)
   if(rows.length)return '<details class="growth62"><summary>各分支成長推估 · '+lv+' → '+(lv+1)+' 級</summary><small>依候選倍率逐項推估，不自動合計或套入木樁。</small>'+
    rows.map(r=>{
     const y=estimate(a,{name:n,rate:r.p,elem:r.q,element:r.element},d.calc,lv)
     return '<p>'+esc(r.desc)+'<br>'+y.panel+' → '+y.next+'（+'+(y.next-y.panel)+'）</p>'
    }).join('')+'</details>'
  }
  if(!x)return note+(candidate.flat?'<small>已填固定傷害，保留原值，不另加等級基值。</small>':'')
  const u=ult53[n]
  let stages=''
  if(u?.element&&d.calc.面板校正===revised){
   const a=total()
   const pair=(label,v,w)=>'<p>'+esc(label)+'　'+v+' → '+w+'（+'+(w-v)+'）</p>'
   const rows=u.rows.filter(r=>r[2]).map(([label,,rate])=>{
    const y=estimate(a,{name:n,rate,elem:rate},d.calc,lv)
    return pair(label,y.panel,y.next)
   })
   if(n==='劍破乾坤'){
    const v=wanjun(a,lv),w=wanjun(a,lv+1)
    rows.push(pair('萬鈞・首領上限',v.boss,w.boss),pair('萬鈞・其他上限',v.other,w.other))
   }
   stages='<details class="growth62"><summary>絕技各段 · '+lv+' → '+(lv+1)+' 級</summary>'+rows.join('')+'<small>依目前面板與各段原始倍率推估，不含額外增傷。</small></details>'
  }
  return stages+'<div class="moveBrief" data-growth-preview><div>'+lv+' → '+(lv+1)+' 級 · 面板推估<b>'+x.panel+' → '+x.next+'（+'+(x.next-x.panel)+'）</b></div>'+preview(x)+note+'</div>'
 }
 return {revised,original,active,sharedCurve,estimate,preview,info,wanjun}
})()
