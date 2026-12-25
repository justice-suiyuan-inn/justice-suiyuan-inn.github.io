function fitSettings(){
 return field('calc.面板校正','技能成長模型',[skillGrowth.revised,skillGrowth.original,...fitScopes.slice(0,3)])+
 '<p>估算面板＝（平均攻擊＋等級基值）× 攻擊係數 ＋ 對應元素攻擊 × 元素係數。均攻保留小數，等級包含項鍊打造。沒有分元素資料時沿用角色的元素攻擊。</p>'+
 '<p>修正版採 81.6 × 等級 − 301.1，最後無條件進位。原版採 81.6 × 等級 − 301，最後四捨五入。每級理論增量為 81.6 × 攻擊係數。木樁會將取整前的攻擊與元素分開計算減傷。</p>'+
 '<small>依碎夢 53、54、55、60、61 級樣本推估。其他技能與等級可能有誤，1～3 級尤其不可靠。圖 5 參照、已有固定傷害及缺少攻擊倍率的項目不額外加入基值。</small>'+
 (d.hero.job==='碎夢'?legacySamples():'')
}
function legacySamples(){
 const samples=bladeSamples.map(([atk,e,y])=>{
  const x=skillParts({最小攻擊:atk,最大攻擊:atk,元素攻擊:e},{...move('荊軻現匕'),rate:273.9,elem:273.9}, {面板校正:fitScopes[0]},53)
  return '<div class="entry"><span>'+atk+'</span><span>'+e+'</span><span>'+y+'</span><strong>'+x.panel+'</strong></div>'
 }).join('')
 return '<details><summary>舊版校正與實測對照</summary>'+'<p>53 級荊軻現匕的面板估值 ≈（平均攻擊 ＋ 元素攻擊 ＋ 4024）× 2.739，均攻向下取整，結果向上取整。4024 是依三組數據反推的等效基值，不加入角色屬性。連擊沿用本招。以基礎等級加上項鍊打造等級計算。53 級以外另加（等級 − 53）× 224，僅 53 → 54 級有實測。</p>'+
 '<div class="entry"><span>外功</span><span>元素</span><span>實測</span><span>校正試算</span></div>'+samples+
 '<p>上表固定展示 53 級校正模型。外功 9901、元素 5194 時，54 級實測為 52591。若擴大套用，其他碎夢招式使用各自倍率乘以舊版等效基值 4031，屬推估。自訂倍率、非零固定傷害及圖 5 參照沿用原算法。木樁暫將推估基礎傷害歸在攻擊段，元素段另計抗性。</p>'+'</details>'
}
function formulaContent(){
 const modern=d.calc.攻防模型===combatModels[0]
 const fields=modern?['賽季係數','我方等級','目標等級','競技會心等級']:['防禦常數','抗性常數','克制常數','會心常數']
 const note=modern?
 '<p>第 14 版推估。賽季與等級暫用 89，可依實測調整。會心取正會心差 × 1.15 ÷（正會心差＋0.46 × 較高等級的 1.8 次方），限制在 5%～100% 再加會心率詞條。防禦與元素減免上限分別為 80%、75%。</p>'+
 '<p>一般段先加適用克制、扣抵禦與破盾後的氣盾，再乘防禦穿透比例與倍率。元素段依對應元素、忽抗及抗性計算。兩段各保留至少 15%。克制與氣盾的套用順序為推估，未經伺服器驗證。</p>':
 '<p>舊版會心率＝正會心差 ÷（正會心差＋會心常數），另加詞條。兩段分別乘以常數 ÷（常數＋剩餘防禦或抗性）。克制點數倍率＝（常數＋克制）÷（常數＋抵禦）。</p>'
 return fitSettings()+'<h3>木樁與內功比較</h3>'+field('calc.攻防模型','攻防公式',combatModels)+note+
 '<p>命中率＝100%＋（命中－格擋）÷ 命中常數＋詞條。命中及會心機率最終限制在 0～100%。會心傷害扣除會心防禦後最低 100%。期望＝命中率 ×（普通傷害＋會心率 × 會心額外傷害）× 段數。</p>'+
 group('calc',[...fields,'命中常數','技能常數','競技倍率'])+'<small>競技倍率以百分比輸入，預設 100。攻防公式不改動角色的常駐屬性。</small>'
}
function settings(){
 return fold('試算公式與可調參數',formulaContent(),'math')
}
