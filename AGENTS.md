# 隨緣客棧分頁索引

首頁是 `index.html`。調整單一區塊時，先讀下表對應的檔案。只有涉及相依功能時才需要再查共用檔。這是靜態網站，修改後不需打包。

| 首頁區塊 | 畫面和操作 | 入口或定位 |
| --- | --- | --- |
| 主要屬性、裝備欄 | home-main.js | mainView |
| 入戰屬性、增益設定 | home-combat.js | combatView、#combat |
| 詳細屬性、展開明細 | home-details.js | detailsView |
| 裝備強化 | home-enhance.js | heroEnhance |
| 裝備打造 | home-craft.js | heroCraft |
| 鑲嵌玉石 | home-stones.js | heroStones |
| 特質 | home-traits.js | hero特質 |
| 內功、五行周天 | home-inner.js | hero內功 |
| 攜帶技能 | home-moves.js | moves |
| 特殊技能 | home-special.js | specialMoves |
| 武韻 | home-wuyun.js | #wuyun |
| 修行配點 | home-points.js | points |
| 試算公式與可調參數 | home-math.js | math |

## 需要跨檔修改時

- `panel.js` 的 `homeViews`、`homeSections` 指定標題、檔案與載入時機。主要屬性預先載入。其他區塊點開時才讀取，同一頁內共用已下載的檔案。
- `home-stat-fields.js` 管理入戰與詳細屬性共用的數值、分組及格式。主要屬性與入戰共用的 `overview` 在 `home-main.js`。
- `home-cells.js` 管理特質、內功、技能的格子和清單。內功詞條編輯器在 `inner-lines.js`。技能逐級資料在 `coefficients-steps.js`，內功條件在 `coefficients-inner.js`。查資料可先搜尋單一編號，避免讀入完整表格或圖示。
- 首頁收合時仍需計算數值。`simulation.js` 的 `total` 彙總面板，`character.js` 管理角色和養成資料，`equipment.js` 管理裝備計算和選擇器，`app.js` 負責存檔、事件分派與跨頁定位。
- 副本木樁也用攜帶技能、特殊技能。兩種木樁和內功比較都用公式區。修改共用檔時一併驗證相關頁面。

## 快速驗證

從網站根目錄執行 `python -m http.server 8000`。用瀏覽器開啟首頁，檢查網路面板中首次顯示只有 `home-main.js` 這一個 home- 檔。展開目標區塊、重新收合與展開，確認功能正常且沒有重複下載。換職或切換屬性後確認原先展開的區塊仍在。

可用 `index.html?cell=技能&slot=3`、`index.html?cell=內功&slot=0`、`index.html?cycle=金`、`index.html#combat` 和 `index.html#wuyun` 驗證直接定位。

技能等級估值在 `skill-growth.js`。面板與木樁共用 `simulation.js` 的 `skillParts`，試算模式在 `home-math.js`，圖鑑招式明細在 `skill-model.js`。

八系元素順序、單系取值與第 14 版攻防公式在 `stat-formulas.js`。詳細屬性的元素子列由 `home-stat-fields.js` 定義，截圖只供對照。

## 更新技能時同步驗算成長

每次新增或修改技能，逐欄計算同階、同面板的本級與下級差值。傷害依原始係數、對應元素、既有等級公式及取整規則逐段驗算，兩級皆吻合才接上成長推估。遊戲顯示的整數倍率只供顯示。驗算需區分實測面板及由其他技能反推的面板。固定效果或證據不足的欄位只記錄已知等級，不外推。百家未提供的數值或倍率不補造。驗證圖鑑、攜帶技能及木樁的切級與分段選擇。
