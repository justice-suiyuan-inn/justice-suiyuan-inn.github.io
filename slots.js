const slotArt={"碎":"data:image/webp;base64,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","影絕":"data:image/webp;base64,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","乾":"data:image/webp;base64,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","荊":"data:image/webp;base64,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","flower":"data:image/webp;base64,UklGRuYEAABXRUJQVlA4WAoAAAAIAAAALwAALwAAVlA4IDwEAADwEgCdASowADAAPg0EgUCDx4AAABiWUAnTKEcte3fir+QHTLdHOPHXo2fiHrZZsAebvUW9pOM/EC6p/tXCrtU/238jvJVzC99E/2XGtGM/7r7mfbv9C/733Bv1I/1X5wf3TwGejv+1Si7g2NxRp8vsOj5QjIu/AubfiR6Nn1E371vv4H3ddZYE7e0dDkd719OK+nslkN0DOP9Jv0srACgAAP7/36pqJQj+pNhGcvs32Z3g1MEvH//NPtgUiGS6wv1wvtJ/lXnMzxhrUyPyAjH+Et0+11XUh3/49eTGsS6Je/hmstesGjkusuI0te9TygcuTDt//fm+t9zuBze6f//BKz9FKtQrtRop2fpw1L1mv5ikPlIHfU0pczMHNwqaRa7uqN787X7XYXpaGA27ZSZx90JAtiCngJgzqiPvxyHl3CJWUpX4Oiz4wuRQ4BtHaWjFj6jIgNR9xagkOqoR+pbYW7EmE6vjfAqVp88OLpLoJXqPM1LtzGCtkdja+TZmMc8Fkkd1tolOIBCl5hDIwmRjPRGfN0SMXNVFqFd88c6gx7qWhcsE3fz/jPwmNMia64e05QZvylJ13ECQUfKSXqU5JRN/mupEcb9+xQzpra999+BoDevBbjHL/vNrf2HpkGf3QILHqCQ3O6arxf2U5hjLd1Nlmv5t13dRTf/n7EzG/K0Vd60aoVaARCSH9XS7hXOsJcw6T0D3evZzryIpeEactY7cAw1t5D6CWHtsj5i3C/IT3JwVkoJnkB4o/gswgXHCjbLzjiv7Bw5jyzhEKfvSxtZfFq9IWGwFxZ3PPQy/J+p97Boqu8G9o/DsEqkGtrpRvfmXSG9xC+kU5jNYV8g8lF4P9Oxf098HBOTX6OcfzH03GjGNNuXreYciRzLQ95asNTpuzO9xGQ7nUCV18qhe8y9iMi6Tk9mZsQV5g9Jt8qEBwjZtOC+Sxqe7d1h5r+USKD9d4CyBpJQpDqIcbBPWgn8qsWIbMqN10JUdKuaPLvWLp+CtIrI/1YBCNg1JiJpDE80oHlRP3gP3Y1jOkSYiTiE4t8/AKZ3o/+pGECiLe6oyWKbuqRFHS9hchgeR6N7WOyUa5UCk4ribLwt3LAUHoSllp9r8oB3mYHSvtlDDjpjJELRT7jQ35BUnOnlnUY9ROTuooriK+O5Md7VZ0NE2+4hL48XUZ7R/CWu3bcTM9GO8EUMRDuCocgGMfttkvPaJX0UrBkaZTYKweeMTmk36XtUN1my1WH8leY6SvcGMyD+mkGUDodfzVYE6zUg6k2NhH9HiQhvbp6N+J6vZDG9TwOCoTxfm+Dx+kNuKv07WaefPvTwZ4SlzoZcGLUOVnijBS3a/WVoJkX91THSu8c6bR1N2TJalBJg0De/w2p0d0PwUnc3gd9aG5GkaLs3TGSMDTSbklFntSmzkHKcRkG9FXmMVzjl9HkfzmAAARVhJRoQAAABNTQAqAAAACAAFARIAAwAAAAEAAQAAARoABQAAAAEAAABKARsABQAAAAEAAABSASgAAwAAAAEAAgAAh2kABAAAAAEAAABaAAAAAAAAAEgAAAABAAAASAAAAAEAA6ABAAMAAAABAAEAAKACAAQAAAABAAAGAKADAAQAAAABAAACwwAAAAA=","elements":"data:image/webp;base64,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","gem":"data:image/webp;base64,UklGRtIDAABXRUJQVlA4WAoAAAAIAAAAJwAAJwAAVlA4ICgDAACQDgCdASooACgAPg0EgkEBHAAAGJZwCdMrQK5tV/ADqFqN/RB0tv2wQDrqc9+AW/PsAb3HArSBTNfH79Q/9P3C/1b/3wLg3VpCUef9ADDUpEmpVNMX3wuCjQuGtdKMYjmVMLdRnLBymKJXma/LFhXNl6nxdwxEQyLzLLcWQAD+/+XPaOa6IIxjl5tDIXZwlgWpf0ABD7bBXYCqZ5eeub2M+HBQ3sfkC6FwIzQ33mR1ikvX7D5aGREUXBM+iNy/P9T5bQcV6rjfVWadpPbfhmkW5EmNVLoiW0kof/1smuID/9bwv36Pf/TRhMvJDN3D5OS9u/P/6ojOa8mjCwJcVn/6pj+HhfjEAAXOUx6cdRLHIswjcGDgiulNBzg9NrlVgOi+wz8891oBMXQVnGkrRpgoUzu6gZznDR575c1rFc/Rxv5RV0TL0go5e63lm8sPg2t+sw5N1GvG/+GJexMa7ezSjQmtSQkssquD7x1Otknj1tYNzjoCLTH9JtX5Jl5SE2jcqtI+38Hw2RtWQteqdwRafaDo6vHvUupwtYE5f6GYKMieiKhuVdP3QcajT9jc/Z0mohgWYga53/f//v7YW+ounWTIoRsTvlIgtNkV3sPyM/6ABxTH88q1fx3U7rm1ywroWrl0xEIH+sgHXuPI5wOJ28nv/WH8EIMzviati5+9cSad/RUQe/oZ0e2x5qFUe/YtE9xWEKHKv+ydfGqvBGfA6peag5c1CW1izsgXFvtHr6ghtHfYfLoYFd5YaMFZmsT6Vrs9TD7WxPzsCsjv2uea6bFAU7N5HljLji9FXfgj97pO3a5qTzO90L67rPWWlcKGO/8q54pAgBDIXjqnmukcfmgeYtkxvmm39nwzCDpUSKaAEPe58DzPyvY9bPMr+tKIELBFrtCfqMD3eyX3VsPQ9CeFonq/hj0ixpQkhRM760O4zJJ1mnkeDoJpN4hCBtmRuhLgn4ax4Hm9ci//CVDtwuchcqPiRznuSul3/4xZ2vadG+NGqftWSqR4VPklHzwwAV0sTBPXVylxVQRl46gzhnyG7fGLELfBR2ZIVCzgyEVKOie1oAAARVhJRoQAAABNTQAqAAAACAAFARIAAwAAAAEAAQAAARoABQAAAAEAAABKARsABQAAAAEAAABSASgAAwAAAAEAAgAAh2kABAAAAAEAAABaAAAAAAAAAEgAAAABAAAASAAAAAEAA6ABAAMAAAABAAEAAKACAAQAAAABAAAGAKADAAQAAAABAAACwwAAAAA=","雲":"data:image/webp;base64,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","劍":"data:image/webp;base64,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"}
const skillArt={'無盡·寂滅':'寂','荊軻·影絕':'影絕','碧雲問笛':'雲','乾坤一擲':'乾','劍魂沖霄':'劍','剎那':'剎','荊軻現匕':'現匕','流星追月':'流','無盡·滅':'滅','百裂千擊':'百','月輪':'月','無盡·絕':'絕','無盡·閃':'閃','入夢之光':'入','影攝魂':'影','影攝魂·遁':'遁'}
const openCell={技能:-1,特質:-1,內功:-1}
function art93(t,n,g=''){
 if(t==='內功'||t==='特質')n=training.named(t,n)?.n||n
 if(t==='技能')n=commonName(n)
 const k=skillArt[n.replace(/[・．]/g,'·').replace(/·金$/,'')]
 const job=t==='技能'?(Object.keys(study).find(j=>split(study[j]).includes(n))||d.hero.job):''
 return sojPics.get(t,n,job)||sojPics.get(t,n,g)||sojPics.get(t,n,'')||(t==='技能'&&slotArt[k]?'<img alt="" src="'+slotArt[k]+'">':'')
}
function tiles93(t,i){
 const h=d.hero,sk=t==='技能',items=sk?h.skills.map(liveBranch):h.load[t],cur=items[i],rows=[]
 if(sk){
  const tpl=document.createElement('template')
  tpl.innerHTML=skillPicker(cur,i)
  for(const o of tpl.content.querySelectorAll('optgroup:not([disabled]) option'))rows.push({n:o.textContent,g:o.parentNode.label,v:o.value})
 }else{
  const map=new Map(trainingData.filter(x=>x.t===t).map(x=>[x.n,x]))
  for(const n of listOf(t))if(!map.has(n)&&!training.named(t,n))map.set(n,{n,g:t==='特質'?roster.find(x=>x.name===n)?.g||'其他':'其他'})
  for(const x of map.values())if(x.g!=='歷代賽季'&&!x.passive)rows.push(x)
 }
 const match=(r,x)=>x.name===r.n||(!sk&&training.named(t,x.name)?.n===r.n)
 const own=r=>equipped(cur)&&match(r,cur)&&!r.v?.startsWith('@')
 const taken=r=>items.some((x,j)=>j!==i&&equipped(x)&&match(r,x))
 const choices=rows.filter(r=>own(r)||!taken(r))
 if(!sk)choices.sort((a,b)=>Number(b.g===h.job)-Number(a.g===h.job))
 const card=r=>{
  const pic=art93(t,r.n,r.g),on=own(r)
  return '<button type="button" data-put93="'+esc(r.v||r.n)+'" data-group93="'+esc(r.g)+'" aria-pressed="'+on+'"><i class="'+(pic?'':'seal93')+'" style="--ink:'+((r.n.codePointAt(0)*7)%155+145)+'">'+(pic||esc(r.n[0]))+'</i><b>'+esc(r.n)+'</b>'+(sk?tileLevel63(r.n):'<small>'+(on?'✓ 已裝備':esc(r.g))+(pic.includes('示意圖')?' · 示意':/推定|線索|候選/.test(pic)?' · 推定':'')+'</small>')+'</button>'
 }
 return '<div class="choices93" data-type93="'+t+'" data-pos93="'+i+'"><div class="tools93"><input type="search" aria-label="搜尋'+t+'" placeholder="搜尋'+t+'名稱"><select aria-label="'+t+'分類"><option value="">全部分類</option>'+unique(choices.map(r=>r.g)).map(g=>'<option>'+esc(g)+'</option>').join('')+'</select></div><div class="cards93">'+choices.map(card).join('')+'</div><small class="none93" '+(choices.length?'hidden':'')+'>沒有符合的'+t+'，請更換搜尋條件。</small><small class="hint93">點選即可裝備 · '+(t==='內功'?'同名內功可在圖鑑切換五行圖示。推定與示意圖尚待核對':'尚未配對的圖示以首字顯示')+'</small></div>'
}
function filter93(el){
 const box=el.closest('.choices93'),q=(box.dataset.type93==='技能'?commonName(box.querySelector('input').value.trim()):box.querySelector('input').value.trim()).replace(/[蕩盪]江[鬥門]/g,'蕩江鬥').replace(/役魂術/g,'役傀術').replace(/寒光淩刃/g,'寒光凌刃').replace(/[·．・]/g,''),g=box.querySelector('select').value
 let count=0
 for(const b of box.querySelectorAll('button')){
  const name=b.querySelector('b').textContent
  const matches=b.dataset.group93==='百家'?baiVersions(name)||[name]:[name]
  b.hidden=!!((g&&b.dataset.group93!==g)||!matches.some(n=>n.replace(/[·．・]/g,'').includes(q)))
  if(!b.hidden)count++
 }
 box.querySelector('.none93').hidden=count>0
 box.querySelector('.cards93').scrollTop=0
}
function focusSkills(i,selected=false,t='技能'){
 const board=$(t==='技能'?'moves':'hero'+t)?.querySelector('.cellBlock')
 const slot=board?.querySelector('[data-act="cell:'+t+':'+i+'"]')
 if(!slot)return
 const cards=board.querySelector('.cards93')
 const pick=cards?.querySelector('[aria-pressed="true"]:not([hidden])')
 const target=selected&&pick?pick:slot
 target.focus({preventScroll:true})
 if(!cards){slot.scrollIntoView({block:'nearest'});return}
 if(pick){
  const a=pick.getBoundingClientRect(),b=cards.getBoundingClientRect()
  if(a.top<b.top-1)cards.scrollTop+=a.top-b.top
  else if(a.bottom>b.bottom+1)cards.scrollTop+=a.bottom-b.bottom
 }
 const intro=board.querySelector('.s38,.skillText,.tgDesc')
 const end=Math.max(cards.getBoundingClientRect().bottom,intro?.getBoundingClientRect().bottom||0)
 const top=(t==='技能'?board:slot).getBoundingClientRect().top
 const margin=$('nav').getBoundingClientRect().height+10
 const start=Math.min(cards.getBoundingClientRect().top,Math.max(top,end-innerHeight+margin+12))
 if(top<margin||end>innerHeight-12)window.scrollBy(0,start-margin)
}
function put93(b){
 const {type93:t,pos93:p}=b.closest('.choices93').dataset,i=+p,v=b.dataset.put93
 if(openCell[t]!==i||b.hidden)return
 if(t==='技能'){
  if(b.getAttribute('aria-pressed')!=='true')applySlot93(i,v)
  focusSkills(i,true)
  return
 }
 if(b.getAttribute('aria-pressed')==='true')return
 else{
  const items=d.hero.load[t],old=items[i]
  if(old.name===v||training.named(t,old.name)?.n===v)old.off=false
  else{
   if((old.gem||old.mods.length)&&!confirm('換成「'+v+'」會移除這格原有詞條，確定更換？'))return
   items[i]=item(v)
  }
  render();save()
 }
 focusSkills(i,true,t)
}

