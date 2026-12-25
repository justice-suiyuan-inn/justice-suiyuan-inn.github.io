function traitRows(row){
 return row(0,5)+row(5,2)
}
function traitEditor(i){
 const q='hero.load.特質.'+i,x=path(q)
 const changes=fold('屬性變化（'+x.mods.length+'）',mods(q+'.mods'),'mod'+q)
 return pieceEditor('特質',i,'',changes)
}
function traitView(){
 return cellGrid('特質')
}
