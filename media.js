// 只為畫面附近的圖示載入對應圖組，已關閉的區塊不會提早下載。
(()=>{
 const loaded=new Set()
 function load(node){
  const name=node.dataset.art
  if(loaded.has(name)||!/^(compass|portraits-\d+|equipment-\d+)$/.test(name))return
  loaded.add(name)
  const link=document.createElement('link')
  link.rel='stylesheet'
  link.href=name+'.css'
  link.onerror=()=>{loaded.delete(name);link.remove()}
  document.head.append(link)
 }
 const observer=window.IntersectionObserver&&new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){load(e.target);observer.unobserve(e.target)}
 },{rootMargin:'180px'})
 function scan(node,added){
  if(node.nodeType!==1)return
  function handle(el){
   if(!added)observer?.unobserve(el)
   else if(!observer)load(el)
   else if(!loaded.has(el.dataset.art))observer.observe(el)
  }
  if(node.matches('[data-art]'))handle(node)
  node.querySelectorAll('[data-art]').forEach(handle)
 }
 new MutationObserver(changes=>{
  for(const c of changes){
   c.removedNodes.forEach(n=>scan(n,false))
   c.addedNodes.forEach(n=>scan(n,true))
  }
 }).observe(document.body,{childList:true,subtree:true})
 scan(document.body,true)
})()