function applySlot93(i,n){
  const h=d.hero
  if(n.startsWith('@')){
   const j=Number(n.slice(1)),m=h.reserve[j]
   if(m&&!occupiedElsewhere(h.skills,i,m.name)&&allowSoul(m.name,i)&&allowRuin(m.name,i)&&permits(h.skills,i,category(m,h.job),h.job)){h.reserve.splice(j,1);swapSkill(i,{...m,off:false})}
  }else swapSkill(i,n?{...blankMove(),...dbMove(n,1)}:blankMove())
}
function cellGrid(t){
 const skill=t==='技能',gem=t==='內功',items=skill?d.hero.skills.map(liveBranch):d.hero.load[t],n=skill?8:gem?6:7
 const cell=i=>{
  const x=items[i],name=x&&equipped(x)?x.name.trim():'',label=t+'第 '+(i+1)+' 格　'+(name||'空位')
  const kind=skill?(name?category(x,d.hero.job):lanes[i].join('・')):''
  const art=skill&&name?skillArt[name.replace(/[・．]/g,'·').replace(/·金$/,'')]:''
  const image=name?(slotArt[art]?art:''):gem?'gem':'flower'
  const lv=skill&&name?skillLevel(name):name&&x.gem?x.gem.lv:''
  const shape=(!gem&&!name||t==='特質')?'petal':'round'
  const icon=(name&&art93(t,name))||(image?'<img alt="" draggable="false" src="'+slotArt[image]+'">':'<span>'+esc([...name][0])+'</span>')
  return '<button type="button" class="loadCell '+(name?'filled':'empty')+(skill&&i===2?' ultimate':'')+'" data-kind="'+esc(kind)+'" title="'+esc(label+kind)+'" aria-label="'+esc(label+" "+kind)+'" aria-pressed="'+(openCell[t]===i)+'" data-act="cell:'+t+':'+i+'"><i class="'+shape+'" style="--tone:'+(185+(name.codePointAt(0)||0)%96)+'">'+icon+(lv?'<b>'+lv+'</b>':'')+'</i>'+(skill&&!name?'<em>'+(!name&&i===7?'本家・潛學<br>百家':esc(kind))+'</em>':'')+(name?'<small>'+esc(name)+'</small>':'')+'</button>'
 }
 const pos=openCell[t]
 const editor=pos>=0&&items[pos]?'<div class="loadEditor"><div class="row"><strong>'+(skill?(pos<3?'上排':'下排')+'第 '+(pos<3?pos+1:pos-2)+' 格 · '+lanes[pos].join('／'):t+'　·　第 '+(pos+1)+' 格')+'</strong>'+btn('完成','cell:'+t+':'+pos)+'</div>'+(skill&&equipped(items[pos])?'<div class="levelBox62">'+levelPicker(items[pos].name,items[pos])+'</div>':'')+(skill||tab===0?tiles93(t,pos):'')+(skill?skillEditor(d.hero.skills[pos],pos):pieceEditor(t,pos))+'</div>':''
 const row=(start,len)=>'<div class="loadRow">'+array(len,k=>cell(start+k)).join('')+'</div>'
 const extra=!skill&&items.length>n?fold('其他'+t+'　·　'+(items.length-n)+' 格','<div class="loadRow further">'+array(items.length-n,k=>cell(n+k)).join('')+'</div>','extra'+t):''
 const rows=skill?row(0,3)+row(3,5):gem?'<div id="zhouPanel">'+zhouView()+'</div>'+row(0,6):row(0,5)+row(5,2)
 return '<div class="cellBlock"><div class="loadBoard" data-type="'+t+'">'+rows+(pos<n?editor:'')+'</div>'+extra+(pos>=n?editor:'')+'</div>'
}
function pieceEditor(t,i){
 const q='hero.load.'+t+'.'+i,x=path(q)
 const title=x.name.trim()?'<div class="pickLine"><strong>'+esc(x.name)+'</strong>'+btn(x.off?'重新套用':'卸下','toggle:'+q)+'</div>':''
 const intro=title?'<div class="skillBrief" role="region" aria-label="'+t+'介紹">'+title+training.slot(t,x.name,i)+'</div>':'<div class="emptyIntro">尚未裝備<small>選擇'+t+'後即可查看效果。</small>'+training.slot(t,x.name,i)+'</div>'
 return intro+(t==='內功'&&x.name.trim()?innerEdit(q+'.gem',x.gem||gem(x.name),x.off):'')+'<div class="compactMove"><div class="row">'+training.shortcut(t,i,x.name)+((t==='內功'||t==='特質')&&training.named(t,x.name)?sojPics.header(t,training.named(t,x.name).n):'')+'</div>'+fold('手動輸入'+t,field(q+'.name',t+'名稱',t+'庫','placeholder="自訂名稱"'),'name93'+t+i)+(x.gem?'<p>'+x.gem.lv+' 級 · '+(active(x.gem)-1)+' 格可用</p>'+btn('解除副詞條','detach:'+q):'')+(t==='內功'&&!x.mods.length?'':fold('屬性變化（'+x.mods.length+'）',mods(q+'.mods'),'mod'+q))+'</div>'
}
function loadout(w,t){
 if(w==='hero'&&['特質','內功'].includes(t))return fold(t+'　·　'+path('hero.load.'+t).filter(equipped).length+' / '+d.hero.load[t].length,cellGrid(t),'hero'+t)
 if(t==='裝備')return w==='hero'?workshopView():equipmentList(w)
 let p=w+'.load.'+t
 let rows=path(p).map((x,i)=>{let q=p+'.'+i,n=(t==='武蘊'?'武韻':t)+' '+(i+1)
 return '<div class="strip" id="slot'+w+t+i+'">'+field(q+'.name',n,t+'庫','placeholder="選擇或自行輸入"')+(w==='hero'&&x.name.trim()?btn(x.off?'重新套用':'卸下','toggle:'+q)+(x.off?'　<small>未套用</small>':''):'')+(x.gem?'<p>'+x.gem.lv+' 級 · '+active(x.gem)+' 條副詞條</p>'+btn('解除副詞條','detach:'+q):'')+fold('屬性變化（'+x.mods.length+'）',mods(q+'.mods'),'mod'+q)+ '</div>'}).join('')
 return fold((t==='武蘊'?'武韻':t)+'　·　'+path(p).length+' 格','<p>'+(w==='hero'?'選擇或填寫名稱，再於「屬性變化」填入實際詞條。卸下會保留詞條，清空名稱即停止套用。換名稱時請核對本格詞條。':'只填尚未計入面板的差值。')+'</p><div class="two">'+rows+'</div>'+(t==='特質'||t==='武蘊'?btn('＋ 新增欄位','item:'+p):''),w+t)
}
const healing=()=>d.hero.job==='素問'&&d.hero.suMode==='素心'
function heroLabel(){return esc(d.hero.job)+(d.hero.job==='素問'?'・'+d.hero.suMode:d.hero.job==='鐵衣'?'・'+esc(d.hero.stance):'')}
const dreamForms=[
 {name:'百裂千擊',label:'一般',rate:608.652,damage:281155,time:2.15,cd:5.82},
 {name:'百裂千擊·連擊',label:'連擊',rate:412.764,damage:190668,time:1.26,cd:5.82},
 {name:'剎那',label:'本招',rate:180,damage:83148,cd:7.76},
 {name:'剎那·刃反',label:'刃反',rate:360,monster:720},
 {name:'月輪',label:'月起',rate:86.25,damage:39842,cd:13.58,hint:'第一段 · 鎖魂 3 層，浮空約 1.8 秒。'},
 {name:'月輪·漫天',label:'漫天',rate:331.2,damage:152992,hint:'第二段 · 鎖魂 2 層，追擊約 1.2 秒。請填實際追擊次數。'},
 {name:'荊軻現匕',label:'一般',level:53,rate:273.9,cd:5.82,hint:'一般與連擊共用冷卻。'},
 {name:'荊軻現匕·連擊',label:'連擊',level:53,rate:273.9,cd:5.82,hint:'連擊加快出招，傷害倍率不變。'},
 {name:'荊軻三現',label:'荊軻三現',level:53,rate:135.3,hits:3,hint:'影攝魂後觸發。填三連斬的次數，每次共 405.9%，不可由無盡·滅的影子模仿。'},
 {name:'荊軻·影絕',label:'影絕',level:60,rate:420,monster:840,cd:7.76,hint:'兩段各 60% ＋ 流血 300%，對怪物另加 100%。'},
 {name:'碎影',label:'連斬',rate:132,hint:'逆、鱗、斬合計 132%，破空改為 158.4%。'},
 {name:'碎影·斬',label:'斬',rate:49.5,hint:'第三次斬改為 75.9%。'},
 {name:'碧血丹青',label:'整招',rate:673.2,cd:17.46,hint:'消耗全部無盡刃，倍率為整招合計。'},
 {name:'夢隱',label:'解控',rate:0,cd:17.46,hint:'非傷害招式。'},
 {name:ruinNames[0],label:'突進',rate:276,cd:18,hint:'對怪物額外 +215%，重置百裂千擊冷卻。'},
 {name:ruinNames[1],label:'突進',rate:276,cd:17.5,hint:'對怪物額外 +200%，終結另列。'},
 {name:'無盡·絕',label:'首次拔刀',rate:180.25194},
 {name:'無盡·閃',label:'位移',rate:0},
 {name:'影攝魂',label:'召喚',rate:150,cd:10},
 {name:'影攝魂·遁',label:'影遁',rate:0,cd:4},
 {name:'入夢之光',label:'首擊',rate:165,cd:14.55,hint:'首擊 165%，另有 5 秒持續傷害合計 346.5%，可在資料庫倍率切換，勿逐秒重複套用。'},
 {name:'流星追月',label:'本招',rate:150,cd:14.55,hint:'檔案倍率 150%。'},
 {name:'追魂',label:'斬擊',rate:240,hint:'一次斬擊 240%，收刀另為 480%。'}
]
function dreamForm(name){return d.hero.job==='碎夢'&&dreamForms.find(v=>v.name===name)}
function dreamParams(v,arena=false){
 const rate=arena?v.rate:(v.monster||v.rate)
 return {mode:'手填倍率',rate,elem:rate,flat:0,hits:v.hits||1}
}
function dreamRate(v,r=v.rate){return r+'%'+(v.hits?' × '+v.hits:'')}
function dreamOptions(name,p){
 const v=dreamForm(name)
 if(!v)return ''
 const arena=p==='duel',r=dreamParams(v,arena).rate
 return '<div class="tabs">'+btn('套用'+v.label+' '+dreamRate(v,r),'dream:'+dreamForms.indexOf(v)+':'+p)+(!arena&&v.cd?btn('套用倍率與冷卻 '+v.cd+' 秒','dreamCD:'+dreamForms.indexOf(v)+':'+p):'')+'</div><small>'+'截圖參考 '+(v.level||53)+' 級化境 · '+(v.hits?'每段 '+v.rate+'%，共 '+v.hits+' 段':'整招一次')+(isDagger(name)?'，53 級與 60 級顯示倍率同為 274%。':'，攻擊與元素暫用相同倍率。')+(v.hint||(v.monster?'只計額外斬擊，請依實際觸發試算。':v.time?'施放 '+v.time+' 秒。':'封脈 3 秒，無敵 0.6 秒。'))+'</small>'
}
function dreamBook(){
 if(d.hero.job!=='碎夢')return ''
 const row=i=>{
  const v=dreamForms[i],r=v.monster||v.rate
  const exists=d.hero.skills.some(m=>m.name===v.name)
  return '<div class="stageResult"><strong>'+v.label+'　'+dreamRate(v,r)+'</strong>　'+(v.damage?'面板 '+fmt(v.damage)+(v.time?'　施放 '+v.time+' 秒':''):v.monster?'對玩家 '+v.rate+'% · 對怪物 '+v.monster+'%':v.hits?'三段共 405.9%':'')+(stages41.has(v.name)?'':'<div class="tabs">'+btn(exists?'查看已攜帶的'+v.name:'加入'+v.name,'dreamAdd:'+i)+'</div>')+'</div>'
 }
 return fold('碎夢流派技能　·　53／60 級化境','<p>面板傷害供對照，攻擊與元素暫用相同倍率。荊軻三現分 3 段，其餘依各列倍率計一次。新增後請填次數或選擇冷卻間隔。進階、化境與武蘊效果不另疊加。</p><div class="two"><div class="strip"><h3>百裂千擊　·　53 級　·　5.82 秒</h3><small>持續 · 弱控 · 半徑 3 扇形</small>'+row(0)+row(1)+'<p>向前揮砍，命中獲得 1 個無盡刃。極意期間施放額外格擋 +350。一般與連擊共用同一招，混用時請分配次數，勿同時按滿冷卻。</p><p>逐風 · 傷害 +10%　穿雲 · 傷害 +6%</p><p>武蘊「涯夢」解鎖後，首領克制 +15%、多一段攻擊、技能傷害 +20%。可移動施放，對移動目標傷害加深 5%。期間首領抵禦 +20%，持續觸發一夢千一。</p></div><div class="strip"><h3>剎那　·　53 級　·　7.76 秒</h3><small>群體 · 無敵 · 反擊 · 半徑 4 圓形</small>'+row(2)+row(3)+'<p>突進繞圈返回原地，聚攏敵人，命中獲得 1 個無盡刃。封脈 3 秒、無敵 0.6 秒、反擊 1～3 秒。</p><p>白駒 · 無敵時間 +20%。刃反 · 施放後 8 秒內以無敵避開攻擊時，追加一次本招 200% 的斬擊，對怪物翻倍。僅填實際觸發次數。</p><p>回斬 1 級 · 改為朝目標圓形斬擊，可用燕迴風調整位置。鎖魂印記在 8 秒內隨流派技能命中追加傷害，派生燕迴風途經鎖定敵人時結算所有層數。倍率待補。</p></div>'+
 '<div class="strip"><h3>月輪　·　53 級　·　13.58 秒</h3><small>單體 · 強控 · 位移 · 距離 14 · 外功金傷害</small>'+row(4)+row(5)+
 '<p>月起標記目標，獲得 1 個無盡刃並施加 3 層鎖魂，浮空約 1.8 秒。漫天額外施放距離 +7，瞬移追擊約 1.2 秒，再加 2 層鎖魂。兩段共 417.45%，漫天屬於月輪的追擊。</p>'+
 '<p>狩獵 · 刀光命中使目標受到傷害加深 5%，持續 6 秒。除蕩 · 7 秒內後續 3 次攻擊附加碎盾，上限為目標最大氣血的 15%，影碎盾衰減 30%。</p>'+
 '<p>月佑 · 使用漫天時內外功格擋各 +305。月影 · 施放時若遭強控，自動後跳解控。以上條件效果不加入常駐面板。</p></div>'+
 '<div class="strip"><h3>荊軻現匕　·　截圖 53 級　·　5.82 秒</h3><small>爆發 · 位移 · 試算採用設定等級</small>'+row(6)+row(7)+row(8)+
 '<p>命中獲得 1 個無盡刃，對當前鎖定目標結算所有鎖魂層數。連擊加快出招。施展影攝魂後可觸發三連斬，無盡·滅的影子無法模仿。連擊與三現皆屬於荊軻現匕。</p>'+
 '<p>逐風 · 傷害 +10%。刺秦 1 級 · 傷害 +15%，若斬擊未擊殺玩家，一定時間內下次使用傷害 +50%。鎖魂終結與條件增傷未另計。</p>'+
 '<p>精通 · 全職業氣血上限 +1,600、攻擊 +30，無須裝配。空裝已含，不重複計入。技能請填未含打造的基礎等級，項鍊加級自動套用，指定技能增傷依打造選項另計。</p></div></div>','dreamBook')
}
function useDream(act,i,p){
 const v=dreamForms[i]
 if(!v||d.hero.job!=='碎夢')return
 if(act==='dreamAdd'){
  if(stages41.has(v.name))return
  let n=d.hero.skills.findIndex(m=>m.name===v.name)
  if(n<0&&isBlade(v.name))n=d.hero.skills.findIndex(s=>isBlade(s.name))
  if(n<0){
   n=d.hero.skills.findIndex((m,i)=>i>=3&&!equipped(m))
   if(n<0)return alert('下排已滿，請先卸下一招。')
   d.hero.skills[n]={...timing,mods:[],...move(v.name),...dreamParams(v)}
  }
  openCell.技能=n
  render();save()
  $('moves').open=true
  document.querySelector('[data-path="hero.skills.'+n+'.count"]')?.focus()
  return
 }
 const m=path(p)
 if(m.name!==v.name)return
 if(act==='dreamCD')m.interval=v.cd
 Object.assign(m,dreamParams(v,p==='duel'))
 if(p==='duel')d.manual[manualKey(m.name)]={...m}
 else if(d.group==='攜帶技能'&&m===selected()&&!d.manual[manualKey(m.name)])Object.assign(d.duel,dreamParams(v,true))
 render();save()
}
function raidOptions(){
 const more='<div class="tabs">'+btn('載入圖 5 碎夢範例','template')+btn('改用本職技能組','class')+'</div>'+dreamBook()+'<p>手填次數均分於 240 秒。填入間隔後依間隔推算，新增技能請核對倍率。</p>'
 return fold('副本技能設定與範例',skillNotes()+more,'skillSetup')
}
let specialIndex=-1
function specialPanel(){
 const list=specialsFor(d.hero.job)
 return fold('特殊技能　·　無需裝配'+(list.length?'（'+list.length+'）':''),'<div id="specialBody">'+specialBody()+'</div>','specialMoves')
}
function bloodControls(){
 const n=d.hero.blades
 return '<div class="bloodControls">'+field('hero.blades','施放時的無盡刃',[0,1,2,3,4,5])+'<small>傷害 +'+(n*5)+'% · '+(n===5?'滿刃可施放':'僅敵人氣血低於 30% 時可施放')+'</small></div>'
}
function specialBody(){
 const list=specialsFor(d.hero.job),v=list[specialIndex]
 if(!list.length)return '<p>'+esc(d.hero.job)+'的特殊技能資料待補。</p>'
 const buttons=list.map((s,i)=>'<button class="loadCell" data-act="special:'+i+'" aria-pressed="'+(specialIndex===i)+'"><i class="round">'+(sojPics.get('技能',s.name,d.hero.job)||'<img alt="" src="'+slotArt[s.art]+'">')+(s.level?'<b>'+skillLevel(s.name)+'</b>':'')+'</i><small>'+s.name+'</small></button>').join('')
 const board='<div class="cellBlock"><div class="loadBoard"><div class="loadRow specialRow">'+buttons+'</div></div></div>'
 if(!v)return board
 const extra=d.hero.procs.map((m,i)=>specialOf(d.hero.job,m.name)===v?field('hero.procs.'+i+'.count',m.name+' · 副本次數'):'').join('')
 return board+window.showSuiyuanAtlas.equippedIntro(v,-2)+levelPicker(v.name)+'<div data-skill-state="" data-special="'+v.name+'">'+skillStatus(v.name)+'</div>'+(v.name==='碧血丹青'?bloodControls()+'<small>副本請填符合條件的施放次數。整招按 673.2% 計一次，忽視減傷按目標百分比減傷降低兩成估算。</small>':'')+(v.name==='夢隱'?'':extra)
}
function allLevels63(){
 const val=unified63(),c=d.hero.workshop['necklace'+d.hero.job]
 const art=necklaceArts[d.hero.job]?.find(a=>a.name===c?.name)
 return '<div class="all63"><label for="allLevel63">統一技能等級</label><input id="allLevel63" type="number" min="1" step="1" inputmode="numeric" placeholder="逐招" value="'+(val||'')+'"><small>本家固定 2 階。所有技能共用基礎等級，打造另加。清空可恢復逐招設定。</small>'+(art?'<strong>'+art.name+' · '+art.skill+'及分支 ＋'+craftLevel63(art.skill)+' 級</strong>':'')+'</div>'
}
function tileLevel63(n){
 const plus=craftLevel63(n)
 return '<span class="tier63'+(plus?' up63':'')+'">'+skillLevel(n)+' 級'+(plus?'（含打造 +'+plus+'）':'')+'</span>'
}
function audit64(){
 if(d.hero.job!=='碎夢')return ''
 return '<details class="growth62" id="audit64"><summary>碎夢 · 截圖與檔案倍率對照</summary><small>同階比對傷害倍率，差值為檔案減截圖，單位是百分點。編號後為倍率欄序號。技能名稱另依段數與效果核對。</small>'+fileValues.table(['招式','編號 · 欄','截圖','檔案','差值'],[["碎影·逆", "911000 · 1", "33.0%", "33.0%", "0"], ["碎影·鱗", "911000 · 2", "49.0%", "49.5%", "+0.5"], ["碎影·斬", "911000 · 3", "49.0%", "49.5%", "+0.5"], ["碎影·破空", "911000 · 4", "76.0%", "75.9%", "-0.1"], ["百裂千擊", "911040 · 1", "609.0%", "608.652%", "-0.348"], ["百裂千擊·連擊", "911040 · 2", "413.0%", "412.764%", "-0.236"], ["荊軻現匕", "911060 · 1", "274.0%", "273.9%", "-0.1"], ["荊軻現匕·連擊", "911060 · 2", "274.0%", "273.9%", "-0.1"], ["荊軻三現·每刀", "911060 · 3", "135.0%", "135.3%", "+0.3"], ["剎那", "911080 · 1", "180.0%", "180.0%", "0"], ["月輪·月起", "911100 · 1", "86.0%", "86.25%", "+0.25"], ["月輪·漫天", "911100 · 2", "331.0%", "331.2%", "+0.2"], ["無盡·滅", "911120 · 1", "276.0%", "276.0%", "0"], ["無盡·絕·一", "911160 · 1", "180.0%", "180.25194%", "+0.25194"], ["無盡·絕·二", "911160 · 2", "267.0%", "266.79246%", "-0.20754"], ["無盡·絕·三", "911160 · 3", "327.0%", "326.81814%", "-0.18186"], ["影攝魂", "911180 · 1", "150.0%", "150.0%", "0"], ["流星追月", "911220 · 1", "150.0%", "150.0%", "0"], ["碧血丹青", "911240 · 1", "673.0%", "673.2%", "+0.2"], ["追魂·斬擊", "911310 · 1", "240.0%", "240.0%", "0"], ["追魂·收刀", "911310 · 3", "480.0%", "480.0%", "0"], ["入夢之光", "911330 · 1", "165.0%", "165.0%", "0"], ["入夢之光·持續", "911330 · 5", "347.0%", "346.5%", "-0.5"], ["無盡·寂滅", "911600 · 1", "276.0%", "276.0%", "0"], ["寂滅·終結低", "911600 · 7", "420.0%", "420.0%", "0"], ["寂滅·終結高", "911600 · 8", "660.0%", "660.0%", "0"], ["影絕·一", "911620 · 1", "60.0%", "60.0%", "0"], ["影絕·二", "911620 · 2", "60.0%", "60.0%", "0"], ["影絕·流血", "911620 · 3", "300.0%", "300.0%", "0"]])+'<p>碎影一般三段合計 132%，破空取代末段時為 158.4%。荊軻三現三刀共 405.9%。</p><small>影絕的 911620 為候選。荊軻三現另與 911063 相符。百裂千擊與寂滅有同倍率的其他編號。來源為 Android12 技能算式表與攻擊元素完整係數。</small></details>'
}
function rotation(){return allLevels63()+'<div class="row"><small>點選欄位，再點技能即可裝備並查看介紹</small>'+btn('從圖鑑選招','chooseDB')+'</div>'+cellGrid('技能')+(d.hero.job==='碎夢'?compare65(skillLevel('荊軻·影絕')):'')+audit64()+directory62()}
function ruinChoices(m,i){
 const second=ruinIndex(m.name)===1,ready=ruinReady()
 const buttons=ruinNames.map((name,j)=>'<button data-act="ruin:'+i+':'+j+'" aria-pressed="'+(name===m.name)+'" '+(j&&!ready?'disabled':'')+'>'+(sojPics.get('技能',name,d.hero.job)||'<img alt="" src="'+slotArt[skillArt[name]]+'">')+name+(j&&!ready?' 🔒':'')+'</button>').join('')
 const stats=[['起手傷害','276%'],['怪物額外傷害',second?'+200%':'+215%'],['影存在時間',second?'3.5／4.5 秒':'4.5 秒'],['自身減傷',second?'30% · 2 秒':'30% · 3 秒']]
 if(second)stats.push(['二段終結','420%～660%'],['命中怪物減冷卻','4／7 秒'],['遠距離傷害衰減','30%（怪物除外）'])
 else stats.push(['進階 · 驚鴻','霸體 1.5 秒'],['化境精通','內外防禦 +120、命中 +24'])
 const inherit=second?[30,33,36,39,42]:[15,19,23,27,30]
 return '<div class="branchPair">'+buttons+'</div><div class="moveBrief"><b>爆發 · 無敵 · 召喚　'+(second?'17.5':'18')+' 秒</b><p>'+goldSkills('衝向目標，召喚 3 個影，重置百裂千擊冷卻。'+(second?'對非建築怪物另重置荊軻現匕與荊軻·影絕。':''))+'</p>'+stats.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')+'<p>消耗全部無盡刃 · 影繼承屬性</p><div class="ruinRates">'+inherit.map((n,j)=>'<span>'+(j+1)+' 刃<br><b>'+n+'%</b></span>').join('')+'</div><p>'+goldSkills('影可模仿百裂千擊、荊軻現匕、荊軻·影絕、月輪。')+'</p><small>'+(second?'二段消耗所有影，存在越久，終結傷害越高。對非建築怪物，影縮短 1 秒。對怪物追蹤更強且不衰減。':'精通全職業免裝配，沿用空裝面板。')+'</small></div>'
}
function ruinReport(a,t,pve,m){
 if(m.name!==ruinNames[1]||!ruinReady())return ''
 const end=rate=>hit(a,t,pve,{...move(m.name),rate,elem:rate}).avg
 const lo=end(420),hi=end(660)
 return '<p>寂滅 · 二段終結 '+fmt(lo)+'～'+fmt(hi)+(pve?'':'<br>遠距離 '+fmt(lo*.7)+'～'+fmt(hi*.7))+'<br><small>每次終結另估，未併入總傷害。影模仿與重置冷卻未自動增加次數。</small></p>'
}
function bladeChoices(m,i){
 const ready=shadowReady(),shadow=m.name==='荊軻·影絕'
 const choices=['荊軻現匕','荊軻·影絕'].map((name,j)=>'<button data-act="branch:'+i+':'+j+'" aria-pressed="'+(shadow===!!j)+'" '+(j&&!ready?'disabled':'')+'>'+(sojPics.get('技能',name,d.hero.job)||'<img alt="" src="'+slotArt[skillArt[name]]+'">')+name+(j&&!ready?' 🔒':'')+'</button>').join('')
 return '<div class="branchPair">'+choices+'</div><div class="moveBrief">'+(shadow?
 '<b>爆發 · 重創　7.76 秒</b><p>向前斬擊，造成範圍傷害。對怪物額外 +100%。</p><div>兩段斬擊<b>各 60.0%</b></div><div>流血 4 秒<b>300.0%</b></div><div>重創 6 秒<b>70%</b></div><small>11 秒內不重複重創。玩家或影子消失時移除流血。完整命中 420.0%，對怪物 840.0%。</small><p>刺秦 1 級 · 傷害 +15%，對半血以下玩家提升至 +30%。未斬殺玩家時，限時內下次傷害 +50%。</p>':
 '<b>爆發 · 位移　5.82 秒</b><div>一般／連擊<b>273.9%／273.9%</b></div><div>荊軻三現<b>135.3% × 3</b></div><small>逐風 · 傷害 +10%。化境精通 · 氣血上限 +1,600、攻擊 +30，免裝配。</small>')+'</div>'+(!shadow&&m.mode!=='圖 5 參照'?'<div data-dagger-panel="'+i+'">'+daggerSummary(total(),m)+'</div>':'')
}
function charged(name){return d.hero.job==='碎夢'&&(name==='無盡·絕'||name==='無盡·閃')}
function chargeBrief(name){
 if(d.hero.job==='碎夢'&&name==='入夢之光')return '<div class="moveBrief"><div>群體／強化<b>冷卻 14.25 秒</b></div><p>圓形範圍半徑 10，對命中目標附加 5 秒持續傷害。</p><small>截圖未列傷害倍率，請在試算時手動填入。</small></div>'
 if(!charged(name))return ''
 const slash=name==='無盡·絕'
 return '<div class="moveBrief"><div>'+(slash?'群體／遠程<b>冷卻 0 秒':'單體／強化／位移<b>冷卻 0.2 秒')+'</b></div><div>充能 '+(slash?'7 秒／次 · 上限 3 次':'6 秒／次 · 上限 2 次')+'<b>每次千一 −2 秒</b></div>'+
 (slash?'<div class="ruinRates" style="grid-template-columns:repeat(3,1fr)">'+drawRates.map((v,i)=>'<span>第 '+(i+1)+' 次拔刀<br><b>'+v+'%</b></span>').join('')+'</div><p>對目標區域造成傷害，命中獲得 1 個無盡刃。鎖魂視為特殊的無盡·絕傷害。</p><small>進階 · 逐風 +10%　化境 · 穿雲 +6%<br>試算合計增傷 16%，攻擊與元素採相同倍率。</small>':
 '<p>向指定方向衝刺，戰鬥中獲得 1 個無盡刃。<br><b>逐夢</b>　5 秒內移速 +35%，連擊不中斷。每疾跑 2 秒提升一夢千一層數，最高至「夢」。</p><div>自身減傷<b>20% ／ 5 秒，出招後移除</b></div><p><b>進階 · 歸雲</b>　自身移速 +10%，目標移速 −20%，持續 0.5 秒。<br><b>化境 · 疾風</b>　移速提升的持續時間 +20%。</p>')+'</div>'
}
function veilBrief(){
 return '<div class="moveBrief"><div>持續 · 格擋 · 僅對玩家生效<b>冷卻 3.88 秒</b></div>'+
 '<div>影遁上限<b>15 秒 · 每秒消耗 15 點極意</b></div>'+
 '<div>格擋比例<b>50%</b></div><div>流派抵禦<b>45%</b></div><div>遠程抗性<b>40%</b></div><div>輕功回復速度<b>+100%</b></div>'+
 '<p>再次施放可切換虛實。影遁期間無法攻擊，主動施放技能會解除影遁。<b>流派抵禦與遠程抗性</b>在解除後保留 2 秒。</p>'+
 '<p><b>疾風</b>　裝配後極意增長 +1 點／秒，不會自動進入極意狀態。極意較低時關閉影遁，回復 10 點極意。</p>'+
 '<p><b>斬縛</b>　使用時解除自身定身。<br><b>無盡</b>　影遁中受擊可獲得無盡刃，最短間隔 1 秒。</p></div>'
}
let veilSeconds=5
function veilReport(){
 return '<section><h3>影遁 · 極意消耗</h3><label>維持時間<select id="veilSeconds">'+array(15,i=>'<option value="'+(i+1)+'" '+(i+1===veilSeconds?'selected':'')+'>'+(i+1)+' 秒</option>').join('')+'</select></label>'+
 '<div class="two">'+metric('消耗極意',veilSeconds*15+' 點')+metric('抵禦與遠抗結束','第 '+(veilSeconds+2)+' 秒')+'</div><p>從開啟影遁起算。消耗不扣除自然增長或低極意關閉時的回復。影遁無直接傷害，防護效果不計入常駐面板。</p></section>'
}
function soulBrief(n,i){
 if(!isSoul(n))return ''
 const ready=soulTalent(2),mirror=soulTalent(3)
 const pair=i===undefined?'':'<div class="branchPair">'+soulNames.map((name,j)=>'<button data-act="soul:'+i+':'+j+'" aria-pressed="'+(n===name)+'" '+(j&&!ready?'disabled':'')+'>'+(sojPics.get('技能',name,d.hero.job)||'<img alt="" src="'+slotArt[skillArt[name]]+'">')+name+(j&&!ready?' 🔒':'')+'</button>').join('')+'</div>'
 if(n===soulNames[1])return pair+veilBrief()
 const preview=!ready?fold('預覽影攝魂·遁（未解鎖）',veilBrief()+skillStatus(soulNames[1]),'veilPreview'):''
 const p=orbitData()
 return pair+preview+'<div class="moveBrief"><div>持續 · 召喚 · 重創<b>冷卻 0.97 秒</b></div><p>在 14 距離內的單體目標處召喚 1 個影，生成時對周圍敵人造成傷害並附加重創。</p><div>召喚傷害<b>150%</b></div><div>重創<b>35% ／ 5 秒</b></div><div>影繼承屬性<b>'+(mirror?'65% · 反照':'45%')+'</b></div><div>影存在時間<b>'+(mirror?'戰鬥中持續至戰鬥結束':'22 秒')+'</b></div><p><b>可模仿</b>　'+goldSkills('碎影、百裂千擊、荊軻現匕、荊軻三現、荊軻·影絕、月輪、無盡·絕')+'</p><small>千擊 · 冷卻 −2 秒。<br>精通 · 破盾 +60、內外氣盾 +120。全職業免裝配，沿用基礎面板。</small></div>'+
 [['極影協襲',p.lv===2,2,'施放後殘影同步行動，傷害 +5%、減傷 20%。優先由無盡·滅或無盡·寂滅觸發。'],['影刃',p.ranks.中03,1,'影造成的流派技能傷害 +4%。']].map(([k,on,lv,desc])=>'<div class="skillState '+(on?'lit':'locked')+'"><div><b>✧ '+k+'</b><span>'+(on?'已啟用':'未啟用')+' · '+lv+' 級</span></div><p>'+desc+'</p></div>').join('')
}
function soulReport(a,t,pve,m){
 if(m.name!==soulNames[0]||d.hero.job!=='碎夢')return ''
 const pct=a.通用進階?.[3]?65:45,blade=!!orbitData().ranks.中03
 const shadow={...a}
 for(const k of ['最小攻擊','最大攻擊','元素攻擊'])shadow[k]*=pct/100
 const preview=(name,drawIndex=0)=>{
  const v=dreamForm(name)
  return fmt(hit(shadow,t,pve,{...move(name),...dreamParams(v,!pve),drawIndex},d.calc,false).avg*(blade?1.04:1))
 }
 return fold('影模仿 · 單次期望傷害','<div class="moveBrief">'+['碎影','百裂千擊','荊軻現匕','荊軻三現','荊軻·影絕','月輪','無盡·絕'].map(n=>'<div>'+n+(n==='月輪'?'（月起）':'')+'<b>'+(n==='無盡·絕'?[0,1,2].map(i=>preview(n,i)).join(' ／ '):preview(n))+'</b></div>').join('')+'<small>推估基礎傷害不隨繼承比例縮放。僅將攻擊與元素攻擊按 '+pct+'% 繼承，其他屬性沿用角色面板。'+(blade?'已計影刃 +4%。':'')+'無盡·絕依拔刀順序列出。模仿次數與極影覆蓋率未知，未併入總傷害。</small></div>','soulCopy')
}
function skillEditor(raw,i){
 const p='hero.skills.'+i,m=liveBranch(raw),has=equipped(m),v=dreamForm(m.name)
 const blade=d.hero.job==='碎夢'&&['荊軻現匕','荊軻·影絕'].includes(m.name)
 const info=soulBrief(m.name,i)+(isSoul(m.name)&&raw!==m?'<small>遁未解鎖，暫用影攝魂。</small>':'')||chargeBrief(m.name)|| (isRuin(m.name)?ruinChoices(m,i)+(raw!==m?'<small>寂滅尚未解鎖，暫用無盡·滅。點選滅可固定此分支。</small>':''):blade?bladeChoices(m,i)+(raw!==m?'<small>影絕尚未解鎖，暫用現匕試算。點選現匕可固定此分支。</small>':''):v?'<div class="moveBrief">'+v.label+' · '+dreamRate(v,v.rate)+(v.cd?' ／ '+v.cd+' 秒':'')+'</div>':'')
 const advanced=has&&isSoul(m.name)?(m.name===soulNames[0]?field(p+'.count','副本召喚次數')+(raw===m?btn('套用 10 秒間隔','dreamCD:'+dreamForms.indexOf(v)+':'+p):'')+conditions(p,i)+'<small>只計召喚傷害，影模仿另列。</small>':''):has&&charged(m.name)?(m.name==='無盡·絕'?field(p+'.count','副本拔刀總次數')+conditions(p,i)+'<small>每拔刀一次算一次，依序循環。千一與回響增加的次數請一併填入。</small>':'<small>位移不造成直接傷害。</small>')+fold('常駐屬性加成（'+m.mods.length+'）',mods(p+'.mods'),'passive'+i):has&&isRuin(m.name)?field(p+'.count','副本次數')+conditions(p,i)+'<small>依起手倍率試算，施放次數請包含實際冷卻縮減。</small>':has&&raw===m?field(p+'.count','副本次數')+field(p+'.kind','歸類',['自身','輔助'])+(m.ref?field(p+'.mode','計算方式',['圖 5 參照','手填倍率']):'')+dreamOptions(m.name,p)+(m.mode==='圖 5 參照'?'<small>原表 '+m.ref+' 萬，參照次數 '+m.baseCount+'</small>':params(p))+fold('常駐屬性加成（'+m.mods.length+'）',mods(p+'.mods'),'passive'+i)+conditions(p,i):''
 const intro=has?window.showSuiyuanAtlas.equippedIntro(m,i):'<div class="emptyIntro">尚未裝備<small>點選左側技能，這裡會顯示招式介紹。</small></div>'
 return intro+'<div class="compactMove">'+(has?window.showSuiyuanAtlas.picker(m,p):'')+(has&&!borrowed(m.name)?fold('技能細節與試算資料',info+window.showSuiyuanAtlas.extra38(m.name)+mobile10.skill(mobile10.match(d.hero.job,m.name),window.showSuiyuanAtlas.native67(m.name))+'<div data-skill-state="'+i+'">'+skillStatus(m.name)+'</div>','skillMore38'+i):'')+fold(has?'進階設定':'自訂技能',advanced+(has?customSkill(i):customSkill(i).replace('<details><summary>自訂技能</summary>','').replace('</details>','')),'moveOptions'+i)+'</div>'
}
function params(p){return '<div class="two">'+field(p+'.rate','攻擊倍率 %')+field(p+'.flat','固定傷害')+field(p+'.elem','元素倍率 %')+field(p+'.hits','每次段數')+'</div>'}
function settings(){return fold('試算公式與可調參數',fitSettings()+'<p>非官方估算。命中率＝100%＋（命中－格擋）÷ 命中常數。會心率＝正會心差 ÷（正會心差＋會心常數）。兩者另加詞條百分點並限制在 0～100%。</p><p>攻擊段使用職業平均攻擊 × 倍率＋固定傷害，扣除破盾後的剩餘氣盾。元素段使用元素攻擊 × 元素倍率。兩段分別乘以常數 ÷（常數＋破防或忽抗後的剩餘防禦或抗性）。</p><p>木樁用首領克制及怪物克制百分比，競技用流派克制與抵禦。點數乘區＝（常數＋克制）÷（常數＋抵禦），技能增強與技能減免點數同理。增傷百分比相加，減傷百分比另行加總，兩者相乘。會心傷害扣除會心防禦後最低 100%。期望＝命中率 ×（普通傷害＋會心率 × 會心額外傷害）× 段數。</p><p>未計入控制、技巧、怪物克制點數、怪物抵禦、技能冷卻衝突和實際觸發時序。五維只計額外配點或詞條，依 215 點實測比例估算。百分比填 5 代表 5%。</p>'+group('calc',['防禦常數','抗性常數','克制常數','會心常數','命中常數','技能常數','競技倍率'])+'<small>競技倍率以百分比輸入，預設 100。</small>','math')}
function ring(n,x){return '<div class="ring" style="--p:'+(100*x)+'%"><div>'+pct(x)+'<small>'+n+'</small></div></div>'}
const duration=240
const lifeAt=s=>100*(duration-Math.max(0,Math.min(duration,s)))/duration
function casts(m,a=total()){
 const interval=m.interval*(1-(schoolMove(m)?a['流派技能冷卻縮減%']||0:0)/100)
 const auto=m.interval>0,first=auto?Math.max(0,m.first):0
 const before=t=>auto?Math.max(0,Math.ceil((t-first)/Math.max(.001,interval)-1e-9)):Math.ceil(t*Math.max(0,Math.trunc(m.count))/duration)
 const count=before(duration)
 let affected=0,firstAffected=0
 if(m.hpBonus&&m.hpWhen!=='停用'){
  for(let sec=0;sec<duration;sec++){
   const hp=lifeAt(sec),limit=m.hpLimit
   const on={'低於':hp<limit,'不高於':hp<=limit,'高於':hp>limit,'不低於':hp>=limit}
   if(on[m.hpWhen]===true){if(!affected)firstAffected=before(sec);affected+=before(sec+1)-before(sec)}
  }
 }
 return charged(m.name)&&m.name==='無盡·絕'?{count,affected,firstAffected}:{count,affected}
}
function conditions(p,i){
 if(path(p).name==='其餘傷害'&&path(p).ref)return ''
 return fold('施放間隔與血量條件','<div class="two">'+field(p+'.interval','間隔秒數（0 為手填）')+field(p+'.first','首次施放秒數（自動）')+field(p+'.hpWhen','木樁氣血',['停用','低於','不高於','高於','不低於'])+field(p+'.hpLimit','氣血門檻 %')+field(p+'.hpBonus','傷害變化 %（可負）')+'</div><p>以施放當秒起始氣血判定整招。增傷 20% 填 20，減傷 20% 填 −20。各招獨立計算，已包含在參照傷害中的效果請勿重複設定。</p>','condition'+i)
}
function effectReport(r){
 return (r.north&&r.north!==1?'<p>本招'+northText(r.north)+'</p>':'')+(r.neck?'<p>項鍊 · 本招傷害 +'+r.neck+'%</p>':'')+(r.shoe?'<p>鞋子 · 首領克制 +'+r.shoe+'%（按副本增傷估算）</p>':'')+(r.bai?'<p>百鍊 · '+r.bai+'（克制百分比估算增傷，抵禦百分比估算減傷）</p>':'')+(r.pierce?'<p>斷義 · 對首領破防 +'+fmt(r.pierce)+'</p>':'')+(r.ignore?'<p>蒼離 · 對首領忽視元素抗性 +'+fmt(r.ignore)+'</p>':'')+(r.arena?'<p>'+r.arena.join('、')+' · 對該目標傷害 +'+5*r.arena.length+'%'+(r.arena.length>1?'（兩項加成按相加估算）':'')+'</p>':'')+(r.lion?'<p>喝彩 · 估算觸發一次，首領克制 +200 按 5 秒覆蓋率計入。</p>':'')+(r.teamResist?'<p>首領抵禦合計 +'+r.teamResist+'%（不影響輸出）</p>':'')+(r.cyclePct?'<p>其他首領克制 +'+percent(r.cyclePct)+'（按副本增傷估算）</p>':'')+(r.converted?'<p>定瀾 · 溢出命中轉為會心 +'+fmt(r.converted)+'</p>':'')+(r.mirror?'<p>藏機 · 以朱顏狀態王熙鳳試算，傷害 +5%</p>':'')
}
