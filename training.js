function createTrainingPage({traitCard,trait,all,val,decorate,tr,related,inner,badge,ir,byId,desc,labels,caption,linked,cycle,cycles,records,clean,special,named,aliases,typeNames}){
 const ranges={'大特質':1,'職業固定':1,'流派特質':1,'賽季特質':1,'江湖特質':1,'閒遊':1}
 const inRange=(x,r)=>!ranges[r]||traitType(x)===r
 const subNav=()=>type!==trait?'':'<div class="twTabs" aria-label="特質分類">'+['全部',...Object.keys(ranges)].map(label=>'<button type="button" data-tw-range="'+label+'">'+label+'</button>').join('')+'</div>'
 let scope='',type=trait,query='',category='',filter='',current=all[0],dest='',selectedLevel=1
 const option=(val,text,pick)=>'<option value="'+esc(val)+'" '+(String(pick)===String(val)?'selected':'')+'>'+esc(text)+'</option>'
 const rulePanel=r=>'<div class="tgRule"><strong>'+esc(r[0]==='初始計算'?'一般效果':'素心覆寫')+'</strong>　<small>'+esc(r[1])+'</small>'+r.slice(2).map((s,i)=>s?'<div><small>'+['基礎','比例參數','額外加成','額外比例','其他'][i]+'</small> '+decorate(val(s))+'</div>':'').join('')+'<details><summary>查看原式</summary>'+r.slice(2).map((s,i)=>s?'<p>'+['基礎','比例參數','額外加成','額外比例','其他'][i]+'</p><code>'+esc(s)+'</code>':'').join('')+'</details></div>'
 function valueBox(x){
  const data=x.t===tr?x:related(x)[0],levels=data?.x?.t?.levels
  if(!levels?.length)return ''
  const level=Math.min(selectedLevel,levels.length),r=levels[level-1]
  return '<div class="tgLevel"><label>參考等級<select id="tgLevel">'+levels.map(l=>option(l[0],l[0]+' 級',level)).join('')+'</select></label><div><small>'+data.id+' · '+esc(data.x.t.title)+'</small><strong>'+r[1]+'%</strong></div><div><small>比例封頂</small><strong>'+levels.length+' 級</strong></div></div>'
 }
 function equip(x){
  if(!all.includes(x)||x.g==='歷代賽季'||x.passive)return ''
  const items=d.hero.load[x.t],ok=i=>x.t!==trait||traitAvailable(d.hero,i,x.n)
  if(x.t===trait&&studyOwner(x.n)===d.hero.job)return '<small>本職不能裝配自己的潛學版，第一格保留給本職專屬大特質。</small>'
  if(x.t===trait&&(Object.values(majorTraits).includes(x.n)||suPinned(x.n)||x.n===majorTraits[d.hero.job]||Object.values(fixedSmall).includes(x.n)))return '<small>職業專屬特質，由對應職業自動裝備。</small>'
  const free=items.findIndex((r,i)=>ok(i)&&!r.name.trim()&&!r.gem&&!r.mods.length)
  const options=items.map((r,i)=>[''+i,(x.t===trait?traitLabel(i):'第 '+(i+1)+' 格')+' · '+(r.name||'空位')]).filter(([i])=>ok(+i))
  if(!options.length&&x.t===trait)return '<small>目前沒有可用的對應格位。</small>'
  if(x.t===inner)options.push(['g0','內功比較 A'],['g1','內功比較 B'])
  const chosen=options.some(r=>r[0]===dest)?dest:free<0?'':String(free)
  return '<div class="tgEquip"><label>帶到<select id="tgDest">'+option('','選擇位置',chosen)+options.map(([v,s])=>option(v,s,chosen)).join('')+'</select></label><button data-tg-apply>'+(x.t===trait?'裝配':'套用名稱')+'</button></div>'+(x.t===trait?'':'<small>套用後請核對面板，只補尚未計入的常駐屬性。</small>')
 }
 function detail(){
  const x=current,box=$('tgDetail')
  if(!x){box.innerHTML='<h3>找不到符合的項目</h3><p>可用名稱、效果或編號搜尋。</p><button data-tg-reset>清除篩選</button>';return}
  if(x.t===trait){
   box.innerHTML=traitCard(x)+equip(x)
   return
  }
  const origin=[...x.ref].map(c=>{const [label,url]=trainingRefs[c];return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+'</a>'}).join('')
  box.innerHTML='<div class="tgTop"><small>'+esc(x.t+'　／　'+x.g)+'</small>'+badge(x)+'</div><div class="pcHeading"><h2>'+esc(x.n)+'</h2>'+((x.t===ir&&byId(inner,x.id).length?sojPics.header(inner,byId(inner,x.id)[0].n):sojPics.header(x.t,x.n,x.g))||(sojPics.idpic(x.id)?sojPics.idpic(x.id,'pcLarge')+'<small>同號候選</small>':''))+'</div><div class="tgTags">'+x.tag.split(' ').map(z=>'<span>'+esc(z)+'</span>').join('')+'</div>'+desc(x)+
    (x.twInner?'':fileValues.training(x,labels))+(caption(x)?'<small>'+esc(caption(x))+'</small>':'')+mobile10.train(x)+'<div id="tgVal">'+valueBox(x)+'</div>'+linked(x)+
    (x.t===tr?'<button data-tg-id="'+x.id+'">查看逐級公式與原始欄位</button>':'')+
    (x.t===ir?x.rr.map(rulePanel).join(''):'')+
    (x.t===cycle?'<div class="tgLinks">'+cycles.filter(r=>r.g===x.g).map(y=>'<button data-tg-link="'+records.indexOf(y)+'" aria-pressed="'+(x===y)+'">'+y.rank+' 階</button>').join('')+'<button data-tg-cycle>前往周天設定</button></div>':'')+
    equip(x)+'<div class="tgRefs">'+origin+((x.ids.length||x.id||x.t===cycle)?'<small>資料庫 23 · '+(x.t===cycle?'五行周天':x.t===trait&&x.ids.includes(961059)?'技能說明':x.t===trait||x.t===tr?'特質屬性':'內功規則')+'</small>':'')+'</div>'
 }
 function sync(){
  const term=clean(query),base=records.filter(x=>x.t===type)
  const rows=base.filter(x=>inRange(x,scope)&&(!category||category===x.g)&&(!filter||filter==='XX'?(filter!== 'XX'||x.a.includes('XX')||x.a.includes('待核')||x.locked||special[x.n]?.includes('XX')||x.rr?.some(r=>r.slice(2).some(s=>val(s).includes('XX')))):filter==='已攜帶'?d.hero.load[x.t]?.some(r=>equipped(r)&&named(x.t,r.name)===x):x.tag.split(' ').includes(filter))&&(!term||clean([x.n,x.g,x.tag,x.a,x.asset,x.metrics?.flat().join(' '),special[x.n],x.ids.join(' '),x.rr?.flat().join(' '),related(x).map(y=>y.n).join(' '),...Object.keys(aliases).filter(a=>aliases[a]===x.n)].join(' ')).includes(term)))
  if(term)rows.sort((a,b)=>Number(clean(b.n).startsWith(term)||named(b.t,term)===b)-Number(clean(a.n).startsWith(term)||named(a.t,term)===a))
  if(!rows.includes(current)||term&&query!==currentQuery){current=rows[0];selectedLevel=1}
  currentQuery=query
  for(const b of document.querySelectorAll('[data-tw-range]'))b.setAttribute('aria-pressed',b.dataset.twRange===(scope||'全部'))
  $('tgCount').textContent=rows.length+' / '+base.length+' 筆'
  $('tgPick').innerHTML=rows.map(x=>option(records.indexOf(x),x.n+' · '+x.g,records.indexOf(current))).join('')||option('','查無結果','')
  const strip=$('twStrip')
  if(strip){
    strip.innerHTML=rows.filter(x=>x.order!=null).map(x=>'<button data-tg-pick="'+records.indexOf(x)+'" aria-label="查看'+esc(x.n)+'" aria-pressed="'+(current===x)+'">'+(sojPics.get(x.t,x.n,x.g)||'<span class="twLock">未解鎖</span>')+'<b>'+esc(x.n)+'</b></button>').join('')
    strip.hidden=!strip.childElementCount
    const focus=strip.querySelector('[aria-pressed=true]')
    if(focus)strip.scrollLeft=focus.offsetLeft-strip.clientWidth/2+focus.offsetWidth/2
  }
  const list=$('tgList'),top=list.scrollTop
  list.innerHTML=rows.map(x=>'<button data-tg-pick="'+records.indexOf(x)+'" aria-pressed="'+(x===current)+'"><i>'+(sojPics.get(x.t,x.n,x.g)||sojPics.idpic(x.id)||esc(x.id?'#':x.n[0]))+'</i><span>'+esc(x.n)+'<small>'+esc(x.g+' · '+x.tag)+(x.t===inner?(/示意圖/.test(sojPics.get(x.t,x.n))?' · 示意':''):'')+'</small></span></button>').join('')
  list.scrollTop=top
  const b=list.querySelector('[aria-pressed=true]')
  if(b&&(b.offsetTop<top||b.offsetTop+b.offsetHeight>top+list.clientHeight))list.scrollTop=b.offsetTop-30
  detail()
 }
 let currentQuery=''
 function open(){
  const base=records.filter(x=>x.t===type)
  $('page').innerHTML='<div id="trainingPage"><section><div class="tgTop"><h2>特質與內功</h2>'+(type===trait?'':'<small>XX 代表未確認的數值，XX% 代表未確認的比例。</small>')+'</div><div class="tgBar">'+typeNames.filter(n=>n!==tr&&(n!==ir||type!==trait)).map(n=>'<button data-tg-type="'+n+'" aria-pressed="'+(type===n)+'">'+n+' <small>'+records.filter(x=>x.t===n).length+'</small></button>').join('')+'</div><div class="tgSearch"><input id="tgSearch" type="search" aria-label="搜尋特質與內功" placeholder="搜尋名稱或效果" value="'+esc(query)+'"><select id="tgCategory" aria-label="分類">'+option('','全部分類',category)+unique(base.map(x=>x.g)).map(g=>option(g,g,category)).join('')+'</select><select id="tgFilter" aria-label="篩選效果">'+option('','全部效果',filter)+option('XX','含未知數值',filter)+([inner,trait].includes(type)?option('已攜帶','已攜帶',filter):'')+unique(base.flatMap(x=>x.tag.split(' '))).filter(s=>!/^\d+$/.test(s)).map(z=>option(z,z,filter)).join('')+'</select><button data-tg-reset>重設</button></div></section><div class="tgGrid"><section><div class="tgTop"><strong>'+type+'目錄</strong><small id="tgCount"></small></div>'+subNav()+'<select aria-label="選擇項目" id="tgPick"></select>'+(type===trait?'<div id="twStrip"></div>':'')+'<div id="tgList"></div></section><section id="tgDetail"></section></div></div>'
  $('tgSearch').oninput=e=>{query=e.target.value;sync()}
  $('tgCategory').onchange=e=>{category=e.target.value;sync()}
  $('tgFilter').onchange=e=>{filter=e.target.value;sync()}
  $('tgPick').onchange=e=>pick(e.target.value)
  $('tgDetail').onchange=e=>{if(e.target.id==='tgLevel'){selectedLevel=+e.target.value;$('tgVal').innerHTML=valueBox(current)}if(e.target.id==='tgDest')dest=e.target.value}
  sync()
 }
 function pick(k){current=records[k];selectedLevel=1;sync()}
 function go(t,x,slot=''){scope='';type=t;dest=slot;current=x;filter=category=query='';selectedLevel=1;chooseTab(6)}
 function toSlot(t,i){
  visit(0,{cell:t,slot:i})
 }
 function applyName(){
  const x=current,s=$('tgDest').value
  if(!s)return $('tgDest').focus()
  if(x.t===inner&&s.startsWith('g')){const i=+s[1];d.gems[i].name=x.n;save();visit(3,{gem:i});return}
  const i=Number(s),items=d.hero.load[x.t],old=items[i]
  if(!old||x.t===trait&&!traitAvailable(d.hero,i,x.n))return
  if(named(x.t,old.name)!==x){
   if((old.name.trim()||old.gem||old.mods.length)&&!confirm('要換成「'+x.n+'」嗎？第 '+(i+1)+' 格的原名稱與詞條將被取代。'))return
   items[i]=item(x.n)
  }else old.off=false
  save();toSlot(x.t,i)
 }
 function action(e){
  const b=e.target.closest('button');if(!b)return false
  const a=b.dataset
  if(a.twRange){scope=a.twRange==='全部'?'':a.twRange;category=filter=query=currentQuery='';current=null;selectedLevel=1;open()}
  else if(a.tgOpen){const [t,i]=a.tgOpen.split(':'),v=i.startsWith('g')?d.gems[+i[1]]:d.hero.load[t][+i];go(t,named(t,v.name),i)}
  else if(a.tgType)go(a.tgType,null,a.tgType===type?dest:'')
  else if(a.tgPick)pick(a.tgPick)
  else if(a.tgLink){const x=records[a.tgLink];go(x.t,x,x.t===type?dest:'')}
  else if(a.tgId)visit(5,{trait:a.tgId})
  else if('tgReset' in a)go(type,null,dest)
  else if('tgApply' in a)applyName()
  else if('tgCycle' in a)visit(0,{cycle:current.g})
  else return false
  return true
 }

 function start(){
  const item=records[Number(paramsPage.get('record')??-1)]
  const t=item?.t||paramsPage.get('type')
  if(typeNames.includes(t)&&t!==tr){
   type=t;dest=paramsPage.get('dest')||''
   current=item||named(t,paramsPage.get('name'))||null
  }
 }
 start()
 return {open,action,refreshPics:sync}
}
function renderPage(){training.open()}
