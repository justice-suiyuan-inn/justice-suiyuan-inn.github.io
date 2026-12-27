function specialPanel(){
 const list=specialsFor(d.hero.job)
 return fold('特殊技能　·　無需裝配'+(list.length?'（'+list.length+'）':''),specialContent(),'specialMoves')
}
function pve(){
 let p=d.target==='自訂木樁'?'custom':'raid'
 return '<div class="row raidTitle"><h2>副本木樁</h2>'+field('target','',['團本木樁，淨土','自訂木樁'])+'</div><div id="result"></div>'+fold('木樁屬性',(p==='custom'?field('custom.名稱','木樁名稱'):'')+group(p,Object.keys(dummy).slice(1))+'<div class="tabs">'+btn('還原淨土數值','resetRaid')+(p==='raid'?btn('複製為自訂木樁','clone'):'')+'</div>','wood')+fold('攜帶技能　·　同步首頁',rotation(),'moves')+specialPanel()+(d.hero.job==='碎夢'?dreamExtraPanel():'')+raidOptions()+fold('額外增益','<div class="grid">'+field('buff.名稱','增益名稱')+field('buff.增傷','額外增傷 %')+field('buff.覆蓋率','覆蓋率 %')+'</div><p>只填尚未計入的增益。套用預設會替換名稱和增傷，覆蓋率請依實戰調整。</p><div class="tabs">'+btn('套用潮光「清泉·悟」53 級（+1.2%）','spring')+btn('停用增益','noBuff')+'</div><p>清泉沐浴期間造成的傷害提高 1.2%。</p>','buff')+settings()
}
function raidReport(){
 const stats=total(),r=raid(stats),rows=r.rows.slice().sort((a,b)=>b.value-a.value),share=m=>r.total?m.value/r.total:0
 const part=k=>sum(rows.filter(m=>m.kind===k).map(m=>m.value))
 const row=m=>'<div class="entry raidRow"><div>'+esc(m.name||'未命名技能')+(m.name===soulNames[1]?' · 僅對玩家生效':'')+(m.echoThird?' · 回響僅第三刀 ×1.8':northText(m.north))+(m.neck?' · 項鍊 +'+m.neck+'%':'')+(m.kind==='輔助'?' · 輔助':'')+'<i class="bar" style="--p:'+(100*share(m))+'%"></i></div><span>'+(m.derived||m.name==='其餘傷害'&&m.ref?'—':fmt(m.count))+'</span><span>'+fmt(m.value)+'</span><strong>'+pct(share(m))+'</strong></div>'
 return '<section class="report"><div class="row"><h3>'+heroLabel()+'　·　'+esc(target().名稱)+'</h3><strong>240 秒結算</strong></div><div class="hero">'+ring('會心',r.c)+'<div class="center"><small>預估每秒傷害（DPS）</small><br><b>'+fmt(r.total/duration)+'</b><p>總傷害　<strong>'+fmt(r.total)+'</strong></p></div>'+ring('命中',r.h)+'</div>'+effectReport(r)+sideReport(stats,target(),true)+rows.map(m=>soulReport(stats,target(),true,m)+ruinReport(stats,target(),true,m)).join('')+(rows.some(m=>m.kind==='輔助')?'<p>自身 '+fmt(part('自身')/duration)+' / 秒　輔助 '+fmt(part('輔助')/duration)+' / 秒</p>':'')+rows.filter(m=>isDagger(m.name)&&m.mode!=='圖 5 參照').map(m=>fold(esc(m.name)+' · 面板估值',panelLine(stats,m),'raidBlade'+(m.name==='荊軻現匕'?1:2))).join('')+'<div class="entry raidRow raidHead"><span>技能</span><span>次數</span><span>累計傷害</span><span>佔比</span></div>'+rows.map(row).join('')+'</section><p>依首頁合計屬性與攜帶技能估算。'+(d.hero.job==='碎夢'?(r.hasLog?'斬滅沿用已記錄的額外傷害，不再疊加。':'斬滅按氣血低於 30% 時符合標籤的施放傷害另估 18%，排除圖 5 參照列。')+'千一按觸發次數計算，可在「副本技能設定與範例」調整。':'')+'次數為施放或被動觸發次數。'+(rows.some(m=>m.mode==='圖 5 參照')?'含圖 5 碎夢參照資料，按面板與木樁屬性等比例調整。':'')+(r.total?'':'請檢查技能次數、倍率與命中。')+'</p>'
}
const renderPage=pve
const renderResult=raidReport
