import { get } from "wtk"

const translates = {
  shen_diaochan: "神貂蝉",
  shen_diaochan_prefix: "神",
  meihun: "魅魂",
  meihun_info:
    "结束阶段或当你成为【杀】的目标后，你可以令一名其他角色交给你一张你声明的花色的牌，若其没有，你观看其手牌，然后弃置其中一张。",
  huoxin_control: "惑心",
  huoxin: "惑心",
  huoxin_info:
    "出牌阶段限一次，你可以展示两张花色相同的手牌并分别交给两名其他角色，然后令这两名角色拼点，没赢的角色获得1枚“魅惑”。拥有至少2枚“魅惑”的角色回合即将开始时，其弃其所有“魅惑”，此回合改为由你操控。",

  shen_dianwei: "神典韦",
  shen_dianwei_prefix: "神",
  juanjia: "捐甲",
  juanjia_info:
    "锁定技，游戏开始时，废除你的防具栏，然后你获得一个额外的武器栏。",
  qiexie: "挈挟",
  qiexie_info: `锁定技，准备阶段，你在剩余武将牌堆中随机观看五张武将牌，然后选择其中任意张当${get.poptip(
    {
      id: "qiexie_equip1",
      name: "武器牌",
      type: "character",
      info: "1.无花色点数且攻击范围为牌上的体力上限；<br>2.武器效果为牌上描述中含有“【杀】”的无类型标签或仅有锁定技标签的技能；<br>3.此牌离开你的装备区时你令之销毁。",
    },
  )}置入装备区。`,
  cuijue: "摧决",
  cuijue_info:
    "每回合对每名角色限一次，出牌阶段，你可以弃置一张牌，然后对一名攻击范围内距离最远的其他角色造成1点伤害。",

  shen_jiaxu: "神贾诩",
  shen_jiaxu_prefix: "神",
  jxlianpo: "炼魄",
  jxlianpo_info:
    "锁定技，若场上最大阵营为：反贼，其他角色手牌上限-1，所有角色使用【杀】的次数和攻击范围+1；主忠，其他角色不能对其以外的角色使用【桃】。若有多个最大阵营，其他角色死亡后，杀死其的角色摸两张牌或回复1点体力。每轮开始时，你展示一张未加入游戏或死亡角色的身份牌，本轮该阵营角色数视为+1。",
  zhaoluan: "兆乱",
  zhaoluan_info:
    "限定技，当一名角色于濒死状态失救时，你可以令其加3点体力上限并失去所有非锁定技，然后其将体力回复至3点并摸四张牌，本局游戏你可以令其减1点体力上限并对一名你选择的角色造成1点伤害（出牌阶段每名角色限一次）。",

  shen_huangyueying: "神黄月英",
  shen_huangyueying_prefix: "神",
  cangqiao: "藏巧",
  cangqiao_info:
    "每轮开始时，你可以获得游戏外或弃牌堆中的【折戟】、【女装】、【驽马】各至多一张；当你使用上述牌时，你可以将手牌摸至体力上限。",
  shenji: "神机",
  shenji_info:
    "每回合限一次，当以你为唯一目标的黑色牌结算结束后，你可以将场上一张装备牌当未以此法使用过的延时锦囊牌使用（均使用过后重置）；判定区里有此类锦囊牌的角色拥有被转化的装备牌的效果。",
  huaxiu: "化朽",
  huaxiu_info: `出牌阶段限一次，你可以修改一种“藏巧”装备牌的效果直到你的下回合开始：【折戟】-${get.poptip("hun_zhuge")}；【女装】-${get.poptip("hun_bagua")}；【驽马】-${get.poptip("lingling")}。`,
  hun_zhuge: "魂·诸葛连弩",
  hun_zhuge_info:
    "你使用【杀】无次数限制。当你使用【杀】指定目标后，你可以令任意名死亡角色依次观看目标角色的手牌并可以重铸其中一张牌。",
  hun_zhuge_skill: "魂·诸葛连弩",
  hun_zhuge_skill_info:
    "你使用【杀】无次数限制。当你使用【杀】指定目标后，你可以令任意名死亡角色依次观看目标角色的手牌并可以重铸其中一张牌。",
  hun_bagua: "魂·八卦阵",
  hun_bagua_info:
    "当你需要使用或打出【闪】时，你可以进行判定，若结果为红色，你视为使用或打出一张【闪】；判定前你可以令一名死亡角色卜算3。",
  hun_bagua_skill: "魂·八卦阵",
  hun_bagua_skill_info:
    "当你需要使用或打出【闪】时，你可以进行判定，若结果为红色，你视为使用或打出一张【闪】；判定前你可以令一名死亡角色卜算3。",
  lingling: "軨軨",
  lingling_info:
    "你计算与其他角色的距离-2。准备阶段，你须对一名角色造成1点雷电伤害。每轮结束时，所有死亡角色同时秘密选择上家或下家，然后按死亡前后顺序依次将此牌移动至选择角色的装备区。",
  lingling_skill: "軨軨",
  lingling_skill_info:
    "你计算与其他角色的距离-2。准备阶段，你须对一名角色造成1点雷电伤害。每轮结束时，所有死亡角色同时秘密选择上家或下家，然后按死亡前后顺序依次将此牌移动至选择角色的装备区。",

  chixueqingfeng: "赤血青锋",
  chixueqingfeng2: "赤血青锋",
  chixueqingfeng_info:
    "锁定技，当你使用【杀】指定一名角色为目标后，此【杀】无视其防具且其不能使用或打出手牌，直到此【杀】结算结束。",

  olhuaquan_heavy: "重拳",
  olhuaquan_heavy_bg: "重拳",
  olhuaquan_heavy_info: "造成的伤害+1。",
  olhuaquan_light: "轻拳",
  olhuaquan_light_bg: "轻拳",
  olhuaquan_light_info: "使用后你摸一张牌。",

  oltianhou_spade: "骤雨",
  oltianhou_spade_miehuo: "骤雨",
  oltianhou_spade_info:
    "锁定技，防止其他角色造成的火焰伤害。当一名角色受到雷电伤害后，其相邻角色失去1点体力。",
  oltianhou_heart: "烈暑",
  oltianhou_heart_info:
    "锁定技，其他角色的结束阶段，若其体力值全场最大，其失去1点体力。",
  oltianhou_club: "严霜",
  oltianhou_club_info:
    "锁定技，其他角色结束阶段，若其体力值全场最小，其失去1点体力。",
  oltianhou_diamond: "凝雾",
  oltianhou_diamond_info:
    "锁定技，当其他角色使用【杀】指定非相邻角色为唯一目标时，其判定，若结果点数大于此【杀】，此【杀】无效。",

  shen_machao: "神马超",
  shen_machao_prefix: "神",
  shouli: "狩骊",
  shouli_backup: "狩骊",
  shouli_info:
    "游戏开始时，从你的下家开始，所有角色随机使用额外牌堆中的一张坐骑牌。当你需要使用或打出【杀】/【闪】时，你可以选择一名角色装备区里的一张进攻坐骑牌/防御坐骑牌，令其本回合所有非锁定技失效（不会令自己的技能失效）、你与其本回合接下来受到的伤害+1且视为雷电伤害，然后你将此牌当【杀】（无次数限制）/【闪】使用或打出。",
  hengwu: "横骛",
  hengwu_info:
    "当你使用或打出牌时，若你没有与此牌花色相同的手牌，你可以展示所有手牌并摸X张牌（X为场上与此牌花色相同的装备牌数）。",

  mark_shen_machao: "神马超",
  mark_shen_machao_prefix: "神",
  mark_shouli: "狩骊",
  mark_shouli_info: `游戏开始时，所有其他角色随机获得1枚“${get.poptip({
    id: "shouli_junli",
    name: "狩骊",
    type: "character",
    info: `“狩骊”包括4枚“${get.poptip("shouli_li")}”和3枚“${get.poptip("shouli_jun")}”。`,
  })}”。每回合各限一次，你可以选择一项：1.移动一名其他角色的所有“${get.poptip({
    id: "shouli_li",
    name: "骊",
    type: "character",
    info: `若你的“骊”数量
			<br>大于0，其他角色与你的距离+1；
			<br>大于1，摸牌阶段，你多摸一张牌；
			<br>大于2，你造成或受到的伤害均视为雷电伤害；
			<br>大于3，你造成或受到的伤害+1。
      <br><br>当你受到属性伤害或【南蛮入侵】、【万箭齐发】造成的伤害时，你的所有“骊”移动至你下家。
      <br><br>有“骊”的角色装备区里不能置入防御坐骑牌。
			`,
  })}”至其上家或下家，并视为使用或打出一张【闪】；2.移动一名其他角色的所有“${get.poptip(
    {
      id: "shouli_jun",
      name: "骏",
      type: "character",
      info: `若你的“骏”数量
			<br>大于0，你与其他角色的距离-1；
			<br>大于1，摸牌阶段，你多摸一张牌；
			<br>大于2，当你使用【杀】指定目标后，该角色本回合非锁定技失效。
			<br><br>当你受到属性伤害或【南蛮入侵】、【万箭齐发】造成的伤害时，你的所有“骏”移动至你上家。
      <br><br>有“骏”的角色装备区里不能置入进攻坐骑牌。
			`,
    },
  )}”至其上家或下家，并视为使用或打出一张无距离次数限制的【杀】。`,
  mark_hengwu: "横骛",
  mark_hengwu_info:
    "锁定技，有“骏”/“骊”的角色获得“骏”/“骊”后，你摸X张牌（X为其“骏”/“骊”的数量）。",

  dm_diaochan: "魔貂蝉",
  dm_diaochan_prefix: "魔",
  huanhuo: "幻惑",
  huanhuo_info:
    "每轮开始时，你摸两张牌，然后弃置至多两张牌并选择等量的其他角色。其下回合出牌阶段强制选中一张可以使用的手牌，且使用一张牌后随机弃置一张牌，直到其使用了两张牌后。",
  olqingshi: "倾世",
  olqingshi_info: `准备阶段，你可以${get.poptip("rule_rumo")}，令所有角色获得一张单目标伤害牌（称为“倾世”牌）。当其他角色使用“倾世”牌指定唯一目标时，你可以弃置一张牌，重新指定此牌的目标（无距离限制）。“倾世”牌：造成伤害后，你摸一张牌；不因使用进入弃牌堆后，你获得之；均离开获得之的角色的手牌区后，准备阶段，你令所有角色获得一张单目标伤害牌（称为“倾世”牌）。`,

  rumo: "入魔",
  rumo_info: "入魔后，每轮结束时，若本轮你未造成过伤害，你失去1点体力。",

  jd_simayan: "司马炎",
  jdjuqi: "举棋",
  jdjuqi_info:
    "转换技，阳：准备阶段，你摸三张牌/其他角色的准备阶段，其可以展示并交给你一张黑色手牌；阴：准备阶段，你本回合使用牌无次数限制且伤害+1/其他角色的准备阶段，其可以展示并交给你一张红色手牌。",
  jdfengtu: "封土",
  jdfengtu_info:
    "当一名其他角色死亡后，你可以令一名未以此法减少过体力上限的角色减1点体力上限，然后其获得死亡角色位置每轮的额定回合。",
  jdtaishi: "泰始",
  jdtaishi_info:
    "主公技，限定技，一名角色的回合开始前，你可以令所有隐匿角色依次登场。",
  jdtaishi_info_guozhan:
    "主公技，限定技，一名角色的回合开始前，你可以令场上所有存在未明置武将牌的角色依次明置所有武将牌。",

  hs_caohuan: "青史曹奂",
  hs_caohuan_prefix: "青史",
  hsjunwei: "君威",
  hsjunwei_info:
    "每回合限一次，你可以将两张颜色相同的牌当【无懈可击】使用，生效后你可以为目标普通锦囊牌选择另外至多两名额外目标角色。",
  hsmoran: "默然",
  hsmoran_info:
    "锁定技，当你受到伤害后，你选择于一至三个回合结束后（包含此回合）摸两倍所选回合数量的牌，在此过程中你的所有技能失效。",

  hs_liuxuan: "青史刘璿",
  hs_liuxuan_prefix: "青史",
  hssifen: "俟奋",
  hssifen_info:
    "出牌阶段限一次，你可以令一名其他角色将任意张手牌当一张【决斗】使用，然后你摸两张牌且本阶段内你可以将等量张红色牌当一张【决斗】对其使用。",
  hsfunan: "赴难",
  hsfunan_info:
    "主公技，每回合限一次，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否替你使用或打出【杀】（视为由你使用或打出），若没有角色响应，你失去1点体力并摸两张牌。",

  hs_sunhao: "青史孙皓",
  hs_sunhao_prefix: "青史",
  hsshezuo: "设座",
  hsshezuo_info:
    "准备阶段，你可以选择一项，令本回合下次拼点结束后没赢的角色执行：1.依次弃置两张牌，不足则失去等量体力；2.横置并受到1点火焰伤害；3.将所有手牌当一张普通锦囊牌使用。出牌阶段限一次，你可以摸一张牌并拼点。",

  hs_liuxie: "青史刘协",
  hs_liuxie_prefix: "青史",
  hsjixu: "济恤",
  hsjixu_info:
    "出牌阶段每个角色组合限一次，你可以选择两名角色，若这些角色手牌数之和小于任意两名除其外的角色，你观看牌堆顶的三张牌并交给这些角色（每名角色至少一张）。",
  hsyouchong: "优崇",
  hsyouchong_info:
    "每回合限一次，当你需要使用基本牌时，你可以令任意名手牌数多于你的角色选择是否将三张牌当此牌替你使用。",

  chenshou: "青史陈寿",
  chenshou_prefix: "青史",
  hschenzhi_poker: "扑克",
  hschenzhi_poker_info:
    "官方基础版产品不提供扑克牌，需要自行准备。因此在不使用带有牌背的牌套的情况下，扑克牌的牌背会与普通游戏牌不同。",
  hschenzhi: "沉滞",
  hschenzhi_info:
    "锁定技，当你摸牌时，改为从一副扑克牌中摸牌（包括起始手牌）；扑克牌拥有独立的弃牌堆。",
  hsdianmo: "点墨",
  hsdianmo_info:
    "准备阶段或当你每回合首次受到伤害后，你可以观看两个转化牌类的技能，选择其中一个获得（至多四个）或替换一个以此法获得的技能，然后摸空置的技能数张牌。",
  hszaibi: "载笔",
  hszaibi_info:
    "出牌阶段限一次，你可以重铸至少两张点数连续的牌，将游戏外的【春秋笔】置入装备区。",
  chunqiubi: "春秋笔",
  chunqiubi_skill: "春秋笔",
  chunqiubi_info:
    "出牌阶段限一次，你可以随机选择一项，然后令一名角色从此项开始正序或逆序依次执行所有项：起，失去1点体力；承，摸已损失体力值张牌；转，回复1点体力；合，弃置已损失体力值张手牌（不足则全弃）。此牌离开装备区时销毁。",

  ym_jsrg_diaochan: "梦貂蝉",
  ym_jsrg_diaochan_prefix: "梦",
  ymdiyu: "低语",
  ymdiyu_info: `每轮开始时，你可以令一名角色本轮造成的伤害+1，然后你选择${get.poptip("benghuai")}、${get.poptip("tongji")}、${get.poptip("olbihun")}、${get.poptip("dcyiju")}中一个未选择过的技能令其获得。`,
  ymfuyi: "拂衣",
  ymfuyi_info:
    "当你成为【杀】的目标时，你可以令一名角色也成为此【杀】的目标并令所有目标角色各摸一张牌；当此【杀】被一名目标角色抵消后，此【杀】对其他目标角色无效。",
  ymjiuji: "就计",
  ymjiuji_info:
    "每轮结束后，你可以令两名角色依次执行一个仅能对对方使用牌且双方技能互换的额外回合。",
  olbihun: "弼昏",
  olbihun_info:
    "锁定技，当你使用牌指定其他角色为目标后，若你的手牌数大于手牌上限，你取消此牌，然后若此牌仅指定一名角色为目标，其获得之。",
  dcyiju: "义拒",
  dcyiju_info: "锁定技，当其他角色使用牌指定你为唯一目标后，你弃置一张牌。",

  ym_guanyinping: "春秋关银屏",
  ym_guanyinping_prefix: "春秋",
  ymsaxue: "洒血",
  ymsaxue_info:
    "准备阶段，你可以横置两名角色，然后令一名其他角色对你与其造成共计2点火焰伤害。",
  ymxianfeng: "衔锋",
  ymxianfeng_info:
    "当你受到1点伤害后，你可以弃置伤害来源一张牌，若此牌花色为本回合首次进入弃牌堆，你获得之。",

  ym_zhangxingcai: "春秋张星彩",
  ym_zhangxingcai_prefix: "春秋",
  ymhengren: "横刃",
  ymhengren_info:
    "转换技，阳/阴：其他角色的出牌阶段开始时/结束时，若其本阶段有【杀】的剩余使用次数，你可以使用一张【杀】（将计入其使用次数且伤害+1）。",
  ymdanjue: "胆决",
  ymdanjue_info:
    "当与你距离1以内的角色成为【杀】的目标后，你可以令此【杀】不计入次数，然后其摸一张牌并可以交给你一张牌。",

  ym_zhaoxiang: "春秋赵襄",
  ym_zhaoxiang_prefix: "春秋",
  ymqianling: "潜聆",
  ymqianling_info:
    "出牌阶段限两次，你可以令至多三名角色与你展示手牌，然后你可以与其中一名黑色手牌数与你相同的角色交换手牌。",
  ymqueying: "雀影",
  ymqueying_info:
    "若你的手牌数小于体力上限，你可以获得一张【影】，视为使用一张【杀】或【闪】。",

  ym_luoguanzhong: "春秋罗贯中",
  ym_luoguanzhong_prefix: "春秋",
  ymzhuhun: "著魂",
  ymzhuhun_info:
    "游戏开始时，你随机亮出四张未加入游戏的武将牌，确认后洗混扣置（仅对你可见），然后你摸等量的牌并在每张扣置的武将牌上正面朝上放置一张手牌，称为“魂”。",
  ymjingshi: "经世",
  ymjingshi_info: `其他角色回合开始时，其可以根据“魂”的提示猜测并翻开一张扣置的武将牌，若猜对，你摸两张牌并可以交给其两张牌。当所有武将牌被翻开后，你移去这些牌并再次发动${get.poptip("zhuhun")}。`,
  ymranhan: "染瀚",
  ymranhan_info: `出牌阶段限一次，你可以弃置场上任意张花色各不同的牌，将游戏外的${get.poptip("huhaibi")}置入装备区。`,
  huhaibi: "湖海笔",
  huhaibi_info:
    "结束阶段或当此牌置入你的装备区后，你可以调整笔上势力的顺序；笔上相邻势力的角色互相造成的伤害+1；此牌离开你的装备区时销毁。",
  huhaibi_skill: "湖海笔",
  huhaibi_skill_info:
    "结束阶段或当此牌置入你的装备区后，你可以调整笔上势力的顺序；笔上相邻势力的角色互相造成的伤害+1；此牌离开你的装备区时销毁。",
  huhaibi_append:
    '<span class="text" style="font-family: yuanli">“话说天下大势，分久必合，合久必分。”</span>',
}

export default translates
