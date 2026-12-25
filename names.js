// 保持名錄順序與舊版相同，避免已收藏的圖鑑編號發生變化。
const skillCatalogue={
    碎夢: {},
    龍吟: {},
    鐵衣: {},
    九靈: {},
    玄機: {},
    血河: {},
    神相: {},
    素問: {},
    潮光: {},
    滄瀾: {},
    百家: {},
    群俠: {},
    絕技: {},
    探索: {"草木知春":"語音","風起雲湧":"介紹","寒冰神掌":"介紹","火把":"語音","蛟龍出水":"語音","金錘震嶽":"語音","雷霆萬鈞":"語音","烈火燎原":"介紹","吸星攬月":"介紹","螢火微光":"語音","御雷盾":"語音","蛟龍得水":"介紹","電閃雷鳴":"介紹"},
    鴻音: {},
    普通攻擊: {"普通攻擊":"介紹"},
    追加效果: {"一夢千一":"介紹","一夢千一·斬滅":"介紹","內功·灼鋒淨域":"介紹","其餘傷害":"介紹"},
    育寵: {}
  }
const skillPacks=Object.create(null)
function registerSkillPack(key,pack){
 if(skillPacks[key])throw new Error('重複載入技能分類 '+key)
 skillPacks[key]=pack
 skillCatalogue[key]=pack.catalogue
}
function skillSection(key,...args){
 const result={}
 for(const pack of Object.values(skillPacks)){
  const part=pack[key]
  if(part)Object.assign(result,typeof part==='function'?part(...args):part)
 }
 return result
}
function commonName(name){
 if(name==='無敵領域')return '無敵領域·絕'
 if(/^打狗棍[·・． ]?[戳截]$/.test(name))return '打狗棍·截'
 if(/^荊軻[·・．\s]*影絕$/.test(name))return '荊軻·影絕'
 if(name==='立闕'||name==='立關為牢')return '立闕為牢'
 if(name==='潛學:立闕')return '潛學:立闕為牢'
 const key=name.trim().replace(/^覺(?:醒)?[\s・．·.。:：‧•]*/,'')
 if(key==='刀醉乾坤')return '倒醉乾坤'
 if(name==='繁華一夢')return '繁花一夢'
 return Object.hasOwn(skillCatalogue.群俠,key)?key:name
}
