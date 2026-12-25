const tab=Number(document.body.dataset.page)
const paramsPage=new URLSearchParams(location.search)
function visit(i,values={}){
 const target=document.querySelector('nav a[data-page="'+i+'"]')
 if(!target)return
 const url=new URL(target.href)
 url.search=new URLSearchParams(values).toString()
 location.assign(url.href)
}
function oldLinks(){
 if(location.hash==='#android'&&tab!==8)location.replace('mobile.html')
 if(location.hash==='#icons'&&tab!==7)location.replace('icons.html')
 if(['#combat','#wuyun'].includes(location.hash)&&tab!==0)location.replace('index.html'+location.hash)
}
oldLinks()
window.addEventListener('hashchange',oldLinks)
const nav=document.getElementById('nav')
const activeLink=nav.querySelector('[aria-current]')
nav.scrollLeft=Math.max(0,activeLink.offsetLeft-nav.offsetLeft-(nav.clientWidth-activeLink.offsetWidth)/2)
