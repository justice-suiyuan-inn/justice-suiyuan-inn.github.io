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
function overview(){
 const attack=attackKey(d.hero.job)
 function block(title,keys){
  return '<div class="briefBlock"><div class="briefGrid">'+split(keys).map(k=>'<div class="line"><span>'+({氣血上限:'氣血',忽視元素抗性:'忽視抗性'}[k]||k)+'<em></em></span><output data-stat="'+k+'"></output></div>').join('')+'</div><h3>'+title+'</h3></div>'
 }
 return '<section class="brief">'+block('基礎',attack==='內功攻擊'?'氣血上限 氣海 力量 根骨 身法 耐力':'氣血上限 力量 氣海 根骨 身法 耐力')+block(attack,attack+' 破防 元素攻擊 忽視元素抗性 命中 會心 '+(healing()?'治療強度':'首領克制')+' 流派克制')+block('防禦','外功防禦 內功防禦 外功格擋 內功格擋 抗外會心 抗內會心 元素抗性 流派抵禦')+'</section>'
}
function mainView(job){
 return '<div class="stats overview"><section class="armory">'+job+'<div class="score">總評 <b id="rating"></b></div>'+diamonds()+'<p>點選部位選擇裝備</p></section>'+overview()+'</div>'
}
