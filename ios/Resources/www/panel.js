(() => {
  'use strict';

  // ================= 单例 =================
  // 旧实例的心跳会把它自己塞回 DOM，所以：1) 按选择器全量清除；2) 拦截 appendChild 吞掉非当前实例
  document.querySelectorAll('#alpha-panel').forEach(e => { try { e.remove(); } catch (err) {} });
  window.__alphaPanel = null;

  // 宿主模式：iOS/Android 原生壳会在 documentStart 注入 __wanguHost，
  // 此时没有 F9 键盘、也没有 gameAPI，改用悬浮球开关 + 原生存档桥
  const HOST = window.__wanguHost || null;
  document.querySelectorAll('#ap-tab').forEach(e => { try { e.remove(); } catch (err) {} });

  if (!window.__alphaAppendGuard) {
    const origAppend = Node.prototype.appendChild;
    Node.prototype.appendChild = function (node) {
      try {
        if (node && node.id === 'alpha-panel' && node !== window.__alphaPanel) return node;
      } catch (e) {}
      return origAppend.call(this, node);
    };
    window.__alphaAppendGuard = true;
  }

  // ================= 名字表（内嵌 + DOM 自抓）=================
  // 来源：index.html 里的 MATERIALS / k:n / key:n 三张表静态抽取
  // ==AUTOGEN_START==  由 gen_panel_data.py 生成，勿手改
  const NAME_MAP = {"xy_chest":"仙缘宝匣","lingfu":"玲珑符印","wudao":"悟道石","yuanzun":"元尊密卷","ziqi":"鸿蒙紫气","enhance":"强化石","lingyun":"灵蕴","lingjishi":"灵机石","xianlingyuelu":"仙灵月露","recast":"重铸石","protect":"保护石","lucky":"幸运石","forge":"神锻石","shard":"神石碎片","punch":"打孔器","dpunch":"神铸打孔器","setstone":"套装石","d_liangyi":"两仪夺天丹","d_sanyuan":"三元铸道丹","d_wuzhuan":"五转洗天丹","d_zaohua":"七宝琉璃丹","d_jiuqiao":"九转金丹","herb1":"翠灵草","herb2":"青芷兰","herb3":"泽心莲","herb4":"仙霖甘露","herb5":"百草灵参","mat1":"荒垠芝","mat2":"环麓芝","mat3":"灵泉芝","mat4":"琼华芝","mat5":"玄黄芝","ore_jingtie":"精铁矿","ore_qingtong":"青铜砂","ore_xingyun":"星陨铁","ore_zijin":"紫金砂","ore_leiwen":"雷纹精铁","ore_gangfeng":"罡风砂","ore_longji":"龙脊玄铁","ore_kunyuan":"坤元砂","ore_wanzai":"万载沉渊铁","ore_wuse":"五色神砂","ore_jianmu":"建木沉铁","ore_tianhe":"天河星砂","ore_taiyang":"太阳金精","ore_taiyin":"太阴玄晶","fm_chiyan":"赤炎石","fm_lingxi":"灵犀晶","fm_qingluan":"青鸾羽金","fm_sansheng":"三生石髓","fm_xuantian":"玄天陨金","fm_taixu":"太虚道晶","fm_hongmeng":"鸿蒙紫金","taichu":"太初仙韵","hundun":"混沌石","renwuling":"任务令牌","fangshiling":"坊市令牌","xingming":"紫薇星命","xianyuan":"昆仑仙缘","qi":"气血","gen":"根骨","xing":"身形","shen":"神识","atk":"攻击","hp":"血量","def":"防御","dodge":"闪避","crit":"暴击","critdmg":"神石·爆伤","hit":"命中","mana":"灵力","pierce":"穿透","lifesteal":"吸血","reflect":"反伤","purple":"灵品","zhibao":"至宝","corrosion":"腐蚀","shui":"水","tuna":"自动吐纳","retreat":"自动闭关","care":"灵田照料","claim":"任务代办","inspect":"任务巡检","expand":"灵田开拓","fertilize":"灵田施肥","mine":"灵矿采掘","scavenge":"百工拾遗","juling":"纳灵玉珏","lingxi":"灵溪玉液丹","zhaocai":"聚宝丹","wudao_pill":"悟道丹","yuling_pill":"蕴灵同契丹","xuanyuan":"玄元丹","p_hongmeng":"鸿蒙元仙丹","k_100000":"尸山血海","craft_200":"百工有成","secret150":"秘境忘归","wealth10":"富可敌国","motu_clear":"魔土伏诛","beast_contract":"山海初契","beast_three":"三灵列阵","beast_xian":"养灵入仙","p_reb1":"重头再来","p_asc1":"破碎虚空","p_red_first":"造化留痕","p_zb_first":"至宝传世","p_beast_eight":"八脉同契","p_beast_divine":"山海受敕","p_beast_all":"万灵归真","p_cx_talents":"灵根尽录","m_enhance":"强化装备 {g} 次","daoheart":"道基九炼","lingjing":"聚宝天成","beastslot":"御灵契印","beastbase":"固元养灵","beastpercent":"血脉通玄","wc_true":"真伤","wc_speed":"速度","wc_break":"破防","wc_corrosion":"腐蚀","wc_pierce":"穿透","wc_burn":"灼伤","wc_lifesteal":"吸血","wc_reflect":"反伤","wc_execute":"斩杀","wc_shield":"护盾","wc_splash":"溅射","wc_combo":"连击","prism_first":"五彩初现","prism_combine":"五色归一","prism_socket":"宝光入器","prism_three":"彩石通灵","p_root_200":"一脉通天","p_prism_five":"五彩圆成","julinghua":"聚灵花","zijinzhi":"紫金芝","yingxinhua":"婴心花","yuanlingyulu":"元灵玉露","dimailingsui":"地脉灵髓","gengjinlingguo":"庚金灵果","shenyouxianrui":"神游仙蕊","qingmuxianteng":"青木仙藤","canglanxianlian":"沧澜仙莲","chiyuanxianguo":"赤元仙果","xuanyubinglian":"玄狱冰莲","buxiudaocao":"不朽道草","jieyuanlinggen":"界源灵根","hundundaolian":"混沌道莲","jd_0":"筑基丹","jd_1":"凝金丹","jd_2":"破婴丹","jd_3":"化神丹","jd_4":"合体丹","jd_5":"渡厄丹","jd_6":"大乘丹","jd_7":"登仙丹","jd_8":"仙元丹·一转","jd_9":"仙元丹·三转","jd_10":"仙元丹·六转","jd_11":"仙元丹·九转","jd_12":"五气朝元丹","jd_13":"太乙造化丹","realm_pill1":"筑基修为丹","realm_pill2":"金丹修为丹","realm_pill3":"元婴修为丹","realm_pill4":"化神修为丹","realm_pill5":"合体修为丹","realm_pill6":"渡劫修为丹","realm_pill7":"大乘修为丹","realm_pill8":"登仙元丹","realm_pill9":"真仙元丹","realm_pill10":"人仙元丹","realm_pill11":"地仙元丹","realm_pill12":"天仙元丹","realm_pill13":"金仙元丹","ss_qi_white":"神石·气血·凡品","ss_qi_green":"神石·气血·精品","ss_qi_blue":"神石·气血·珍品","ss_qi_purple":"神石·气血·灵品","ss_qi_gold":"神石·气血·仙品","ss_qi_red":"神石·气血·造化","ss_gen_white":"神石·根骨·凡品","ss_gen_green":"神石·根骨·精品","ss_gen_blue":"神石·根骨·珍品","ss_gen_purple":"神石·根骨·灵品","ss_gen_gold":"神石·根骨·仙品","ss_gen_red":"神石·根骨·造化","ss_xing_white":"神石·身形·凡品","ss_xing_green":"神石·身形·精品","ss_xing_blue":"神石·身形·珍品","ss_xing_purple":"神石·身形·灵品","ss_xing_gold":"神石·身形·仙品","ss_xing_red":"神石·身形·造化","ss_shen_white":"神石·神识·凡品","ss_shen_green":"神石·神识·精品","ss_shen_blue":"神石·神识·珍品","ss_shen_purple":"神石·神识·灵品","ss_shen_gold":"神石·神识·仙品","ss_shen_red":"神石·神识·造化","ss_chaos_white":"神石·混沌·凡品","ss_chaos_green":"神石·混沌·精品","ss_chaos_blue":"神石·混沌·珍品","ss_chaos_purple":"神石·混沌·灵品","ss_chaos_gold":"神石·混沌·仙品","ss_chaos_red":"神石·混沌·造化","ss_drop_white":"神石·夺宝·凡品","ss_drop_green":"神石·夺宝·精品","ss_drop_blue":"神石·夺宝·珍品","ss_drop_purple":"神石·夺宝·灵品","ss_drop_gold":"神石·夺宝·仙品","ss_drop_red":"神石·夺宝·造化","ss_cult_white":"神石·道行·凡品","ss_cult_green":"神石·道行·精品","ss_cult_blue":"神石·道行·珍品","ss_cult_purple":"神石·道行·灵品","ss_cult_gold":"神石·道行·仙品","ss_cult_red":"神石·道行·造化","ss_crit_white":"神石·暴击·凡品","ss_crit_green":"神石·暴击·精品","ss_crit_blue":"神石·暴击·珍品","ss_crit_purple":"神石·暴击·灵品","ss_crit_gold":"神石·暴击·仙品","ss_crit_red":"神石·暴击·造化","ss_critdmg_white":"神石·爆伤·凡品","ss_critdmg_green":"神石·爆伤·精品","ss_critdmg_blue":"神石·爆伤·珍品","ss_critdmg_purple":"神石·爆伤·灵品","ss_critdmg_gold":"神石·爆伤·仙品","ss_critdmg_red":"神石·爆伤·造化","ss_dodge_white":"神石·闪避·凡品","ss_dodge_green":"神石·闪避·精品","ss_dodge_blue":"神石·闪避·珍品","ss_dodge_purple":"神石·闪避·灵品","ss_dodge_gold":"神石·闪避·仙品","ss_dodge_red":"神石·闪避·造化","ss_hit_white":"神石·命中·凡品","ss_hit_green":"神石·命中·精品","ss_hit_blue":"神石·命中·珍品","ss_hit_purple":"神石·命中·灵品","ss_hit_gold":"神石·命中·仙品","ss_hit_red":"神石·命中·造化","ss_hp_white":"神石·生命·凡品","ss_hp_green":"神石·生命·精品","ss_hp_blue":"神石·生命·珍品","ss_hp_purple":"神石·生命·灵品","ss_hp_gold":"神石·生命·仙品","ss_hp_red":"神石·生命·造化","ss_mana_white":"神石·灵力·凡品","ss_mana_green":"神石·灵力·精品","ss_mana_blue":"神石·灵力·珍品","ss_mana_purple":"神石·灵力·灵品","ss_mana_gold":"神石·灵力·仙品","ss_mana_red":"神石·灵力·造化","wc_true_1":"五彩神石·真伤 Lv1","wc_true_2":"五彩神石·真伤 Lv2","wc_true_3":"五彩神石·真伤 Lv3","wc_true_4":"五彩神石·真伤 Lv4","wc_true_5":"五彩神石·真伤 Lv5","wc_speed_1":"五彩神石·速度 Lv1","wc_speed_2":"五彩神石·速度 Lv2","wc_speed_3":"五彩神石·速度 Lv3","wc_speed_4":"五彩神石·速度 Lv4","wc_speed_5":"五彩神石·速度 Lv5","wc_break_1":"五彩神石·破防 Lv1","wc_break_2":"五彩神石·破防 Lv2","wc_break_3":"五彩神石·破防 Lv3","wc_break_4":"五彩神石·破防 Lv4","wc_break_5":"五彩神石·破防 Lv5","wc_corrosion_1":"五彩神石·腐蚀 Lv1","wc_corrosion_2":"五彩神石·腐蚀 Lv2","wc_corrosion_3":"五彩神石·腐蚀 Lv3","wc_corrosion_4":"五彩神石·腐蚀 Lv4","wc_corrosion_5":"五彩神石·腐蚀 Lv5","wc_pierce_1":"五彩神石·穿透 Lv1","wc_pierce_2":"五彩神石·穿透 Lv2","wc_pierce_3":"五彩神石·穿透 Lv3","wc_pierce_4":"五彩神石·穿透 Lv4","wc_pierce_5":"五彩神石·穿透 Lv5","wc_burn_1":"五彩神石·灼伤 Lv1","wc_burn_2":"五彩神石·灼伤 Lv2","wc_burn_3":"五彩神石·灼伤 Lv3","wc_burn_4":"五彩神石·灼伤 Lv4","wc_burn_5":"五彩神石·灼伤 Lv5","wc_lifesteal_1":"五彩神石·吸血 Lv1","wc_lifesteal_2":"五彩神石·吸血 Lv2","wc_lifesteal_3":"五彩神石·吸血 Lv3","wc_lifesteal_4":"五彩神石·吸血 Lv4","wc_lifesteal_5":"五彩神石·吸血 Lv5","wc_reflect_1":"五彩神石·反伤 Lv1","wc_reflect_2":"五彩神石·反伤 Lv2","wc_reflect_3":"五彩神石·反伤 Lv3","wc_reflect_4":"五彩神石·反伤 Lv4","wc_reflect_5":"五彩神石·反伤 Lv5","wc_execute_1":"五彩神石·斩杀 Lv1","wc_execute_2":"五彩神石·斩杀 Lv2","wc_execute_3":"五彩神石·斩杀 Lv3","wc_execute_4":"五彩神石·斩杀 Lv4","wc_execute_5":"五彩神石·斩杀 Lv5","wc_shield_1":"五彩神石·护盾 Lv1","wc_shield_2":"五彩神石·护盾 Lv2","wc_shield_3":"五彩神石·护盾 Lv3","wc_shield_4":"五彩神石·护盾 Lv4","wc_shield_5":"五彩神石·护盾 Lv5","wc_splash_1":"五彩神石·溅射 Lv1","wc_splash_2":"五彩神石·溅射 Lv2","wc_splash_3":"五彩神石·溅射 Lv3","wc_splash_4":"五彩神石·溅射 Lv4","wc_splash_5":"五彩神石·溅射 Lv5","wc_combo_1":"五彩神石·连击 Lv1","wc_combo_2":"五彩神石·连击 Lv2","wc_combo_3":"五彩神石·连击 Lv3","wc_combo_4":"五彩神石·连击 Lv4","wc_combo_5":"五彩神石·连击 Lv5","pet_food0":"养灵丹·凡","pet_food1":"养灵丹·精","pet_food2":"养灵丹·灵","pet_food3":"养灵丹·珍","pet_food4":"养灵丹·仙","core_jin":"庚金灵核","rootpill_jin":"庚金蕴灵丹","core_mu":"青木灵核","rootpill_mu":"青木蕴灵丹","core_shui":"玄水灵核","rootpill_shui":"玄水蕴灵丹","core_huo":"离火灵核","rootpill_huo":"离火蕴灵丹","core_tu":"厚土灵核","rootpill_tu":"厚土蕴灵丹","pet_break":"pet_break","pet_break1":"pet_break1","pet_break2":"pet_break2","pet_break3":"pet_break3","blood_fox":"天狐血髓","shard_fox":"九尾天狐敕令碎片","seal_fox":"九尾天狐敕令","blood_tiger":"白虎血髓","shard_tiger":"白虎敕令碎片","seal_tiger":"白虎敕令","blood_turtle":"玄武血髓","shard_turtle":"玄武敕令碎片","seal_turtle":"玄武敕令","blood_dragon":"应龙血髓","shard_dragon":"应龙敕令碎片","seal_dragon":"应龙敕令","blood_bird":"朱雀血髓","shard_bird":"朱雀敕令碎片","seal_bird":"朱雀敕令","blood_deer":"白泽血髓","shard_deer":"白泽敕令碎片","seal_deer":"白泽敕令","blood_ox":"夔牛血髓","shard_ox":"夔牛敕令碎片","seal_ox":"夔牛敕令","blood_qiong":"穷奇血髓","shard_qiong":"穷奇敕令碎片","seal_qiong":"穷奇敕令"};
  const CATS = [{"t":"渡劫丹药","ids":["jd_0","jd_1","jd_2","jd_3","jd_4","jd_5","jd_6","jd_7","jd_8","jd_9","jd_10","jd_11","jd_12","jd_13"]},{"t":"境界修为丹","ids":["realm_pill1","realm_pill2","realm_pill3","realm_pill4","realm_pill5","realm_pill6","realm_pill7","realm_pill8","realm_pill9","realm_pill10","realm_pill11","realm_pill12","realm_pill13"]},{"t":"仙丹","ids":["d_liangyi","d_sanyuan","d_wuzhuan","d_zaohua","d_jiuqiao"]},{"t":"锻造强化","ids":["enhance","lingyun","lingjishi","recast","protect","lucky","forge","setstone"]},{"t":"秘境重置材料","ids":["lingfu","wudao","yuanzun","ziqi"]},{"t":"神石","ids":["ss_qi_white","ss_qi_green","ss_qi_blue","ss_qi_purple","ss_qi_gold","ss_qi_red","ss_gen_white","ss_gen_green","ss_gen_blue","ss_gen_purple","ss_gen_gold","ss_gen_red","ss_xing_white","ss_xing_green","ss_xing_blue","ss_xing_purple","ss_xing_gold","ss_xing_red","ss_shen_white","ss_shen_green","ss_shen_blue","ss_shen_purple","ss_shen_gold","ss_shen_red","ss_chaos_white","ss_chaos_green","ss_chaos_blue","ss_chaos_purple","ss_chaos_gold","ss_chaos_red","ss_drop_white","ss_drop_green","ss_drop_blue","ss_drop_purple","ss_drop_gold","ss_drop_red","ss_cult_white","ss_cult_green","ss_cult_blue","ss_cult_purple","ss_cult_gold","ss_cult_red","ss_crit_white","ss_crit_green","ss_crit_blue","ss_crit_purple","ss_crit_gold","ss_crit_red","ss_critdmg_white","ss_critdmg_green","ss_critdmg_blue","ss_critdmg_purple","ss_critdmg_gold","ss_critdmg_red","ss_dodge_white","ss_dodge_green","ss_dodge_blue","ss_dodge_purple","ss_dodge_gold","ss_dodge_red","ss_hit_white","ss_hit_green","ss_hit_blue","ss_hit_purple","ss_hit_gold","ss_hit_red","ss_hp_white","ss_hp_green","ss_hp_blue","ss_hp_purple","ss_hp_gold","ss_hp_red","ss_mana_white","ss_mana_green","ss_mana_blue","ss_mana_purple","ss_mana_gold","ss_mana_red"]},{"t":"五彩神石","ids":["wc_true_1","wc_true_2","wc_true_3","wc_true_4","wc_true_5","wc_speed_1","wc_speed_2","wc_speed_3","wc_speed_4","wc_speed_5","wc_break_1","wc_break_2","wc_break_3","wc_break_4","wc_break_5","wc_corrosion_1","wc_corrosion_2","wc_corrosion_3","wc_corrosion_4","wc_corrosion_5","wc_pierce_1","wc_pierce_2","wc_pierce_3","wc_pierce_4","wc_pierce_5","wc_burn_1","wc_burn_2","wc_burn_3","wc_burn_4","wc_burn_5","wc_lifesteal_1","wc_lifesteal_2","wc_lifesteal_3","wc_lifesteal_4","wc_lifesteal_5","wc_reflect_1","wc_reflect_2","wc_reflect_3","wc_reflect_4","wc_reflect_5","wc_execute_1","wc_execute_2","wc_execute_3","wc_execute_4","wc_execute_5","wc_shield_1","wc_shield_2","wc_shield_3","wc_shield_4","wc_shield_5","wc_splash_1","wc_splash_2","wc_splash_3","wc_splash_4","wc_splash_5","wc_combo_1","wc_combo_2","wc_combo_3","wc_combo_4","wc_combo_5"]},{"t":"灵兽与御灵材料","ids":["blood_bird","blood_deer","blood_dragon","blood_fox","blood_ox","blood_qiong","blood_tiger","blood_turtle","core_huo","core_jin","core_mu","core_shui","core_tu","pet_break","pet_break1","pet_break2","pet_break3","pet_food0","pet_food1","pet_food2","pet_food3","pet_food4","rootpill_huo","rootpill_jin","rootpill_mu","rootpill_shui","rootpill_tu","seal_bird","seal_deer","seal_dragon","seal_fox","seal_ox","seal_qiong","seal_tiger","seal_turtle","shard_bird","shard_deer","shard_dragon","shard_fox","shard_ox","shard_qiong","shard_tiger","shard_turtle"],"re":"^(pet_|core_|blood_|shard_|seal_|rootpill_)"},{"t":"道途所得","ids":["shard","punch","dpunch"]},{"t":"奇物","ids":["xy_chest","xianlingyuelu","renwuling","fangshiling"]},{"t":"渡劫丹主材","ids":["buxiudaocao","canglanxianlian","chiyuanxianguo","dimailingsui","gengjinlingguo","hundundaolian","jieyuanlinggen","julinghua","qingmuxianteng","shenyouxianrui","xuanyubinglian","yingxinhua","yuanlingyulu","zijinzhi"]},{"t":"炼丹灵药（修为丹）","ids":["herb1","herb2","herb3","herb4","herb5"]},{"t":"炼丹精材（属性丹）","ids":["mat1","mat2","mat3","mat4","mat5"]},{"t":"锻造主材（诸天所得）","ids":["fm_chiyan","fm_hongmeng","fm_lingxi","fm_qingluan","fm_sansheng","fm_taixu","fm_xuantian"]},{"t":"灵矿矿材（矿脉开采）","ids":["ore_gangfeng","ore_jianmu","ore_jingtie","ore_kunyuan","ore_leiwen","ore_longji","ore_qingtong","ore_taiyang","ore_taiyin","ore_tianhe","ore_wanzai","ore_wuse","ore_xingyun","ore_zijin"]},{"t":"至宝炼材","ids":["taichu","hundun"]},{"t":"其它材料","ids":["xianyuan","xingming"]}];
  // ==AUTOGEN_END==
  const CAP_QTY = 999999;          // 单种道具上限（超过容易崩）
  const MAX_ROWS = 60;

  function loadHarvest() {
    try { return JSON.parse(localStorage.getItem('__alphaNames') || '{}'); } catch (e) { return {}; }
  }
  function saveHarvest(o) {
    try { localStorage.setItem('__alphaNames', JSON.stringify(o)); } catch (e) {}
  }
  window.__alphaNames = Object.assign(loadHarvest(), window.__alphaNames || {});

  // 完整目录 = 各分类里显式列出的 id（NAME_MAP 里还有些属性名如 qi/atk，不能当道具）
  const CATALOG = (() => {
    const s = new Set();
    for (const c of CATS) if (c.ids) c.ids.forEach(k => s.add(k));
    return s;
  })();

  const nameOf = (k) => window.__alphaNames[k] || NAME_MAP[k] || '';

  // ================= 抓活状态 =================
  function ensureCap() {
    if (window.__alphaCap && window.__alphaCap.inv) return true;
    if (!window.__alphaCapHook) {
      const origStr = JSON.stringify;
      JSON.stringify = function (v) {
        try {
          if (v && typeof v === 'object' && !Array.isArray(v) && ('lingshi' in v) && ('stage' in v)) {
            window.__alphaCap = v;
          }
        } catch (e) {}
        return origStr.apply(this, arguments);
      };
      window.__alphaCapHook = true;
    }
    return !!(window.__alphaCap && window.__alphaCap.inv);
  }
  ensureCap();

  const S = () => window.__alphaCap;
  const MAX_STAGE = 134;

  // ================= 陷阱（不消耗）=================
  function trapKey(k) {
    const inv = S() && S().inv;
    if (!inv) return 0;
    const d = Object.getOwnPropertyDescriptor(inv, k);
    if (d && d.get) return 0;
    let v = inv[k];
    if (typeof v !== 'number') return 0;
    Object.defineProperty(inv, k, {
      configurable: true, enumerable: true,
      get() { return v; },
      set(nv) {
        if (typeof nv !== 'number' || !Number.isFinite(nv)) { window.__ncBlocked = (window.__ncBlocked || 0) + 1; return; }
        if (nv < v) { window.__ncBlocked = (window.__ncBlocked || 0) + 1; return; }
        v = nv;
      }
    });
    return 1;
  }
  function trapAll() {
    const inv = S() && S().inv; if (!inv) return 0;
    let n = 0;
    for (const k of Object.keys(inv)) n += trapKey(k);
    return n;
  }
  function untrapAll() {
    const inv = S() && S().inv; if (!inv) return 0;
    let n = 0;
    for (const k of Object.keys(inv)) {
      const d = Object.getOwnPropertyDescriptor(inv, k);
      if (d && d.get) {
        const v = inv[k];
        Object.defineProperty(inv, k, { value: v, writable: true, enumerable: true, configurable: true });
        n++;
      }
    }
    return n;
  }

  // 直接设定数量（会先拆陷阱再重装，确保"改小"也能生效）
  function setQty(k, val) {
    const inv = S() && S().inv; if (!inv) return false;
    const d = Object.getOwnPropertyDescriptor(inv, k);
    if (d && d.get) Object.defineProperty(inv, k, { value: val, writable: true, enumerable: true, configurable: true });
    else inv[k] = val;
    if (window.__ncOn) trapKey(k);
    return true;
  }

  // ================= 名称抓取 =================
  function harvestNames() {
    let got = 0;
    document.querySelectorAll('.inv-slot').forEach(s => {
      const m = (s.getAttribute('onclick') || '').match(/matInfo\('([^']+)'\)/);
      if (!m) return;
      const txt = (s.innerText || '').replace(/\s+/g, ' ').trim();
      const nm = txt.replace(/[\s]*\d[\d,.]*万?$/, '').trim();
      if (!nm) return;
      if (window.__alphaNames[m[1]] !== nm) { window.__alphaNames[m[1]] = nm; got++; }
    });
    if (got) saveHarvest(window.__alphaNames);
    return got;
  }

  // ================= 样式 =================
  const CSS = `
  #alpha-panel{position:fixed;right:18px;top:80px;width:284px;z-index:2147483000;
    background:linear-gradient(180deg,rgba(19,25,24,.97),rgba(9,13,12,.98));
    border:1px solid rgba(230,207,146,.38);border-radius:11px;
    box-shadow:0 12px 34px rgba(0,0,0,.6),inset 0 1px 0 rgba(230,207,146,.12);
    font:12px/1.5 "Microsoft YaHei","PingFang SC",system-ui,sans-serif;
    color:#d8d2c4;user-select:none;backdrop-filter:blur(7px);overflow:hidden;
    display:flex;flex-direction:column;max-height:82vh}
  #alpha-panel .hd{display:flex;align-items:center;gap:6px;padding:9px 11px;cursor:move;flex:0 0 auto;
    background:linear-gradient(180deg,rgba(230,207,146,.14),rgba(230,207,146,.03));
    border-bottom:1px solid rgba(230,207,146,.2)}
  #alpha-panel .hd .t{flex:1;font-weight:700;letter-spacing:.5px;color:#e8d5a2;font-size:12.5px}
  #alpha-panel .hd .dot{width:7px;height:7px;border-radius:50%;background:#5bb389;box-shadow:0 0 7px #5bb389}
  #alpha-panel .hd .dot.bad{background:#c06a5a;box-shadow:0 0 7px #c06a5a}
  #alpha-panel .hd button{background:none;border:0;color:#a9a294;cursor:pointer;font-size:13px;padding:0 3px;line-height:1}
  #alpha-panel .hd button:hover{color:#e8d5a2}
  #alpha-panel .bd{padding:10px 11px 12px;overflow-y:auto;overflow-x:hidden}
  #alpha-panel .bd::-webkit-scrollbar{width:6px}
  #alpha-panel .bd::-webkit-scrollbar-thumb{background:rgba(230,207,146,.28);border-radius:3px}
  #alpha-panel .sec{color:#8c8477;font-size:10.5px;letter-spacing:1.2px;margin:9px 0 6px}
  #alpha-panel .sec:first-child{margin-top:0}
  #alpha-panel .grid{display:grid;grid-template-columns:1fr auto;gap:3px 8px}
  #alpha-panel .grid .k{color:#9d968a}
  #alpha-panel .grid .v{color:#e8d5a2;font-variant-numeric:tabular-nums;text-align:right}
  #alpha-panel .row{display:flex;align-items:center;justify-content:space-between;margin:7px 0}
  #alpha-panel .row span{color:#c3bcae}
  #alpha-panel .sw{position:relative;width:36px;height:18px;border-radius:9px;cursor:pointer;
    background:rgba(255,255,255,.12);transition:.18s;flex:0 0 auto}
  #alpha-panel .sw::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;
    border-radius:50%;background:#8b8478;transition:.18s}
  #alpha-panel .sw.on{background:rgba(91,179,137,.5)}
  #alpha-panel .sw.on::after{left:20px;background:#c9f0d9}
  #alpha-panel .btns{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  #alpha-panel .btns.b3{grid-template-columns:1fr 1fr 1fr}
  #alpha-panel button.b{padding:5px 4px;font-size:11.5px;color:#d8d2c4;cursor:pointer;
    background:rgba(230,207,146,.07);border:1px solid rgba(230,207,146,.26);border-radius:6px;
    transition:.15s;font-family:inherit}
  #alpha-panel button.b:hover{background:rgba(230,207,146,.2);color:#fff5dc;border-color:rgba(230,207,146,.55)}
  #alpha-panel button.b:active{transform:translateY(1px)}
  #alpha-panel .srch{display:flex;gap:5px;margin-bottom:6px}
  #alpha-panel .srch input{flex:1;min-width:0;background:rgba(255,255,255,.06);border:1px solid rgba(230,207,146,.22);
    border-radius:6px;color:#e8d5a2;font:12px inherit;padding:4px 7px;outline:none;font-family:inherit}
  #alpha-panel .srch input:focus{border-color:rgba(230,207,146,.55);background:rgba(255,255,255,.1)}
  #alpha-panel .srch button{flex:0 0 auto;padding:4px 7px}
  #alpha-panel .chips{display:flex;gap:4px;overflow-x:auto;padding-bottom:5px;margin-bottom:5px}
  #alpha-panel .chips::-webkit-scrollbar{height:0}
  #alpha-panel .chip{flex:0 0 auto;padding:2.5px 7px;font-size:10.5px;color:#a9a294;cursor:pointer;
    background:rgba(255,255,255,.05);border:1px solid rgba(230,207,146,.18);border-radius:20px;
    font-family:inherit;transition:.15s;white-space:nowrap}
  #alpha-panel .chip:hover{color:#e8d5a2;border-color:rgba(230,207,146,.45)}
  #alpha-panel .chip.on{color:#12181a;background:#e8d5a2;border-color:#e8d5a2;font-weight:700}
  #alpha-panel .grp{padding:4px 7px 2px;font-size:10px;letter-spacing:.8px;color:#8c8477;
    background:rgba(0,0,0,.35);position:sticky;top:0;backdrop-filter:blur(3px)}
  #alpha-panel .list{max-height:170px;overflow-y:auto;border:1px solid rgba(230,207,146,.16);
    border-radius:6px;background:rgba(0,0,0,.22)}
  #alpha-panel .list::-webkit-scrollbar{width:6px}
  #alpha-panel .list::-webkit-scrollbar-thumb{background:rgba(230,207,146,.24);border-radius:3px}
  #alpha-panel .it{display:flex;justify-content:space-between;gap:8px;padding:3.5px 7px;cursor:pointer;
    border-bottom:1px solid rgba(230,207,146,.06);font-size:11.5px}
  #alpha-panel .it:hover{background:rgba(230,207,146,.1)}
  #alpha-panel .it.sel{background:rgba(230,207,146,.18);box-shadow:inset 2px 0 0 #e8d5a2}
  #alpha-panel .it .nm{color:#cfc8ba;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #alpha-panel .it .nm i{color:#7d766a;font-style:normal;font-size:10px;margin-left:4px}
  #alpha-panel .it .ct{color:#e8d5a2;font-variant-numeric:tabular-nums;flex:0 0 auto}
  #alpha-panel .empty{color:#6f6862;padding:6px 8px;font-size:11px}
  #alpha-panel .qty{display:flex;gap:5px;margin-top:6px;align-items:center}
  #alpha-panel .qty input{flex:1;min-width:0;background:rgba(255,255,255,.06);border:1px solid rgba(230,207,146,.22);
    border-radius:6px;color:#e8d5a2;font:12px inherit;padding:4px 7px;outline:none;font-family:inherit;
    font-variant-numeric:tabular-nums}
  #alpha-panel .qty input:focus{border-color:rgba(230,207,146,.55);background:rgba(255,255,255,.1)}
  #alpha-panel .eqrow{display:flex;gap:5px;margin-bottom:5px}
  #alpha-panel select{flex:1;min-width:0;background:rgba(255,255,255,.06);
    border:1px solid rgba(230,207,146,.22);border-radius:6px;color:#e8d5a2;
    font:11.5px inherit;padding:3px 4px;outline:none;font-family:inherit;
    -webkit-appearance:none;appearance:none}
  #alpha-panel select option{background:#131918;color:#e8d5a2}
  #alpha-panel .eqp{flex:0 0 auto;display:flex;align-items:center;gap:3px;
    font:11px inherit;color:#9d968a;cursor:pointer;padding:0 2px;user-select:none}
  #alpha-panel .eqp input{width:12px;height:12px;margin:0;accent-color:#5bb389}
  #alpha-panel .eqp:has(input:checked){color:#e8d5a2}
  #alpha-panel .eqrow input{width:52px;flex:0 0 auto;background:rgba(255,255,255,.06);
    border:1px solid rgba(230,207,146,.22);border-radius:6px;color:#e8d5a2;
    font:11.5px inherit;padding:3px 5px;outline:none;font-family:inherit;
    font-variant-numeric:tabular-nums;text-align:center}
  #alpha-panel .hint{color:#7d766a;font-size:10px;margin-top:4px}
  #alpha-panel .ft{flex:0 0 auto;padding:7px 11px;border-top:1px solid rgba(230,207,146,.14);
    color:#7d766a;font-size:10.5px;display:flex;justify-content:space-between;
    background:rgba(0,0,0,.15)}
  #alpha-panel.min .bd{display:none}
  `;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  // ================= 结构 =================
  const el = document.createElement('div');
  el.id = 'alpha-panel';
  el.innerHTML = `
    <div class="hd">
      <div class="dot" id="ap-dot"></div>
      <div class="t">万古仙途 · 调试面板</div>
    </div>
    <div class="bd">
      <div class="sec">实时状态</div>
      <div class="grid">
        <div class="k">境界</div><div class="v" id="ap-stage">-</div>
        <div class="k">修为</div><div class="v" id="ap-cult">-</div>
        <div class="k">灵石</div><div class="v" id="ap-lingshi">-</div>
        <div class="k">灵晶</div><div class="v" id="ap-lingjing">-</div>
        <div class="k">仙玉</div><div class="v" id="ap-xianyu">-</div>
      </div>

      <div class="sec">开关</div>
      <div class="row"><span>道具不消耗</span><div class="sw" id="ap-nc"></div></div>
      <div class="row"><span>数值锁定</span><div class="sw" id="ap-lock"></div></div>

      <div class="sec">道具搜索 / 修改数量</div>
      <div class="srch">
        <input id="ap-q" placeholder="搜名称或 id，如 强化石 / enhance" autocomplete="off">
        <button class="b" id="ap-refresh" title="从背包抓取道具名">⟳</button>
      </div>
      <div class="chips" id="ap-cats"></div>
      <div class="list" id="ap-list"><div class="empty">搜索或选择道具…</div></div>
      <div class="qty">
        <input id="ap-val" type="number" min="0" max="${CAP_QTY}" step="1" placeholder="数量">
        <button class="b" id="ap-apply" style="flex:0 0 auto;padding:4px 10px">设定</button>
      </div>
      <div class="hint" id="ap-hint">上限 ${CAP_QTY}（过大可能崩游戏）· 选中后可改大改小</div>

      <div class="sec">原版至宝 <span id="ap-zb-own" style="color:#7d766a;font-weight:400">0/15</span></div>
      <div class="eqrow">
        <select id="ap-zb-sel"></select>
        <span class="eqp" style="flex:0 0 auto;color:#8c8477">1 级</span>
      </div>
      <div class="eqrow">
        <button class="b" id="ap-zb-go" style="flex:1">发放这一件</button>
        <button class="b" id="ap-zb-fixall" style="flex:0 0 auto">现有至宝最优</button>
      </div>
      <div class="eqrow" style="gap:12px">
        <label class="eqp" title="穷举词条组合，保留专属词条，取战力最高"><input type="checkbox" id="ap-zb-best">战力最优</label>
        <label class="eqp" title="淬升会重新随机词条；勾上后在淬升完成瞬间自动改回最优"><input type="checkbox" id="ap-zb-auto" checked>淬升后自动最优</label>
      </div>
      <div class="hint" id="ap-zb-hint">游戏原生至宝，统一 1 级发放</div>

      <div class="sec">发装备</div>
      <div class="eqrow">
        <select id="ap-eq-slot"></select>
        <select id="ap-eq-q"></select>
      </div>
      <div class="eqrow">
        <select id="ap-eq-grade"></select>
        <input id="ap-eq-n" type="number" min="1" max="10" step="1" value="1" title="数量">
        <button class="b" id="ap-eq-go" style="flex:0 0 auto;padding:3px 9px">发</button>
      </div>
      <div class="eqrow" style="gap:12px">
        <label class="eqp" title="每条主属性/词条都取公式上限"><input type="checkbox" id="ap-eq-perfect" checked>完美数值</label>
        <label class="eqp" title="穷举该部位所有词条组合，取游戏战力计算最高的那套"><input type="checkbox" id="ap-eq-best">战力最优</label>
      </div>
      <div class="hint" id="ap-eq-hint">选部位/品质/等级后点「发」</div>

      <div class="sec">清理</div>
      <div class="eqrow">
        <button class="b" id="ap-clean" style="flex:1">清理重复装备</button>
        <label class="eqp" title="游戏会给至宝自动上锁，勾上才会清理被锁的"><input type="checkbox" id="ap-clean-lock">含锁定</label>
      </div>
      <div class="hint" id="ap-clean-hint">同名同阶只留强化最高的那件（第一次点只统计）</div>

      <div class="sec">货币</div>
      <div class="btns b3">
        <button class="b" data-act="max">全拉满</button>
        <button class="b" data-act="ls">灵石+1亿</button>
        <button class="b" data-act="lj">灵晶+1亿</button>
        <button class="b" data-act="xy">仙玉+1亿</button>
        <button class="b" data-act="zero">清零</button>
      </div>

      <div class="sec">其它</div>
      <div class="btns">
        <button class="b" data-act="save">立即存档</button>
        <button class="b" data-act="shot">${HOST ? '导出存档' : '截图'}</button>
      </div>
    </div>
    <div class="ft"><span id="ap-blocked">拦截 0 次</span><span id="ap-tip">${HOST ? '面板已启用' : 'F9 隐藏'}</span></div>
  `;
  window.__alphaPanel = el;          // 必须先登记，否则会被上面的 appendChild 守卫吞掉
  document.body.appendChild(el);

  const $ = (id) => el.querySelector('#' + id);
  const dot = $('ap-dot');
  const listEl = $('ap-list');
  const qEl = $('ap-q');
  const valEl = $('ap-val');
  let selKey = null;
  let ZB_LIST = null;          // 15 件原版至宝的元数据（zbInit 填充）

  // ================= 工具 =================
  const fmt = (n) => {
    if (n === undefined || n === null) return '-';
    if (typeof n !== 'number') return String(n);
    if (Math.abs(n) >= 1e8) return (n / 1e8).toFixed(2) + '亿';
    if (Math.abs(n) >= 1e4) return (n / 1e4).toFixed(1) + '万';
    return String(Math.round(n * 100) / 100);
  };
  let tipTimer = null;
  function flash(msg, ok) {
    const tip = $('ap-tip');
    tip.textContent = msg;
    tip.style.color = ok === false ? '#e0a08a' : '#c9f0d9';
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => { tip.textContent = HOST ? '面板已启用' : 'F9 隐藏'; tip.style.color = ''; }, 1600);
  }

  // ================= 列表 =================
  const chipsEl = $('ap-cats');
  let activeCat = '全部';

  function catOf(k) {
    for (const c of CATS) {
      if (c.ids && c.ids.indexOf(k) >= 0) return c.t;
      if (c.re && new RegExp(c.re).test(k)) return c.t;
    }
    return '其它';
  }
  const CAT_ORDER = () => CATS.map(c => c.t).concat(['其它']);

  function renderChips(keys) {
    const counts = new Map();
    for (const k of keys) { const t = catOf(k); counts.set(t, (counts.get(t) || 0) + 1); }
    const order = CAT_ORDER();
    const items = [['全部', keys.length]].concat(
      [...counts.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
    );
    chipsEl.innerHTML = '';
    for (const [t, n] of items) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (t === activeCat ? ' on' : '');
      b.textContent = t + ' ' + n;
      b.addEventListener('click', () => { activeCat = t; buildRows(); });
      chipsEl.appendChild(b);
    }
  }

  function makeRow(k, inv) {
    const d = document.createElement('div');
    d.className = 'it' + (k === selKey ? ' sel' : '');
    d.dataset.k = k;
    const nm = nameOf(k);
    const cur = (inv[k] === undefined || inv[k] === null) ? 0 : inv[k];
    const blank = (inv[k] === undefined);
    d.innerHTML = '<span class="nm">' + (nm || k) +
      (nm ? '<i>' + k + '</i>' : '') + '</span><span class="ct"' +
      (blank ? ' style="color:#7d766a"' : '') + '>' + cur + '</span>';
    d.addEventListener('click', () => {
      selKey = k;
      const cur2 = (inv[k] === undefined || inv[k] === null) ? 0 : inv[k];
      valEl.value = String(Math.min(CAP_QTY, cur2 | 0));
      [...listEl.querySelectorAll('.it')].forEach(c => c.classList.toggle('sel', c.dataset.k === k));
      valEl.focus(); valEl.select();
    });
    return d;
  }

  function buildRows() {
    const st = S();
    if (!st || !st.inv) { listEl.innerHTML = '<div class="empty">等待捕获状态…</div>'; return; }
    const inv = st.inv;
    const q = (qEl.value || '').trim().toLowerCase();

    // 目录 ∪ 背包（没拥有的也能列出来，数量显示灰色 0）
    let keys = Array.from(new Set([...CATALOG, ...Object.keys(inv)]));
    if (q) {
      keys = keys.filter(k => {
        const nm = nameOf(k);
        return (nm && nm.toLowerCase().includes(q)) || k.toLowerCase().includes(q);
      });
    }
    renderChips(keys);

    let sel = keys;
    if (activeCat !== '全部') sel = keys.filter(k => catOf(k) === activeCat);

    if (!sel.length) {
      listEl.innerHTML = '<div class="empty">' +
        (q ? '这个分类里没有匹配 " ' + q + ' "' : '该分类为空') + '</div>';
      return;
    }

    // 按 CATS 顺序分组
    const g = new Map();
    for (const k of sel) {
      const t = catOf(k);
      if (!g.has(t)) g.set(t, []);
      g.get(t).push(k);
    }
    const frag = document.createDocumentFragment();
    let shown = 0;
    for (const t of CAT_ORDER()) {
      if (!g.has(t) || shown >= MAX_ROWS) continue;
      const arr = g.get(t);
      const h = document.createElement('div');
      h.className = 'grp';
      h.textContent = t + ' · ' + arr.length;
      frag.appendChild(h);
      for (const k of arr) {
        if (shown >= MAX_ROWS) break;
        frag.appendChild(makeRow(k, inv));
        shown++;
      }
    }
    listEl.innerHTML = '';
    listEl.appendChild(frag);
    if (sel.length > shown) {
      const more = document.createElement('div');
      more.className = 'empty';
      more.textContent = '…还有 ' + (sel.length - shown) + ' 项，继续输入可缩小范围';
      listEl.appendChild(more);
    }
  }

  function refreshCounts() {
    const st = S(); if (!st || !st.inv) return;
    listEl.querySelectorAll('.it').forEach(d => {
      const c = d.querySelector('.ct');
      if (c) c.textContent = st.inv[d.dataset.k] ?? 0;
    });
  }

  // ================= 动作 =================
  const acts = {
    max() { const st = S(); if (st) st.lingshi = st.lingjing = st.xianyu = 999999999; },
    ls() { const st = S(); if (st) st.lingshi = (st.lingshi || 0) + 100000000; },
    lj() { const st = S(); if (st) st.lingjing = (st.lingjing || 0) + 100000000; },
    xy() { const st = S(); if (st) st.xianyu = (st.xianyu || 0) + 100000000; },
    zero() { const st = S(); if (st) st.lingshi = st.lingjing = st.xianyu = 0; },
    save() {
      // iOS/Android 壳：交给原生落盘（localStorage 备份到 Documents）
      if (HOST && window.__wanguNative && window.__wanguNative.backup) {
        try { window.__wanguNative.backup(); flash('已备份到本机', true); }
        catch (e) { flash('备份失败', false); }
        return;
      }
      const st = S(); if (!st || !window.gameAPI) return flash('无 gameAPI', false);
      try {
        const s = JSON.stringify(st);
        const bytes = new TextEncoder().encode(s);
        let bin = '';
        for (const b of bytes) bin += String.fromCharCode(b);
        const r = window.gameAPI.write(btoa(bin));
        flash(r && r.ok ? '存档成功' : '存档失败', !!(r && r.ok));
      } catch (e) { flash('存档异常', false); }
    },
    shot() {
      if (HOST && window.__wanguNative && window.__wanguNative.export) {
        try { window.__wanguNative.export(); flash('正在导出…', true); }
        catch (e) { flash('导出失败', false); }
        return;
      }
      flash('用 CLI: python wangu_cdp.py shot');
    }
  };

  // ---------- 发装备（调用游戏自己的 genEquip / genEquipOfKind）----------
  const EQ_SLOTS = [['random', '随机'], ['weapon', '武器'], ['offhand', '副手'],
                    ['helmet', '头盔'], ['armor', '衣甲'], ['boots', '鞋履'],
                    ['necklace', '项链'], ['ring', '戒指']];
  const EQ_QUALS = [['white', '凡品'], ['green', '精品'], ['blue', '珍品'],
                    ['purple', '灵品'], ['gold', '仙品'], ['red', '神话'], ['zhibao', '至宝']];
  const EQ_BAG_CAP = 1000;

  function fillSelect(elx, arr, def) {
    elx.innerHTML = arr.map(([k, n]) =>
      '<option value="' + k + '"' + (k === def ? ' selected' : '') + '>' + n + '</option>').join('');
  }
  zbInit();
  hookCui();

  (function initEq() {
    fillSelect($('ap-eq-slot'), EQ_SLOTS, 'random');
    fillSelect($('ap-eq-q'), EQ_QUALS, 'zhibao');
    const grades = [];
    for (let g = 15; g >= 1; g--) grades.push([String(g), g + ' 级']);
    fillSelect($('ap-eq-grade'), grades, '15');
    // 记住上次选择
    try {
      const mem = JSON.parse(localStorage.getItem('__alphaEq') || '{}');
      if (mem.slot) $('ap-eq-slot').value = mem.slot;
      if (mem.q) $('ap-eq-q').value = mem.q;
      if (mem.grade) $('ap-eq-grade').value = mem.grade;
      if (typeof mem.perfect === 'boolean' && $('ap-eq-perfect')) {
        $('ap-eq-perfect').checked = mem.perfect;
      }
      if (typeof mem.best === 'boolean' && $('ap-eq-best')) {
        $('ap-eq-best').checked = mem.best;
      }
    } catch (e) {}
  })();

  function giveEquip(slots, qk, grade, n, perfect) {
    const st = S();
    if (!st || !st.eqBag) { flash('没捕获到状态', false); return 0; }
    if (typeof window.genEquipOfKind !== 'function' || typeof window.genEquip !== 'function') {
      flash('游戏生成器不可用', false);
      return 0;
    }
    let room = EQ_BAG_CAP - st.eqBag.length;
    if (room <= 0) { flash('装备背包已满(' + EQ_BAG_CAP + ')', false); return 0; }

    // 完美词条：游戏的数值 roll 全部走全局 rand(a,b)=a+random*(b-a)，
    // 生成期间把它改成返回上界 b，主属性/词条就都取满值；Math.random 不动，
    // 所以「抽哪几条词条」仍然随机，不会出现同一条词条重复。
    const origRand = window.rand;
    if (perfect && typeof origRand === 'function') {
      window.rand = function (a, b) { return b; };
    }
    let made = 0;
    try {
      for (const slot of slots) {
        for (let i = 0; i < n && made < room; i++) {
          let it = null;
          try {
            it = (slot === 'random')
              ? window.genEquip(grade, qk)
              : window.genEquipOfKind(slot, null, grade, qk);
          } catch (e) { break; }
          if (!it) break;
          it.locked = false;
          st.eqBag.push(it);
          made++;
        }
      }
    } finally {
      if (perfect && typeof origRand === 'function') window.rand = origRand;
    }
    return made;
  }

  // 从 n 个里取 k 个的全部组合（带上限，防爆炸）
  function combosOf(arr, k, limit) {
    const out = [];
    const idx = [];
    (function rec(start) {
      if (out.length >= limit) return;
      if (idx.length === k) { out.push(idx.map(i => arr[i])); return; }
      for (let i = start; i < arr.length; i++) {
        idx.push(i); rec(i + 1); idx.pop();
        if (out.length >= limit) return;
      }
    })(0);
    return out;
  }

  // 战力最优：先满值采样出该部位所有可能的词条键与满值，
  // 再穷举 C(键数, 词条数) 种组合，用游戏自己的 bagComparePower 打分取最高
  function makeBestEquip(slot, qk, grade, samples) {
    samples = samples || 500;      // 采样够多才能保证稀有词条（穿透/吸血/反伤）不被漏掉
    // 副手有两个变体（镜/珠），主属性不同，必须分别求最优再取战力高的
    if (slot === 'offhand') {
      const a = makeBestEquipOne('offhand', 'mirror', qk, grade, samples);
      const b = makeBestEquipOne('offhand', 'pearl', qk, grade, samples);
      if (!a) return b;
      if (!b) return a;
      let sa = -Infinity, sb = -Infinity;
      try { sa = window.bagComparePower(a); } catch (e) {}
      try { sb = window.bagComparePower(b); } catch (e) {}
      return (sa >= sb) ? a : b;
    }
    return makeBestEquipOne(slot, null, qk, grade, samples);
  }

  function makeBestEquipOne(slot, variant, qk, grade, samples) {
    const orig = window.rand;
    const hasRand = typeof orig === 'function';
    if (hasRand) window.rand = function (a, b) { return b; };
    let base = null, meta = {}, vals = {};
    try {
      for (let i = 0; i < samples; i++) {
        const it = (slot === 'random')
          ? window.genEquip(grade, qk)
          : window.genEquipOfKind(slot, variant, grade, qk);
        if (!it) break;
        if (!base) base = it;
        (it.affixes || []).forEach(a => {
          meta[a.k] = { n: a.n, t: a.t };
          vals[a.k] = Math.max(vals[a.k] || 0, a.val);
        });
      }
    } finally { if (hasRand) window.rand = orig; }

    if (!base) return null;
    const keys = Object.keys(vals);
    const need = (base.affixes || []).length;
    if (!need || keys.length < need || typeof window.bagComparePower !== 'function') {
      base.locked = false; base.id = 'e' + Math.random().toString(36).slice(2, 8);
      return base;
    }
    const list = combosOf(keys, need, 8000);
    let best = null, bestScore = -Infinity;
    for (let ci = 0; ci < list.length; ci++) {
      const combo = list[ci];
      const cand = JSON.parse(JSON.stringify(base));
      cand.affixes = combo.map(k => ({ k: k, n: meta[k].n, t: meta[k].t, val: vals[k] }));
      let sc;
      try { sc = window.bagComparePower(cand); } catch (e) { continue; }
      if (typeof sc === 'number' && sc > bestScore) { bestScore = sc; best = cand; }
    }
    if (!best) best = base;
    best.id = 'e' + Math.random().toString(36).slice(2, 8);   // 避免和 base 撞 id
    best.locked = false;
    best.__pow = bestScore;                                    // 调试用
    return best;
  }

  // ---------- 保住滚动位置：游戏重绘会把页面弹回顶部 ----------
  (function hookRender() {
    if (window.__wanguRenderHook) return;
    const orig = window.render;
    if (typeof orig !== 'function') return;
    window.render = function () {
      const m = document.querySelector('.main');
      const bag = document.querySelector('#view .eq-bag-list');
      const det = document.querySelector('#view .equip-detail');
      const s1 = m ? m.scrollTop : 0;
      const s2 = bag ? bag.scrollTop : 0;
      const s3 = det ? det.scrollTop : 0;
      const r = orig.apply(this, arguments);
      requestAnimationFrame(function () {
        const m2 = document.querySelector('.main');
        if (m2 && s1) m2.scrollTop = s1;
        const b2 = document.querySelector('#view .eq-bag-list');
        if (b2 && s2) b2.scrollTop = s2;
        const d2 = document.querySelector('#view .equip-detail');
        if (d2 && s3) d2.scrollTop = s3;
      });
      return r;
    };
    window.__wanguRenderHook = true;
  })();

  // ---------- 窄屏自适应 ----------
  // 手机/平板：让游戏走它自己的移动端排版（移除 reso-fit 固定分辨率缩放），
  // 并修正三处布局问题：app-shell 被 16:9 锁宽、装备页背包列表高度塌成 0。
  (function fitNarrowLayout() {
    if (document.getElementById('ap-gamefix')) return;
    const st = document.createElement('style');
    st.id = 'ap-gamefix';
    st.textContent = `
/* 导航红点若带 margin-left:auto 会把该行文字顶到左边（洞府），并影响对齐 */
.nav .tab{position:relative !important}
.nav .tab .reddot{margin-left:0 !important;position:absolute !important;right:8px !important;
  top:50% !important;transform:translateY(-50%) !important}
@media (max-width:960px){
  .app-shell{aspect-ratio:auto !important;width:100vw !important;max-width:none !important;
    height:100vh !important;transform:none !important;
    grid-template-columns:150px minmax(0,1fr) !important}
  .nav{padding:5px 4px !important}
  .nav .tab{padding:5px 2px !important;font-size:11.5px !important;gap:5px !important;min-height:0 !important}
  .equip-grid3{grid-template-columns:1.3fr .9fr !important;grid-template-rows:auto auto !important;
    height:auto !important;min-height:0 !important;gap:7px !important}
  .eg-doll{height:176px !important;min-height:0 !important;overflow-y:auto !important}
  .eg-detail{height:176px !important;min-height:0 !important}
  .eg-detail .equip-detail{overflow-y:auto !important}
  .card.eg-bag{height:auto !important;overflow:visible !important}
  .card.eg-bag .eq-bag-list{flex:0 0 auto !important;height:168px !important;max-height:none !important;
    overflow-y:auto !important;-webkit-overflow-scrolling:touch}
  .eg-mats{padding:6px 9px !important}
  .eg-mats h3{font-size:12px !important;margin-bottom:1px !important}
  .eg-mats .muted{font-size:9.5px !important;margin-bottom:3px !important}
  .eg-mats .eq-material-grid{gap:5px !important}
  .eg-mats .eq-card{min-height:0 !important;padding:4px 6px !important}
  .eg-mats .eq-card .eq-title{font-size:11px !important;line-height:1.2 !important}
  .eg-mats .eq-card .eq-affix{display:none !important}
  .eg-mats .eq-card .eq-btns{display:flex !important;flex-direction:row !important;
    gap:4px !important;margin-top:4px !important}
  .eg-mats .eq-card .eq-btns button{padding:2px 4px !important;font-size:9px !important;
    min-height:0 !important;line-height:1.2 !important}
  /* 禁用态的说明性按钮（"当前等级必成，无需辅材"）在窄屏纯占地方，隐藏 */
  .eg-mats .eq-card .eq-btns button[disabled]{display:none !important}
  #alpha-panel{width:min(46vw,286px) !important;max-height:56vh !important;top:40px !important;right:8px !important}
  #alpha-panel .bd{padding:8px 9px 10px !important}
  #alpha-panel .hd{padding:7px 9px !important}
}
`;
    (document.head || document.documentElement).appendChild(st);

    const applyMobile = () => {
      try {
        if (window.innerWidth > 960) return;
        const shell = document.querySelector('.app-shell');
        if (!shell) return;
        document.body.classList.remove('reso-fit');
        ['width', 'height', 'maxWidth', 'aspectRatio', 'transform',
         'transformOrigin', 'borderRadius', 'border', 'boxShadow', 'flex']
          .forEach(k => { shell.style[k] = ''; });
      } catch (e) {}
    };
    applyMobile();
    [300, 1200, 3000].forEach(t => setTimeout(applyMobile, t));
    window.addEventListener('resize', () => setTimeout(applyMobile, 60));
  })();

  // ---------- 原版至宝（15 件）----------

  function zbInit() {
    if (typeof window.genZhibao !== 'function') return;
    const arr = [];
    for (let i = 0; i < 15; i++) {
      try {
        const it = window.genZhibao(i);
        arr.push({ i: i, zb: it.zb, name: it.name, slot: it.slot, grade: it.grade, zbig: it.zbig });
      } catch (e) {}
    }
    if (!arr.length) return;
    ZB_LIST = arr;
    fillSelect($('ap-zb-sel'), arr.map(z => [String(z.i), z.name]), '14');
    zbRefresh();
  }

  function zbOwned(z) {
    const st = S(); if (!st) return false;
    const bag = st.eqBag || [];
    if (bag.some(i => i.zb === z.zb)) return true;
    const eq = st.equipment || {};
    for (const k in eq) { if (eq[k] && eq[k].zb === z.zb) return true; }
    return false;
  }

  // 至宝：数值固定（满 Roll ×1.2），只有"抽哪几条副词条"随机
  // 「战力最优」= 采样找出专属词条 + 全部候选词条，穷举组合用 bagComparePower 取最高
  function zbBest(z, samples) {
    const base = { key: z.zb, name: z.name, slot: z.slot, big: z.zbig };
    const N = samples || 400;
    const freq = {}, vals = {}, meta = {};
    let baseItem = null;
    for (let i = 0; i < N; i++) {
      let it = null;
      try { it = window.genZhibaoOf(Object.assign({}, base), 0); } catch (e) { break; }
      if (!it) break;
      if (!baseItem) baseItem = it;
      (it.affixes || []).forEach(a => {
        freq[a.k] = (freq[a.k] || 0) + 1;
        vals[a.k] = a.val;
        meta[a.k] = { n: a.n, t: a.t };
      });
    }
    if (!baseItem) return null;
    const keys = Object.keys(freq);
    const special = keys.filter(k => freq[k] >= N);      // 100% 出现 = 专属词条，必须保留
    const others = keys.filter(k => freq[k] < N);
    const need = (baseItem.affixes || []).length - special.length;
    if (need <= 0 || others.length < need) return baseItem;
    const list = combosOf(others, need, 5000);
    let best = null, bestSc = -Infinity;
    for (let ci = 0; ci < list.length; ci++) {
      const cand = JSON.parse(JSON.stringify(baseItem));
      cand.affixes = special.concat(list[ci]).map(k => ({ k: k, n: meta[k].n, t: meta[k].t, val: vals[k] }));
      let sc;
      try { sc = window.bagComparePower(cand); } catch (e) { continue; }
      if (typeof sc === 'number' && sc > bestSc) { bestSc = sc; best = cand; }
    }
    return best || baseItem;
  }

  // 把某件至宝的词条重算为最优（原地改写，保留 id/强化/专属词条）
  function zbOptimizeItem(it, samples) {
    if (!it || !it.zb || typeof window.genZhibaoOf !== 'function') return false;
    const base = { key: it.zb, name: it.name, slot: it.slot, big: it.zbig };
    const N = samples || 260;
    const freq = {}, vals = {}, meta = {};
    for (let i = 0; i < N; i++) {
      let sp = null;
      try { sp = window.genZhibaoOf(Object.assign({}, base), it.zbig); } catch (e) { break; }
      if (!sp) break;
      (sp.affixes || []).forEach(a => {
        freq[a.k] = (freq[a.k] || 0) + 1;
        vals[a.k] = a.val;
        meta[a.k] = { n: a.n, t: a.t };
      });
    }
    const keys = Object.keys(freq);
    if (!keys.length) return false;
    const special = keys.filter(k => freq[k] >= N);
    const others = keys.filter(k => freq[k] < N);
    const need = (it.affixes || []).length - special.length;
    if (need < 0) return false;
    if (need === 0) { it.affixes = special.map(k => ({ k: k, n: meta[k].n, t: meta[k].t, val: vals[k] })); return true; }
    if (others.length < need) return false;
    const list = combosOf(others, need, 5000);
    let bestAff = null, bestSc = -Infinity;
    for (let ci = 0; ci < list.length; ci++) {
      const aff = special.concat(list[ci]).map(k => ({ k: k, n: meta[k].n, t: meta[k].t, val: vals[k] }));
      const clone = JSON.parse(JSON.stringify(it));
      clone.affixes = aff;
      let sc;
      try { sc = window.bagComparePower(clone); } catch (e) { continue; }
      if (typeof sc === 'number' && sc > bestSc) { bestSc = sc; bestAff = aff; }
    }
    if (!bestAff) return false;
    it.affixes = bestAff;
    return true;
  }

  // 钩住淬升：useHundun 内部会用 genZhibaoOf 重随机词条，返回后立刻改回最优
  function hookCui() {
    if (window.__wanguCuiHook) return;
    const orig = window.useHundun;
    if (typeof orig !== 'function') return;
    window.useHundun = function (id) {
      const r = orig.apply(this, arguments);
      try {
        if (!($('ap-zb-auto') && $('ap-zb-auto').checked)) return r;
        const st = S();
        let it = null;
        if (st) {
          const eq = st.equipment || {};
          for (const k in eq) { const e = eq[k]; if (e && e.id === id) { it = e; break; } }
          if (!it) it = (st.eqBag || []).find(e => e.id === id);
        }
        if (it && it.zb && zbOptimizeItem(it, 260)) {
          if (typeof window.render === 'function') window.render();
          if (typeof window.save === 'function') window.save();
          flash('淬升后已自动改为最优词条', true);
        }
      } catch (e) {}
      return r;
    };
    window.__wanguCuiHook = true;
  }

  function zbGrant(z, wantBest) {
    const st = S(); if (!st || !st.eqBag) return null;
    if (typeof window.genZhibaoOf !== 'function') return null;
    if (st.eqBag.length >= EQ_BAG_CAP) return null;
    let it = null;
    if (wantBest) {
      it = zbBest(z, 400);
    } else {
      try { it = window.genZhibaoOf({ key: z.zb, name: z.name, slot: z.slot, big: z.zbig }, 0); }
      catch (e) { return null; }
    }
    if (!it) return null;
    it.id = 'z' + Math.random().toString(36).slice(2, 8);
    it.locked = false;
    st.eqBag.push(it);
    return it;
  }

  function zbRefresh() {
    if (!ZB_LIST) return;
    const owned = ZB_LIST.filter(zbOwned).length;
    const el2 = $('ap-zb-own');
    if (el2) el2.textContent = owned + '/' + ZB_LIST.length;
    const miss = ZB_LIST.filter(z => !zbOwned(z)).map(z => z.name);
    const hint = $('ap-zb-hint');
    if (hint) {
      hint.textContent = miss.length ? ('缺：' + miss.slice(0, 6).join('、') + (miss.length > 6 ? ' 等' : ''))
                                     : '15 件已集齐';
    }
  }

  $('ap-zb-go').addEventListener('click', function (e) {
    e.stopPropagation();
    if (!ZB_LIST) { flash('至宝数据不可用', false); return; }
    const z = ZB_LIST[parseInt($('ap-zb-sel').value, 10)];
    const wantBest = !!($('ap-zb-best') && $('ap-zb-best').checked);
    const it = zbGrant(z, wantBest);
    if (!it) { flash('发放失败（背包满？）', false); return; }
    flash('已发 ' + it.name + ' · ' + it.grade + ' 级' + (wantBest ? ' · 战力最优' : ''), true);
    zbRefresh();
    $('ap-eq-hint').textContent = '装备背包 ' + S().eqBag.length + ' / ' + EQ_BAG_CAP;
  });

  // 现有至宝全部刷成最优
  $('ap-zb-fixall').addEventListener('click', function (e) {
    e.stopPropagation();
    const st = S(); if (!st) return;
    const all = [];
    const eq = st.equipment || {};
    for (const k in eq) { if (eq[k] && eq[k].zb) all.push(eq[k]); }
    (st.eqBag || []).forEach(it => { if (it && it.zb) all.push(it); });
    if (!all.length) { flash('没有至宝', false); return; }
    let ok = 0;
    for (const it of all) { if (zbOptimizeItem(it, 220)) ok++; }
    try { if (window.render) window.render(); if (window.save) window.save(); } catch (e) {}
    flash('已优化 ' + ok + ' / ' + all.length + ' 件至宝', true);
  });

  // ---------- 清理重复装备 ----------
  let cleanArmed = false, cleanTimer = null, cleanPlan = null;

  function planCleanup(includeLocked) {
    const st = S();
    if (!st || !st.eqBag) return null;
    const groups = {};
    (st.eqBag || []).forEach(it => {
      if (it.zb) return;                       // 原版至宝（15 件）不参与清理
      const key = (it.name || '') + '|' + (it.q || '') + '|' + (it.grade || 0);
      (groups[key] = groups[key] || []).push(it);
    });
    const doomed = [];
    let groupsHit = 0;
    for (const key in groups) {
      const arr = groups[key];
      if (arr.length < 2) continue;
      groupsHit++;
      // 排序：强化等级高优先；同强化比战力
      arr.sort((a, b) => {
        const de = (b.enh || 0) - (a.enh || 0);
        if (de) return de;
        const pa = (function () { try { return window.bagComparePower(a) || 0; } catch (e) { return 0; } })();
        const pb = (function () { try { return window.bagComparePower(b) || 0; } catch (e) { return 0; } })();
        return pb - pa;
      });
      for (let i = 1; i < arr.length; i++) {
        if (!arr[i].locked || includeLocked) doomed.push(arr[i].id);
      }
    }
    return { groups: groupsHit, count: doomed.length, ids: doomed };
  }

  function doCleanup(plan) {
    const st = S();
    if (!st || !st.eqBag) return null;
    if (typeof window.decomposeEquipmentBatch !== 'function') return null;
    const ids = {};
    plan.ids.forEach(id => { ids[id] = 1; });
    // decomposeEquipmentBatch 会跳过 locked，所以先把计划内的解开
    (st.eqBag || []).forEach(it => { if (ids[it.id]) it.locked = false; });
    return window.decomposeEquipmentBatch(function (it) { return !!ids[it.id]; }, true);
  }

  $('ap-clean').addEventListener('click', function (e) {
    e.stopPropagation();
    const hint = $('ap-clean-hint');
    if (cleanArmed && cleanPlan) {
      // 第二次点击：执行
      const r = doCleanup(cleanPlan);
      cleanArmed = false;
      cleanPlan = null;
      if (cleanTimer) { clearTimeout(cleanTimer); cleanTimer = null; }
      if (!r) { flash('分解失败', false); return; }
      hint.textContent = '已分解 ' + r.count + ' 件 · 得 ' + fmt(r.lingshi) + ' 灵石' +
                         (r.enhance ? ' · 强化石 ×' + r.enhance : '');
      flash('已分解 ' + r.count + ' 件', true);
      return;
    }
    // 第一次点击：只统计
    const includeLocked = !!($('ap-clean-lock') && $('ap-clean-lock').checked);
    cleanPlan = planCleanup(includeLocked);
    if (!cleanPlan) { flash('没捕获到状态', false); return; }
    if (!cleanPlan.count) { hint.textContent = '没有可清理的重复装备'; flash('无需清理', true); return; }
    cleanArmed = true;
    hint.textContent = '将分解 ' + cleanPlan.count + ' 件（' + cleanPlan.groups + ' 组重复' +
                       (includeLocked ? '，含锁定' : '，跳过锁定') + '）· 再点一次执行';
    flash('再点一次确认（6 秒内）', true);
    if (cleanTimer) clearTimeout(cleanTimer);
    cleanTimer = setTimeout(function () {
      cleanArmed = false; cleanPlan = null;
      $('ap-clean-hint').textContent = '同名同阶只留强化最高的那件（第一次点只统计）';
    }, 6000);
  });

  function eqFire() {
    const slotSel = $('ap-eq-slot').value;
    const qk = $('ap-eq-q').value;
    const grade = Math.min(15, Math.max(1, parseInt($('ap-eq-grade').value, 10) || 15));
    const n = Math.min(10, Math.max(1, parseInt($('ap-eq-n').value, 10) || 1));
    const perfect = !!($('ap-eq-perfect') && $('ap-eq-perfect').checked);
    const wantBest = !!($('ap-eq-best') && $('ap-eq-best').checked);
    const qn = (EQ_QUALS.find(q => q[0] === qk) || [, qk])[1];

    if (wantBest) {
      const st = S();
      if (!st || !st.eqBag) { flash('没捕获到状态', false); return; }
      if (st.eqBag.length >= EQ_BAG_CAP) { flash('装备背包已满', false); return; }
      const it = makeBestEquip(slotSel, qk, grade, 220);
      if (!it) { flash('生成失败', false); return; }
      st.eqBag.push(it);
      const keys = (it.affixes || []).map(a => a.k).join('/');
      flash('战力最优 → ' + keys, true);
      $('ap-eq-hint').textContent = '装备背包 ' + st.eqBag.length + ' / ' + EQ_BAG_CAP + ' · ' + keys;
      return;
    }

    const made = giveEquip([slotSel], qk, grade, n, perfect);
    if (made > 0) {
      flash('已发 ' + made + ' 件 · ' + qn + ' ' + grade + ' 级' + (perfect ? ' · 满值' : ''), true);
      $('ap-eq-hint').textContent = '装备背包 ' + S().eqBag.length + ' / ' + EQ_BAG_CAP;
      try {
        localStorage.setItem('__alphaEq', JSON.stringify({
          slot: slotSel, q: qk, grade: grade, perfect: perfect,
          best: wantBest
        }));
      } catch (e) {}
    }
  }

  $('ap-eq-go').addEventListener('click', (e) => { e.stopPropagation(); eqFire(); });

  el.querySelectorAll('button.b[data-act]').forEach(b => {
    b.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const f = acts[b.dataset.act];
      if (f) { f(); refreshCounts(); }
    });
  });

  // 搜索
  qEl.addEventListener('input', () => { buildRows(); });
  qEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') { buildRows(); } });

  // 刷新名字
  $('ap-refresh').addEventListener('click', () => {
    const n = harvestNames();
    buildRows();
    flash(n ? '抓到 ' + n + ' 个名称' : '没抓到（先打开背包页）', n > 0);
  });

  // 设定数量
  function applyQty() {
    if (!selKey) return flash('先选一个道具', false);
    let v = Number(valEl.value);
    if (!Number.isFinite(v)) return flash('数量无效', false);
    v = Math.floor(v);
    if (v < 0) v = 0;
    if (v > CAP_QTY) { v = CAP_QTY; valEl.value = String(v); flash('已截断到上限 ' + CAP_QTY, false); }
    setQty(selKey, v);
    refreshCounts();
    flash((nameOf(selKey) || selKey) + ' → ' + v, true);
  }
  $('ap-apply').addEventListener('click', applyQty);
  valEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); applyQty(); }
    e.stopPropagation();
  });

  // 开关：不消耗
  const swNC = $('ap-nc');
  swNC.addEventListener('click', () => {
    const on = !swNC.classList.contains('on');
    swNC.classList.toggle('on', on);
    if (on) {
      window.__ncOn = true;
      const n = trapAll();
      if (!window.__ncTimer) {
        window.__ncTimer = setInterval(() => {
          if (!window.__ncOn) return;
          if (S() && S().inv) trapAll();
        }, 400);
      }
      flash('已开启（' + n + ' 项）');
    } else {
      window.__ncOn = false;
      if (window.__ncTimer) { clearInterval(window.__ncTimer); window.__ncTimer = null; }
      untrapAll();
      flash('已关闭');
    }
  });

  // 开关：数值锁定
  const swLock = $('ap-lock');
  let lockOn = false, lockVals = null;
  swLock.addEventListener('click', () => {
    lockOn = !swLock.classList.contains('on');
    swLock.classList.toggle('on', lockOn);
    const st = S();
    lockVals = lockOn && st ? { lingshi: st.lingshi, lingjing: st.lingjing, xianyu: st.xianyu } : null;
    flash(lockOn ? '数值已锁定' : '锁定解除');
  });

  // 折叠 / 关闭

  // 读取 transform 缩放系数（没有则为 1）—— 面板与悬浮球共用
  const compScale = (node) => {
    const m = /scale\(([\d.]+)\)/.exec(node.style.transform || '');
    return m ? parseFloat(m[1]) : 1;
  };

  // 拖拽
  let drag = null;
  const hd = el.querySelector('.hd');
  hd.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    const r = el.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    e.preventDefault();
  });
  // 触摸拖拽：手机上手指按住标题栏即可移动面板
  hd.addEventListener('touchstart', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    const t = e.touches[0], r = el.getBoundingClientRect();
    drag = { dx: t.clientX - r.left, dy: t.clientY - r.top };
    el.style.right = 'auto';
    el.style.left = r.left + 'px';
    el.style.top = r.top + 'px';
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  hd.addEventListener('touchmove', (e) => {
    if (!drag) return;
    const t = e.touches[0];
    const z = compScale(el);
    const w = el.offsetWidth * z, h = el.offsetHeight * z;   // 视觉尺寸
    let x = t.clientX - drag.dx, y = t.clientY - drag.dy;
    x = Math.max(0, Math.min(window.innerWidth - w, x));
    y = Math.max(0, Math.min(window.innerHeight - 40, y));
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.right = 'auto';
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  hd.addEventListener('touchend', () => {
    if (drag) savePanelPos();
    drag = null;
  }, { passive: true });
  window.addEventListener('mousemove', (e) => {
    if (!drag) return;
    el.style.left = (e.clientX - drag.dx) + 'px';
    el.style.top = (e.clientY - drag.dy) + 'px';
    el.style.right = 'auto';
  });
  const savePanelPos = () => {
    try {
      localStorage.setItem('__alphaPanelPos', JSON.stringify({
        x: parseFloat(el.style.left) || 0,
        y: parseFloat(el.style.top) || 0,
        z: compScale(el)
      }));
    } catch (e) {}
  };
  window.addEventListener('mouseup', () => {
    if (drag) savePanelPos();
    drag = null;
  });
  // 面板位置还原（面板被重新注入时也能回原位）
  try {
    const sp = JSON.parse(localStorage.getItem('__alphaPanelPos') || 'null');
    if (sp && typeof sp.x === 'number' && sp.x >= 0) {
      el.style.left = sp.x + 'px';
      el.style.top = sp.y + 'px';
      el.style.right = 'auto';
    }
  } catch (e) {}

  // F9 显隐
  window.addEventListener('keydown', (e) => {
    if (e.key === 'F9') {
      el.style.display = el.style.display === 'none' ? '' : 'none';
      e.preventDefault();
    }
  }, true);

  // ================= 刷新 =================
  let tick = 0;
  function refresh() {
    const st = S();
    const ok = !!(st && st.inv);
    dot.classList.toggle('bad', !ok);
    if (ok) {
      $('ap-stage').textContent = st.stage + ' / ' + MAX_STAGE;
      $('ap-cult').textContent = fmt(st.cult);
      $('ap-lingshi').textContent = fmt(st.lingshi);
      $('ap-lingjing').textContent = fmt(st.lingjing);
      $('ap-xianyu').textContent = fmt(st.xianyu);
      if (lockOn && lockVals) {
        st.lingshi = Math.max(st.lingshi || 0, lockVals.lingshi);
        st.lingjing = Math.max(st.lingjing || 0, lockVals.lingjing);
        st.xianyu = Math.max(st.xianyu || 0, lockVals.xianyu);
      }
      if (++tick % 6 === 0) refreshCounts();
    } else {
      ensureCap();
      ['ap-stage', 'ap-cult', 'ap-lingshi', 'ap-lingjing', 'ap-xianyu']
        .forEach(i => { $(i).textContent = '捕获中…'; });
    }
    swNC.classList.toggle('on', !!window.__ncOn);
    $('ap-blocked').textContent = '拦截 ' + (window.__ncBlocked || 0) + ' 次';
    if (ok && (tick % 10 === 0)) {
      zbRefresh();
      const eqh = $('ap-eq-hint');
      if (eqh && st.eqBag) eqh.textContent = '装备背包 ' + st.eqBag.length + ' / 1000';
    }
  }

  // ---------- 宿主模式：右下悬浮球（手机上没键盘，靠它开关面板）----------
  if (HOST) {
    const tab = document.createElement('div');
    tab.id = 'ap-tab';
    tab.textContent = '辅';
    Object.assign(tab.style, {
      position: 'fixed', right: '10px', bottom: '76px', width: '42px', height: '42px',
      borderRadius: '21px', zIndex: '2147483001', display: 'flex',
      alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
      WebkitUserSelect: 'none', userSelect: 'none', touchAction: 'manipulation',
      background: 'rgba(12,17,14,.82)', color: '#e8d5a2',
      border: '1px solid rgba(230,207,146,.45)',
      boxShadow: '0 4px 14px rgba(0,0,0,.45)',
      font: '700 15px/1 "PingFang SC","Microsoft YaHei",sans-serif',
      WebkitBackdropFilter: 'blur(6px)', backdropFilter: 'blur(6px)'
    });
    // 悬浮球：点按开关面板，拖动可移动（位置记忆到 localStorage）
    const TAB_SIZE = 42;
    const applyTabPos = (x, y) => {
      const z = compScale(tab);
      const maxX = Math.max(4, window.innerWidth - TAB_SIZE * z - 4);
      const maxY = Math.max(4, window.innerHeight - TAB_SIZE * z - 4);
      const px = Math.min(maxX, Math.max(4, x));
      const py = Math.min(maxY, Math.max(4, y));
      tab.style.left = px + 'px';
      tab.style.top = py + 'px';
      tab.style.right = 'auto';
      tab.style.bottom = 'auto';
    };
    let tabPosTimer = null;
    const saveTabPosNow = () => {
      try {
        localStorage.setItem('__alphaTabPos', JSON.stringify({
          x: parseFloat(tab.style.left) || 0,
          y: parseFloat(tab.style.top) || 0,
          z: compScale(tab)
        }));
      } catch (e) {}
    };
    const saveTabPosSoon = () => {
      if (tabPosTimer) return;
      tabPosTimer = setTimeout(() => { tabPosTimer = null; saveTabPosNow(); }, 120);
    };
    const restoreTabPos = () => {
      try {
        const saved = JSON.parse(localStorage.getItem('__alphaTabPos') || 'null');
        if (!saved || typeof saved.x !== 'number') return false;
        applyTabPos(saved.x, saved.y);
        return true;
      } catch (e) { return false; }
    };
    restoreTabPos();

    let tabDrag = null, tabMoved = false;
    tab.addEventListener('touchstart', (e) => {
      e.stopPropagation();
      const t = e.touches[0], r = tab.getBoundingClientRect();
      tabDrag = { dx: t.clientX - r.left, dy: t.clientY - r.top, sx: t.clientX, sy: t.clientY };
      tabMoved = false;
    }, { passive: false });
    tab.addEventListener('touchmove', (e) => {
      if (!tabDrag) return;
      const t = e.touches[0];
      if (!tabMoved && Math.abs(t.clientX - tabDrag.sx) + Math.abs(t.clientY - tabDrag.sy) > 10) tabMoved = true;
      if (!tabMoved) return;
      // 面板做过 1/scale 的 zoom 补偿，left/top 是「未缩放」坐标，
      // 手指位移是缩放后的，所以要先除以 zoom，否则会跟手过快
      applyTabPos(t.clientX - tabDrag.dx, t.clientY - tabDrag.dy);
      saveTabPosSoon();                       // 拖动过程中就落盘，防止中途被重置
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    tab.addEventListener('touchend', (e) => {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
      if (tabMoved) {
        saveTabPosNow();
        tabDrag = null; tabMoved = false;
        return;
      }
      tabDrag = null;
      const hidden = el.style.display === 'none';
      el.style.display = hidden ? '' : 'none';
      tab.style.opacity = hidden ? '1' : '.55';
    }, { passive: false });
    tab.addEventListener('click', (e) => { e.stopPropagation(); if (e.cancelable) e.preventDefault(); });
    // 页面若被整体缩小（PC 比例模式），把面板按 1/scale 放大，保证字号可读
    (function compensateZoom() {
      // Android：WebView 的 initialScale 会体现在 visualViewport.scale
      // iOS：页面本身不缩放，但 WebView 被裁成 16:9 黑边窗口，按 16:9 反推
      const vv = window.visualViewport;
      let z = 1;
      if (vv && vv.scale && vv.scale < 0.95) {
        z = 1 / vv.scale;
      } else {
        const sw = window.screen.width || 0, sh = window.screen.height || 0;
        const frameW = Math.min(sw, sh * 16 / 9);
        if (frameW > 100) z = window.innerWidth / frameW;
      }
      if (!(z > 1.05)) return;
      // 用 transform 而不是 zoom：zoom 会连 left/top 一起缩放，
      // 拖动时偏移量坐标系错乱（元素会直接跳到目标位置而不是跟手）
      const scaleIt = (node) => {
        node.style.transformOrigin = 'top left';
        node.style.transform = 'scale(' + z.toFixed(3) + ')';
      };
      scaleIt(el);
      scaleIt(tab);
      el.style.maxHeight = Math.round((window.innerHeight / z) * 0.62) + 'px';
      el.style.right = '6px';
      el.style.top = '22px';
    })();

    window.__alphaPanelToggle = () => {
      const hidden = el.style.display === 'none';
      el.style.display = hidden ? '' : 'none';
      tab.style.opacity = hidden ? '1' : '.55';
    };
    document.body.appendChild(tab);
    window.__alphaTab = tab;
    setInterval(() => {
      if (window.__alphaTab !== tab) return;
      if (!document.body.contains(tab)) document.body.appendChild(tab);
      // 位置被清掉（例如面板被重新注入/重建）就还原回去
      if (!tab.style.left || !tab.style.top) {
        if (!restoreTabPos()) { applyTabPos(window.innerWidth - 60, window.innerHeight - 120); }
      }
    }, 1500);
  }

  // 面板被游戏重绘冲掉时自动重挂
  setInterval(() => {
    if (window.__alphaPanel !== el) return;   // 已被新实例接管，别再把自己塞回来
    if (!document.body.contains(el)) document.body.appendChild(el);
  }, 1500);

  // 首次注入时顺手抓一次名字
  setTimeout(harvestNames, 300);

  setInterval(refresh, 500);
  refresh();
  buildRows();

  return 'panel v2 ok | host=' + (HOST || 'cdp') + ' | cap=' + !!(window.__alphaCap) + ' | names=' + Object.keys(window.__alphaNames).length;
})()
