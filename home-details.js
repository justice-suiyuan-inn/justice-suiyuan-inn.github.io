function statPanel(title,keys){
 const row=(key,name=key.replace('武蘊','武韻').replace('副本進攻能力','進攻能力').replace('氣血回復','氣血回復加成').replace(/%$/,''),tag='div')=>'<'+tag+' class="line"><span>'+name+'<em data-net="'+key+'"></em></span><output data-stat="'+key+'"></output></'+tag+'>'
 const group=(key,name,children)=>'<details class="statGroup" id="stat-'+key+'">'+row(key,name,'summary')+children+'</details>'
 return '<section class="stat"><h3>'+title+'</h3>'+keys.map(k=>{
  const nested=statChildren(k)
  if(!nested.length)return row(k)
  const labels={'外功攻擊區間':'外功攻擊','內功攻擊區間':'內功攻擊','抗外會心':'抗外功會心','抗內會心':'抗內功會心'}
  const reference=k==='元素攻擊'?'<small>各系套用共用加成，再計各自詞條。主欄獨立顯示，沒有單系資料時沿用共用值。</small>'+
   '<details id="elementSample"><summary>碎夢截圖對照（不計入配裝）</summary><p>元素攻擊 12032<br>雷、金、木攻擊 12149<br>火、冰、土、水、風攻擊 11603</p></details>':''
  return group(k,k==='攻擊區間'?'攻擊':k,nested.map(n=>row(n,labels[n])).join('')+reference)
 }).join('')+'</section>'
}
function detailsView(job){
 return '<div class="attrContext">'+job+'</div><div class="stats fullStats">'+statSections(statPanel)+'</div>'
}
