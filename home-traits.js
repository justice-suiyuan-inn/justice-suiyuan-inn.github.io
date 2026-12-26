function traitRows(row){
 return row(0,5)+row(5,2)
}
function traitEditor(i){
 const q='hero.load.特質.'+i,x=path(q)
 const changes=fold('屬性變化（'+x.mods.length+'）',mods(q+'.mods'),'mod'+q)
 const talent='<div data-trait-talent="'+esc(x.name)+'">'+skillStatus(x.name)+'</div>'
 return pieceEditor('特質',i,talent,changes)
}
function traitView(){
 return cellGrid('特質')
}
