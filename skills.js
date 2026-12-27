window.formulaRows=Object.create(null)
const pendingRows=new Map()
function loadFormulaRows(id){
 if(!pendingRows.has(id)){
  const request=new Promise((resolve,reject)=>{
   const el=document.createElement('script')
   el.src='fields-'+id+'.js'
   el.onload=()=>window.formulaRows[id]?resolve(window.formulaRows[id]):reject()
   el.onerror=reject
   document.head.append(el)
  })
  pendingRows.set(id,request)
  request.catch(()=>pendingRows.delete(id))
 }
 return pendingRows.get(id)
}
function createSkillPage({data,e,cls,$,catalogueRows,index41,book,choice,filt,btn,byKey,skillRecords,n,lookup,title,rowNote,display,card38,tag,native67,profileHTML,sources,skillNumbers,tier67,table,note,mono,shots,extraGroups,kpis,sign,row67,label,Fval,unlocked,slotFor}){
let group=null,filter='技能名錄',query='',key=null,valid=[],current,md=+data.tests[0][1],pd=+data.tests[0][2];
let atlasMode38=false,previewStance=null
const atlasStance=()=>previewStance||(d.hero.job==='素問'?d.hero.suMode:'素心')
const tabs=()=>['',...data.classes].map(g=>'<button data-sgroup="'+e(g)+'" class="'+(g===group?'active':'')+'">'+e(cls(g)||'全部流派')+'</button>').join('');
function show(){
 if(group===null)group=d.hero.job;
 $('page').innerHTML='<div id="sy23"><section><div class="sintro"><h2>技能圖鑑</h2><small>11 流派　·　'+new Set(catalogueRows.map(index41)).size+' 筆具名招式　·　'+book.filter(x=>!x.guide).length+' 個候選編號</small></div><div id="sgroups" class="sbar">'+tabs()+'</div><div class="scontrol"><input id="ssearch" aria-label="跨流派搜尋" type="search" value="'+e(query)+'" placeholder="跨流派搜尋招式、編號、屬性或效果"><select id="sfilter" aria-label="效果類型">'+choice('','全部效果',!filter)+filt.map(f=>choice(f,f,f===filter)).join('')+'</select><button data-sgroup="">重設</button></div><div class="sbar squick"><button data-named="all">全部具名招式</button><button data-file-filter="已對照檔案">有檔案數值的招式</button><button data-file-filter="檔案數值">逐筆查編號</button><button data-named="hero">我的流派 · '+e(d.hero.job)+'</button><small>快速查看</small>'+btn('caps','全部封頂式',true)+btn(917853,'龍吟 · 攻擊')+btn(912198,'鐵衣 · 固定點數')+btn(911060,'荊軻 · 53 → 54')+btn(918200,'九靈 · 破夢')+btn(919090,'鴻音 · 鹿鳴')+'</div><div class="smobile"><select aria-label="招式清單" id="spick"></select></div><div id="smsg" class="sheadnote"></div></section><div class="sgrid"><aside><div class="srow"><strong>招式目錄</strong><small id="scount"></small></div><div id="slist"></div></aside><div id="sdetail"></div></div><details><summary>資料來源與數值讀法</summary><p>技能數值取自 .117、.135 與保存的解析結果。候選名稱依音效、舊站數字或公告特徵推測。原站的截圖可能與更新後數值不同。攻略摘要供辨識招式，跨版本或外服數值不會套入台服公式。</p><p>等級用於查表，階數取自 GetSkillOrder。三階表示 0、1、2 階，各分支可能共用其他編號的階數。比例欄從 1.6% 變成 1.7% 時，差值是 0.1 個百分點。第 1 級沒有前一級對照。封頂是單項公式停止增加的位置，實際可學等級另受伺服器及技能資料表限制。</p><p>候選數值包含主招、子招與變體。分類不明項目可能是非玩家技能。查表缺值不等於零。百分比、點數、進階欄、召喚物與不同分支均不直接相加。本圖鑑不會更動角色面板、原有木樁或技能配置。</p></details></div>';
 const root=$('sy23');
 root.onclick=ev=>{ev.stopPropagation();if(training.action(ev))return;const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.suPreview){
  previewStance=b.dataset.suPreview
  const other=skillPacks.素問.counterparts[current?.n]
  const n=suBasic(current?.n)?skillPacks.素問.basicAttack[previewStance]:other?linkedName(stanceAllows('素問',current.n,previewStance)?current.n:other):null
  key=n?lookup('素問',n)?.k:null
  query='';sync();return
 }
 if(b.dataset.fileFilter){group=query='';filter=b.dataset.fileFilter;key=null;sync();return}
 if(b.dataset.named){group=b.dataset.named==='hero'?d.hero.job:'';filter='技能名錄';query='';key=null;sync();return}
 if(b.dataset.related){const x=byKey.get(b.dataset.related);if(x){group=x.g;key=x.k;filter='技能名錄';query='';sync();$('sdetail').scrollIntoView({block:'start'})}return}
 if(b.dataset.trial){trial(current);return}
 if(b.dataset.equip){equip(current);return}
 if(b.hasAttribute('data-shift')){const box=b.closest('[data-level-name]');changeLevel(box,base63(box.dataset.levelName)+Number(b.dataset.shift));return}
 if(b.hasAttribute('data-sgroup')){group=b.dataset.sgroup;filter=group&&filter==='技能名錄'&&group!=='語音代碼'&&group!=='未定類別'&&group!=='共用特質'?filter:'';query='';key=null;sync();return}
 if(b.dataset.skey){const kk=b.dataset.skey;if(kk==='caps'){group='';filter='可算至封頂';query='';key=911521;sync()}else{const x=byKey.get(kk);if(x){group=x.g;key=x.k;filter=query='';sync()}}return}
 if(b.dataset.sitem){atlasMode38=false;key=byKey.get(b.dataset.sitem).k;select();if($('sdetail').getBoundingClientRect().top<65)$('sdetail').scrollIntoView();return}
 if(b.dataset.herodef){const a=total();md=Math.floor(a.內功防禦);pd=Math.floor(a.外功防禦);$('smd').value=md;$('spd').value=pd;defcalc();return}
 if(b.dataset.spreset){const a=data.tests[+b.dataset.spreset];md=+a[1];pd=+a[2];$('smd').value=md;$('spd').value=pd;defcalc()}
 if(b.dataset.scalc){const j=+b.dataset.scalc;gapForm(j)}
 };
 root.onchange=ev=>{ev.stopPropagation();const a=ev.target;
 if(a.closest('[data-level-name]')){changeLevel(a.closest('[data-level-name]'),a.valueAsNumber);return}
 if(a.id==='sfilter'){filter=a.value;key=null;if(['已對照檔案','檔案數值','狀態修正','登場對照','偷師','群俠介面','群俠出場','語音待核','可算至封頂','分段固定值','實測差值'].includes(filter)){group=query=''}sync()}
 if(a.id==='spick'&&a.value){key=byKey.get(a.value).k;select()}

 };
 root.oninput=ev=>{ev.stopPropagation();const a=ev.target;if(a.id==='ssearch'){query=a.value;group='';filter='';key=null;sync()}
 if(a.id==='smd'||a.id==='spd'){md=$('smd').value;pd=$('spd').value;defcalc()}
 if(a.dataset?.sgap!=null)gapcalc(+a.dataset.sgap)
 };
 sync()
}
function sync(){
 $('sgroups').innerHTML=tabs()+(group==='素問'?'<div class="stance" role="group" aria-label="素問圖鑑姿態">'+['天問','素心'].map(m=>'<button type="button" data-su-preview="'+m+'" aria-pressed="'+(atlasStance()===m)+'">'+m+'</button>').join('')+'</div>':'');$('sfilter').value=filter;if($('ssearch').value!==query)$('ssearch').value=query;
 let term=commonName(query.trim()).replace(/[・．]/g,'·').toLowerCase();
 if(/^(清風·?華[筵庭]|清風垂露|華[庭筵])$/.test(term))term=linkedName('清風垂露')
 if(/^(星落花海|星海·?天隕|天隕|916105)$/.test(term)&&(!group||group==='素問'))term=linkedName('星落花海')
 if(/^(約定(·?聚霓)?|聚霓)$/.test(term))term=linkedName('約定')
 valid=book.filter(x=>currentLinked(x.cat||x.g,x.n)&&stanceAllows(x.cat||x.g,x.n,atlasStance())&&(!group||x.g===group)&&(!filter||(filter==='可算至封頂'?x.t?.cap||x.k===912198:filter==='具名介紹'?x.n&&x.a:filter==='有名稱'?x.n&&!x.code:x.tags.includes(filter)))&&(!term||[x.n,x.g,x.k,x.a,x.b,x.hint,x.cat,...(fileValues.source[x.k]?.hero||[]).map(r=>r[0]),...(fileValues.source[x.k]?.mods||[]).map(r=>r[0]),...(x.profile||[]).slice(0,3),...(x.routes||[]).flat(),x.t?.attr,x.t?.title,x.t?.lookup,...x.tags,...(x.cat?Object.values(skillRecords[x.n]||{}):[]),...x.fields.map(f=>f[6]),...x.static.flat()].join(' ').toLowerCase().includes(term)));
 if(['翩飛舞絛','916562','916011'].includes(term)&&atlasStance()==='天問'&&(!group||group==='素問')&&!filter)valid=[lookup('素問',term==='916011'?'翩飛':'翩飛·舞絛')]
 if(['江月遺光','916540','916040'].includes(term)&&atlasStance()==='天問'&&(!group||group==='素問')&&!filter)valid=[lookup('素問',term==='916040'?'江月見重山':'江月·遺光')]
 if(['落花引風遊','916537','916050'].includes(term)&&atlasStance()==='天問'&&(!group||group==='素問')&&!filter)valid=[lookup('素問',term==='916050'?'落花舞風輕':'落花·引風遊')]
 if(['916001','916006','916020','916065'].includes(term)&&(!group||group==='素問')&&!filter){
  const n={916001:'飄絮',916006:'點絳',916020:'花間',916065:'靈犀'}[term]
  valid=stanceAllows('素問',n,atlasStance())?[lookup('素問',n)]:[]
 }
 if(linkedBase(term))valid=valid.filter(x=>x.n===term)
 const score=x=>term&&x.n===term?-1:x.cat?(x.src==='語音'?3:x.guide?1:0):x.guide?4:x.t?.cap||x.k===912198?0:x.n?1:x.fields.length?2:x.trait?3:5;
 if(['技能名錄','已對照檔案','有數值紀錄','數值待核','爆發','控制','位移','解控','減傷','護盾','召喚','武蘊','分支','舊版','待核'].includes(filter))valid=valid.filter(x=>catalogueRows.includes(x));
 valid=[...new Set(valid.map(index41).filter(Boolean))]
 const exactBai=Object.keys(skillCatalogue.百家).find(n=>n===term&&baiVersions(n))
 if(!key&&term==='希聲')key=lookup('百家','天魔嘯·希聲')?.k
 if(!key&&term==='伶音')key=lookup('百家','善惡斷·伶音')?.k
 if(exactBai&&!key)key=lookup('百家',term==='善惡斷'?baiBase(term):exactBai)?.k
 if(!key&&['影絕','荊軻·影絕','911620'].includes(term)){
  const branch=lookup('碎夢','荊軻·影絕')
  if(branch&&valid.includes(index41(branch)))key=branch.k
 }
 const requested=byKey.get(String(key))
 if(!key&&['舞絛','翩飛·舞絛','翩飛舞絛','916562'].includes(term))key=lookup('素問','翩飛·舞絛')?.k
 if(!key&&['遺光','江月·遺光','江月遺光','916540'].includes(term))key=lookup('素問','江月·遺光')?.k
 if(!key&&['引風遊','落花·引風遊','落花引風遊','916537'].includes(term))key=lookup('素問','落花·引風遊')?.k
 if(requested&&!baiVersions(requested.n)&&!['荊軻·影絕','翩飛·舞絛','江月·遺光','落花·引風遊'].includes(requested.n))key=index41(requested)?.k
 if(['月輪','荊軻','荊軻現匕','剎那','入夢之光','斬滅'].includes(term)&&valid.some(x=>x.n===(term==='荊軻'?'荊軻現匕':term==='斬滅'?'一夢千一':term)))valid=valid.filter(x=>x.n===(term==='荊軻'?'荊軻現匕':term==='斬滅'?'一夢千一':term))
 valid.sort((a,b)=>score(a)-score(b)||Number(a.k)-Number(b.k));
 if(!valid.includes(index41(byKey.get(String(key)))))key=valid[0]?.k;
 const guide=valid.filter(x=>x.guide).length,other=valid.length-guide;
 $('smsg').textContent=(group?cls(group):'跨流派')+'　'+other+' 個候選編號　·　'+guide+' 筆未配對名稱或代碼　｜　本家技能固定套用 2 階。';
 $('scount').textContent=valid.length+' 筆';$('slist').scrollTop=0;select();
 const sel=$('slist').querySelector('[aria-pressed=true]');if(sel&&sel.offsetTop>$('slist').clientHeight)$('slist').scrollTop=sel.offsetTop-72
}
function select(){
 current=byKey.get(String(key));const top=$('slist').scrollTop;
 $('slist').innerHTML=valid.map(x=>'<button class="sitem" data-sitem="'+x.k+'" aria-pressed="'+(x===index41(current))+'"><span class="smark">'+(sojPics.skill(x)||e(x.n?x.n[0]:x.trait?'質':x.g[0]))+'</span><span>'+e(title(x))+(x.cat?'':'<small>'+e((x.profile?x.profile[0].split(' ')[0]+' · ':'')+rowNote(x)+' · '+(group?(x.t?.cap?'封頂 '+x.t.cap+' 級':x.guide?cls(x.g):x.fields.length+' 欄'):cls(x.g)))+'</small>')+'</span></button>').join('');
 $('slist').scrollTop=top;$('spick').innerHTML=valid.map(x=>choice(x.k,cls(x.g)+' ／ '+display(x),x===index41(current))).join('')||choice('','查無相符項目');
 detail()
}
function detail(){
 const x=current;if(!x){$('sdetail').innerHTML='<section>沒有符合的技能。可以清除篩選，或改用六位編號查詢。</section>';return}
 if(x.trait){
  const cards=training.atlas(x)
  if(cards){$('sdetail').innerHTML=cards;return}
 }
 if(x.fieldFile!=null){
  const dest=$('sdetail')
  dest.innerHTML='<section role="status">載入技能 '+e(x.k)+' 的原始欄位…</section>'
  loadFormulaRows(x.fieldFile).then(rows=>{
   x.fields=rows[x.k]
   delete x.fieldFile
   if(x===current&&dest.isConnected)detail()
  },()=>{
   if(current!==x)return
   dest.innerHTML='<section><button type="button" data-retry>重新載入原始欄位</button></section>'
   dest.querySelector('button').onclick=detail
  })
  return
 }
 const native=skillPacks[x.cat]?.nativeCards?.[x.n]
 if(native){
  const growth=x.cat===d.hero.job?levelPicker(x.n):nativeGrowth(x.n,native,unified63()??native.refLevel,false)
  $('sdetail').innerHTML=card38(x.n,-1,x,'',atlasMode38)+actions(x)+'<section>'+growth+'</section>'+
   '<details><summary>進階資料與來源</summary>'+skillNumbers(x)+'</details>'
  return
 }
 const special=specialOf(x.cat,x.n)
 if(special?.displayOnly&&special.name===x.n){
  const growth=special.noLevel?'':x.cat===d.hero.job?levelPicker(x.n):healGrowth(special)
  $('sdetail').innerHTML=card38(x.n,-1,x,'',atlasMode38)+actions(x)+
   (growth?'<section>'+growth+'</section>':'')+
   '<details><summary>進階資料與來源</summary>'+skillNumbers(x)+'</details>'
  return
 }
 if(['百家','育寵'].includes(x.cat)&&skillRecords[x.n]?.bai){
  $('sdetail').innerHTML=card38(x.n,-1,x,'',atlasMode38)+actions(x)+'<details><summary>進階資料與來源</summary>'+skillNumbers(x)+'</details><section><h3>目前角色 · '+e(x.cat)+'</h3>'+levelPicker(x.n)+'</section>'
  return
 }
 if(x.cat&&borrowed(x.n)){
  $('sdetail').innerHTML=card38(x.n,-1,x,'',atlasMode38)+actions(x)+'<section><h3>潛學・'+e(x.cat)+'</h3>'+levelPicker(x.n)+'</section>'
  return
 }
 let html='<section class="sheadd"><div class="sheadnote">'+e(cls(x.g))+'　／　'+(x.guide?'名稱資料 · 編號待配對':x.k+'　·　'+e(x.state))+'</div><div class="srow"><div class="pcHeading"><h2>'+e(title(x))+'</h2>'+sojPics.atlas(x)+'</div><small>'+(x.guide?'未連結數值':x.n?'候選名稱':'正式名稱待核')+'</small></div><div>'+(x.cat?'':x.tags.filter(z=>z!=='有名稱').map(tag).join(''))+'</div>';
 const full=x.s==='檔'&&!x.t?'檔案摘要':'招式介紹';
 if(!x.trait)html+=mobile10.skill(x.guide?mobile10.match(x.g,x.n):x.k,native67(x));
 if(x.profile)html+=profileHTML(x);else { html+='<div class="spara"><em>'+full+'</em>'+e(x.a)+'</div>'+(x.b?'<div class="spara"><em>'+(x.s==='檔'&&!x.n&&!x.t?'可核算效果':'效果與條件')+'</em>'+e(x.b)+'</div>':'')+sources(x.s);}
 if(x.cat)html+=skillNumbers(x)
 else html+=fileValues.block(x.k,'',tier67(x))
 if(x.w||x.e||x.u)html+='<small>'+e([x.w,x.e,x.u].filter(Boolean).join('　·　'))+'</small>';
 if(x.routes)html+='<details><summary>取得與出場紀錄（'+x.routes.length+'）</summary>'+table(['來源','流派','索引'],x.routes.map(r=>r.map(e)))+'</details>';
 if(x.guide&&!x.code&&!skillRecords[x.n]?.ids)html+=note('此招尚缺可核對的編號，沒有套用其他招式的數字。');
 if(x.ev.length)html+='<details style="margin:10px 0 0"><summary>同號資源線索</summary>'+x.ev.map(mono).join('')+'</details>';
 html+='</section>';
 if(!x.cat&&x.g==='碎夢'&&shots[x.n]){
 const [alt,desc,effect]=shots[x.n],other=alt&&book.find(y=>y.g===x.g&&y.n===alt);
 html+='<section><h3>遊戲截圖對照</h3><p>'+e(desc)+'</p><p>'+e(effect)+'</p>'+(other?'<button data-skey="'+other.k+'">查看同招分支 · '+e(alt)+'</button>':'')+'</section>'
 }
 if(x.cat)html=card38(x.n,-1,x,'',atlasMode38)+actions(x)+'<details><summary>進階資料與來源</summary>'+html+'</details>';
 if(x.cat&&!specialOf(x.cat,x.n)?.noLevel&&(x.g===d.hero.job||extraGroups[x.cat])){
 html+='<section><h3>目前角色 · '+e(x.g)+'</h3>'+levelPicker(x.n);
 if(x.k===911060){
 const a=total(),m={...move(x.n),rate:273.9,elem:273.9};
 html+=kpis([['外功均攻',fmt((a.最小攻擊+a.最大攻擊)/2)],['金攻擊',fmt(elementBase(a,'金攻擊'))]])+daggerSummary(a,m)+note('此處沿用角色試算設定。下方採用本家 2 階係數，與截圖校正分開顯示。')
 }
 html+='</section>'
 }
 if(x.t)html+=growth(x);
 if(x.k===911060){
  html+='<section><h3>53 級截圖 · 單次傷害收益</h3>'+kpis([['外功均攻 +100','約 +273.9'],['金攻擊 +100','約 +273.9']])+'<p>主擊與連擊檔案倍率均為 273.9%，荊軻三現每次 135.3%。本次截圖冷卻為 5.82 秒。均攻增加 680 時面板增加 1862，金攻增加 420 時面板增加 1150。其他屬性也有變動，這是面板估算，未計目標防禦或抗性。</p></section>';
  html+='<section><h3>技能升級　／　同面板對照</h3>'+kpis([['53 級面板','52367'],['54 級面板','52591'],['增加量','+224']])+'<p>外功均攻 9901、金攻擊 5194 相同。能確認這一級的面板差值，仍無法把增量拆成基礎項與倍率。</p>'+table(['等級','均攻','金攻','面板','比前級'],data.measure.map(r=>[r[2],r[3],r[4],r[5],sign(r[6])]))+note('本表保留實測紀錄。等級模型的每級理論增量為 81.6 × 2.739，約 223.50 點。')+'</section>';
 }
 if(x.static.length||x.cond.length)html+='<section><h3>屬性與觸發條件</h3>'+(x.static.length?table(['分組','效果','數值'],x.static.map(r=>[e(r[0])+' '+r[1],e(r[2])+' <small>'+e(r[3])+'</small>',e(r[4])])):'')+x.cond.map(mono).join('')+'<small>分組與條件須分開判讀。常數僅表示檔案中該項的設定值。</small></section>';
 if(x.fields.length){
  const ff=x.fields,hasN=ff.some(f=>f[7].includes('N[')),pct=ff.some(f=>f[7].includes('N[')&&f[3]==='百分點'),other=ff.some(f=>f[7].includes('N[')&&f[3]!=='百分點');
  if(!x.t||hasN){
   html+='<section><h3>等級會改變哪個欄位？</h3><p>'+(hasN?'同階下，'+(pct&&other?'百分比和其他數值欄位':pct?'百分比欄位':'非百分比欄位')+'會讀取 N 表。每級的 N 原值尚缺，不能假設每級都成長。':'此批說明欄未見逐級 N 表輸入。固定面板與分支後，表列的純常數不隨等級改變。其他效果仍待核。')+'</p>';
   if(hasN)html+='<small>通常以 '+x.k+' × 100 ＋ 有效等級查表。ΔN 是下級減本級，轉接欄須另查來源。技能上限待核。</small>';
   html+='</section>'
  }
  const tier=tier67(x),lin=ff.map((f,i)=>[f,i]).filter(([f])=>row67(f,x));
  if(lin.length)html+='<section><h3>第 '+tier+' 階　／　攻擊與元素</h3>'+table(['欄位','均攻 +100','元素 +100'],lin.map(([f,i])=>{let r=row67(f,current);return [e(label(f))+(f[2]==='通用分支'?'':'<br><small>'+e(f[2])+'</small>'),r[1]+' '+sign(100*r[3]),r[2]+' '+sign(100*r[4])]}))+'<small>單獨比較最終取整前的變化。均攻為最小與最大攻擊的平均值向下取整。請勿把不同說明欄加總。</small></section>';
  html+='<section><h3>逐欄數值　／　'+ff.length+' 欄</h3><small>採用第 '+tier+' 階及各階共用值。部分欄位的單位或用途尚未確認。</small>'+ff.map(fieldHTML).join('')+'</section>'
 }
 $('sdetail').innerHTML=html;if(x.k===912198)defcalc()
}
function ladder(rows,unit,du){
 const cap=rows.at(-1)[1],last=rows.at(-1)[0];
 return kpis([['起始值',n(rows[0][1])+unit],['首次封頂',last+' 級'],['封頂值',n(cap)+unit]])+table(['等級','本級總值','較前級增加'],rows.map(([lv,v,d])=>[lv+' 級',n(v)+unit+'<span class="sprog"><i style="width:'+(cap?Math.min(100,Math.abs(v/cap*100)):0)+'%"></i></span>','<span class="sval">'+(d==null?'—':sign(d)+' '+du)+'</span>']),true)
}
function growth(x){
 const t=x.t;let h='<section><h3>'+e(t.title)+'　／　'+e(t.mode)+'</h3>'+mono([t.attr,t.rule].filter(Boolean).join(' = ')||t.extra);
 if(t.cap)h+=ladder(t.levels,'%','百分點')+'<small>第 1 級為起始值。封頂後此比例不再增加，實際可學等級另受上限表限制。</small>';
 if(x.k===912198){
  h+='<div class="sbar"><button data-herodef="1">帶入目前角色防禦</button>'+data.tests.map((a,i)=>'<button data-spreset="'+i+'">'+e(a[0])+'</button>').join('')+'</div><div class="scol" style="margin:10px 0"><label>內功防禦<input type="number" min="0" step="1" id="smd" value="'+e(md)+'"></label><label>外功防禦<input type="number" min="0" step="1" id="spd" value="'+e(pd)+'"></label></div><small>預設採舊站滿裝防禦範例，只用於展示公式。可切換空裝或自行輸入防禦值。</small><div id="sdt"></div>';
 }
 if(t.lookup)h+=note('固定項仍需查表。R = Replace_Formula[L]['+t.lookup+']。'+t.extra+'。'+(t.cap?'百分比封頂後，這一項是否繼續成長仍待確認。':'尚無完整逐級列。'));
 if(t.lookup&&t.cap)h+='<details style="margin-top:10px"><summary>逐級固定值查表位置</summary>'+table(['等級','讀取位置','本級值','增量'],t.levels.map(([lv])=>[lv,'['+lv+']['+e(t.lookup)+']','待補','—']))+'<small>表名為 Replace_Formula。此處只列至比例封頂，固定項實際上限待核。</small></details>';
 if(t.other)h+=mono(t.other);
 return h+'<small>函式來源　.117 ／ '+t.offset+'</small></section>'
}
function defcalc(){
 const x=$('sdt');if(!x)return;
 if([md,pd].some(v=>v===''||!Number.isSafeInteger(+v)||+v<0)){x.innerHTML=note('請輸入兩個非負整數。');return}
 const limit=Math.floor((+md + +pd)/4000),cap=Math.max(1,Math.ceil(2.5*limit));
 if(cap>5000){x.innerHTML=note('此組輸入的理論封頂為第 '+cap+' 級、'+100*limit+' 點。請以遊戲內防禦值查看完整列。');return}
 const val=l=>100*Math.min(limit,Math.floor(l/2.5));
 x.innerHTML=(limit===0?note('兩防合計未滿 4000，這個分支的可用上限為 0 點。'):'')+ladder(Array.from({length:cap},(_,i)=>[i+1,val(i+1),i?val(i+1)-val(i):null]),' 點','點')
}
function activecoef(f){return f[11][String(tier67(current))]||f[11]['一致']||[]}
function fieldHTML(f,i){
 const l=row67(f,current),c=activecoef(f);
 const unit=f[3]==='百分點'?'百分點':'原式差值';
 let h='<div class="sfields"><div>'+e(label(f))+'<br><small>'+e(f[2])+'</small></div><div class="sx"><strong>'+Fval(f)+'</strong> '+tag(f[3])+(f[5]?tag('讀取階數 '+f[5]):'')+(f[8]?tag('轉接'):'');
 if(l)h+=mono(l[5]);
 if(c.length)h+='<div class="sdelta">升級差值 = '+c.map(([x,v])=>n(v)+' × Δ'+e(x)).join(' ＋ ')+'（'+unit+'）</div><button style="margin:6px 0" data-scalc="'+i+'">試算兩級差值</button><div id="sgap'+i+'"></div>';
 if(!c.length&&f[7].includes('N['))h+='<small>　含查表或取整條件，須分別代入兩級的完整數字。</small>';
 return h+'<details><summary>查看原式與資料位置</summary>'+mono(f[7])+'<small>'+e(f[0])+' · '+e(f[12])+' · .135 輸出偏移 '+f[9]+'</small></details></div></div>'
}
function gapForm(i){
 const dest=$('sgap'+i);if(dest.innerHTML){dest.innerHTML='';return}
 const c=activecoef(current.fields[i]);dest.innerHTML=table(['參數','本級值','下級值'],c.map(([x,v],j)=>[e(x),...['a','b'].map(p=>'<input type="number" step="any" placeholder="待填" aria-label="'+e(x)+(p==='a'?'本級':'下級')+'" id="sg'+i+p+j+'" data-sgap="'+i+'">')]))+'<div id="sans'+i+'" class="sdelta"></div>';gapcalc(i)
}
function gapcalc(i){
 const f=current.fields[i],c=activecoef(f);let v=0;
 for(let j=0;j<c.length;j++){
  const a=$('sg'+i+'a'+j).value,b=$('sg'+i+'b'+j).value;
  if(!a||!b||!Number.isFinite(+a)||!Number.isFinite(+b)){$('sans'+i).textContent='請填各級對應的 N 原值。未知值不會補成 0。';return}
  v+=(+b- +a)*c[j][1]
 }
 $('sans'+i).textContent='固定面板及第 '+tier67(current)+' 階，這一欄增加 '+sign(v)+(f[3]==='百分點'?' 個百分點':'（取整前）')
}
show.myList=()=>{group=d.hero.job;filter='技能名錄';query='';key=null}
function sourceGroup(x){
 return ({百家:'江湖與百家',絕技:'群俠與絕技',群俠:'群俠與絕技'})[x.cat]||x.cat
}
function actions(x){
 const required=skillPacks[x.cat]?.stances?.[x.n]
 if(x.cat==='素問'&&isQingfeng(x.n)&&d.hero.job!=='素問')return '<section><small>此處顯示素問本家。其他流派請在攜帶技能選擇潛學清風垂露。</small></section>'
 if(x.cat==='素問'&&suBasic(x.n)){
  const trial=x.n==='飄絮'&&d.hero.job==='素問'&&stanceAllows(x.cat,x.n)?'<button data-trial="1">競技木樁試算</button>':''
  return '<section><h3>素問 · 特殊技能</h3><small>'+required+'限定，無需裝配。切換姿態時共用等級。</small>'+trial+'</section>'
 }
 if(specialOf(x.cat,x.n)?.displayOnly)return '<section><h3>'+e(x.cat)+' · 特殊技能</h3><small>'+(required?required+'限定':'雙姿態共用')+'，無需裝配。</small></section>'
 if(required&&!stanceAllows(x.cat,x.n))return '<section><small>'+required+'限定，請先在角色面板切換至'+required+'姿態。</small></section>'
 const slot=slotFor(x),ready=unlocked(x.n),already=slot>=0&&equipped(d.hero.skills[slot]),switching=already&&liveBranch(d.hero.skills[slot]).name!==x.n
 let msg=!classAllowed(x.n,d.hero.job)?(nativeOnly54.has(x.n)?nativeOnly54.get(x.n)+'本家技能':ultimateOwners.get(x.n)+'本家絕技')+'，僅限該流派裝配與試算。':oldSoul(x.n)?'舊版分支，僅保留資料。':!ready?'須先解鎖對應武韻。':x.cat==='鴻音'?'鴻音空裝面板待補，可沿用目前角色面板試算。':x.cat==='探索'?'探索招式僅供查閱與單招試算。':slot<0?'目前角色沒有相容空格，請檢查流派、技能類型或已裝分支。':switching?'切換已攜帶的技能分支，保留原技能格。':'只使用相容的空格，已攜帶的技能會直接開啟。'
 return '<section><h3>'+e(x.cat)+' · '+e(x.n)+'</h3><div class="sbar">'+(slot>=0?'<button data-equip="1">'+(switching?'切換分支':already?'查看已攜帶技能':'加入攜帶技能')+'</button>':'')+(ready?'<button data-trial="1">競技木樁試算</button>':'')+'</div><small>'+msg+'</small></section>'
}
function equip(x){
 const i=slotFor(x);if(i<0)return
 const h=d.hero
 if(equipped(h.skills[i])&&liveBranch(h.skills[i]).name!==x.n){
  h.skills[i]=branchMove(liveBranch(h.skills[i]),x.n)
 }else if(!equipped(h.skills[i])){
  h.skills[i]={...blankMove(),...dbMove(x.n,1)}
  if(h.skills.filter(equipped).length===1)resetChoice()
 }
 save()
 visit(0,{cell:'技能',slot:i})
}
function trial(x){
 if(!stanceAllows(x.cat,x.n)||!unlocked(x.n))return
 d.group=sourceGroup(x)
 d.duel={...dbMove(x.n,0,true),...d.manual[manualKey(x.n)]}
 save();visit(2)
}
show.findSkill=(job,name)=>{
 if(job==='素問')name=linkedName(name)
 if(name==='善惡斷')name=baiBase(name)
 const x=lookup(job,name);
 if(x){if(x.cat==='素問')previewStance=skillPacks.素問.stances[name]||null;group=x.g;filter='';query=name;key=x.k}
};
show.refreshPics=select;show.traits=book.filter(x=>x.trait);
show.traitJump=id=>{const x=byKey.get(String(id));if(x){group=x.g;query=String(id);key=x.k;filter='特質'}};

show.variant=(b,n,num)=>{
 atlasMode38=num
 const x=b.dataset.var38?lookup(current.cat,n):current
 if(b.dataset.var38&&x){
  key=x.k
  if(valid.includes(index41(x)))select()
  else {group=x.g;query=filter='';sync()}
  return null
 }
 return x
}
return show
}
function renderPage(){
 window.showSuiyuanAtlas()
}
