import { get } from "wtk"

const translates = {
  // 江山如故·起
  jsrg_caocao: "梦曹操",
  jsrg_caocao_prefix: "梦",
  jsrgzhenglve: "政略",
  jsrgzhenglve_info:
    "每轮首位角色的回合结束后，你可以摸一张牌，然后令一名没有“猎”的角色获得“猎”（若每轮首位角色本回合未造成过伤害，则改为至多两名）。你对有“猎”的角色使用牌无距离和次数限制。每回合限一次，当你对有“猎”的角色造成伤害后，你可以摸一张牌并获得造成此伤害的牌。",
  jsrgzhenglve_info_identity:
    "主公的回合结束后，你可以摸一张牌，然后令一名没有“猎”的角色获得“猎”（若主公本回合未造成过伤害，则改为至多两名）。你对有“猎”的角色使用牌无距离和次数限制。每回合限一次，当你对有“猎”的角色造成伤害后，你可以摸一张牌并获得造成此伤害的牌。",
  jsrghuilie: "会猎",
  jsrghuilie_info:
    "觉醒技，准备阶段，若有“猎”的角色数大于2，你减1点体力上限，然后获得〖平戎〗和〖飞影〗。",
  jsrgpingrong: "平戎",
  jsrgpingrong_info:
    "每轮限一次，一名角色的回合结束时，你可以弃一名角色的“猎”，然后你于此回合结束后执行一个额外回合。若如此做，该额外回合结束时，若你该回合未造成过伤害，你失去1点体力。",

  jsrg_sunjian: "起孙坚",
  jsrg_sunjian_prefix: "起",
  jsrgpingtao: "平讨",
  jsrgpingtao_info:
    "出牌阶段限一次，你可以令一名其他角色选择一项：1.交给你一张牌，然后你本回合可以多使用一张【杀】；2.令你视为对其使用一张无次数限制的【杀】。",
  jsrgjuelie: "绝烈",
  jsrgjuelie_info:
    "当你使用【杀】对目标角色造成伤害时，你可以令此伤害+X（X为你的手牌数与体力值中为全场唯一最小的项数）。当你使用【杀】指定一名角色为目标后，你可以弃置你一个区域里的任意张牌，然后弃置其此区域里至多等量的牌。",

  jsrg_liuhong: "起刘宏",
  jsrg_liuhong_prefix: "起",
  jsrgchaozheng: "朝争",
  jsrgchaozheng_info:
    "准备阶段，你可以令所有其他角色议事，若结果为：红色，意见为红色的角色各回复1点体力；黑色，意见为红色的角色各失去1点体力。此次议事结束后，若所有角色意见相同，你摸X张牌（X为此次议事的角色数）。",
  jsrgshenchong: "甚宠",
  jsrgshenchong_info: `限定技，出牌阶段，你可以令一名其他角色获得${get.poptip("jsrgfeiyang")}和${get.poptip("jsrgbahu")}。若如此做，当你死亡时，其失去所有技能，弃置所有手牌。`,
  jsrgjulian: "聚敛",
  jsrgjulian_info:
    "主公技，其他群势力角色回合内限两次，当其于其摸牌阶段外不因此技能而摸牌后，其可以摸一张牌；结束阶段，你可以获得所有其他群势力角色各一张手牌。",
  jsrgfeiyang: "飞扬",
  jsrgfeiyang_info:
    "判定阶段开始时，若你的判定区里有牌，你可以弃置两张手牌，然后弃置你判定区里的一张牌。",
  jsrgbahu: "跋扈",
  jsrgbahu_info: "锁定技，准备阶段，你摸一张牌；你使用【杀】的次数上限+1。",

  jsrg_huangfusong: "起皇甫嵩",
  jsrg_huangfusong_prefix: "起",
  jsrgguanhuo: "观火",
  jsrgguanhuo_info:
    "出牌阶段，你可以视为使用一张【火攻】，当此牌结算结束后，若此牌未造成伤害且你于此阶段：第一次发动此技能，此阶段你使用【火攻】造成的伤害+1；不为第一次发动此技能，你失去此技能。",
  jsrgjuxia: "居下",
  jsrgjuxia_info:
    "每回合限一次，当其他角色使用牌指定你为目标后，若其技能数大于你，你可以摸两张牌。",

  jsrg_qiaoxuan: "起桥玄",
  jsrg_qiaoxuan_prefix: "起",
  jsrgjuezhi: "绝质",
  jsrgjuezhi_info:
    "当你失去装备区里的一张牌后，你可以废除对应装备栏，然后摸两张牌；当一名角色于你的回合内受到伤害时，若其装备区里有与你已废除装备栏对应的装备牌，你可以令此伤害+1。",
  jsrgjizhao: "急召",
  jsrgjizhao_info:
    "准备阶段与结束阶段，你可以声明一种类别并令一名角色选择一项：1.使用一张此类别的手牌（无距离限制）；2.令你可以移动其场上的一张牌。",

  jsrg_xushao: "起许劭",
  jsrg_xushao_prefix: "起",
  jsrgyingmen: "盈门",
  jsrgyingmen_info:
    "锁定技，游戏开始时，你将剩余武将牌堆中的随机四张牌置于你的武将牌上，称为“访客”；回合开始时，你可以移去任意张“访客”，然后从剩余武将牌堆中将“访客”补至四张。",
  jsrgpingjian: "评鉴",
  jsrgpingjian_info:
    "你可以于对应时机发动“访客”牌上的无类型标签的技能，然后选择一项：1.移去该“访客”，然后摸一张牌；2.移去另一张“访客”。",

  jsrg_hejin: "起何进",
  jsrg_hejin_prefix: "起",
  jsrgzhaobing: "诏兵",
  jsrgzhaobing_info:
    "结束阶段，你可以弃置所有手牌，然后令至多X名其他角色各选择一项（X为你此次弃置的牌数）：1.展示并交给你一张【杀】；2.失去1点体力。",
  jsrgzhuhuan: "诛宦",
  jsrgzhuhuan_info:
    "准备阶段，你可以展示所有手牌并弃置其中所有【杀】，然后令一名其他角色选择一项：1.受到1点伤害，然后弃置等量的牌；2.令你回复1点体力，然后你摸等量的牌。",
  jsrgyanhuo: "延祸",
  jsrgyanhuo_info:
    "锁定技，当你死亡时，你令本局游戏【杀】对目标角色造成的伤害+1。",

  jsrg_dongbai: "起董白",
  jsrg_dongbai_prefix: "起",
  jsrgshichong: "恃宠",
  jsrgshichong_info:
    "转换技，当你使用牌指定其他角色为唯一目标后，阳：你可以获得其一张牌；阴：其可以交给你一张牌。",
  jsrglianzhu: "连诛",
  jsrglianzhu_info:
    "结束阶段，你可以视为使用一张【过河拆桥】，此牌结算结束后，唯一目标角色选择一项：1.失去1点体力；2.令你对其下家重复此流程（下家为你则终止）。",

  jsrg_nanhualaoxian: "起南华老仙",
  jsrg_nanhualaoxian_prefix: "起",
  jsrgshoushu: "授术",
  jsrgshoushu_info:
    "锁定技，游戏开始时，你将游戏外的【太平要术】置入一名角色的装备区；当场上的【太平要术】离开装备区时，你令此【太平要术】销毁。",
  jsrgxundao: "尊道",
  jsrgxundao_info:
    "当你的判定牌生效前，你可以选择至多两名有牌的角色，令这些角色各弃置一张牌，然后你选择其中一张代替此判定牌。",
  jsrglinghua: "宣化",
  jsrglinghua_info:
    "准备阶段，你可以进行一次【闪电】判定，然后若你未因此受到伤害，你可以令一名角色回复1点体力；结束阶段，你可以进行一次判定结果反转的【闪电】判定，然后若你未因此受到伤害，你可以对一名角色造成1点雷电伤害。",

  jsrg_yangbiao: "起杨彪",
  jsrg_yangbiao_prefix: "起",
  jsrgzhaohan: "昭汉",
  jsrgzhaohan_info:
    "锁定技，准备阶段，若：未洗过牌，你回复1点体力；洗过牌，你失去1点体力。",
  jsrgrangjie: "让节",
  jsrgrangjie_info:
    "当你受到1点伤害后，你可以移动场上的一张牌，然后你可以在本回合进入弃牌堆的牌中获得一张与你以此法移动的牌的花色相同的牌。",
  jsrgyizheng: "义争",
  jsrgyizheng_info:
    "出牌阶段限一次，你可以与一名手牌数大于你的角色拼点，若你：赢，其跳过下个摸牌阶段；没赢，其可以对你造成至多2点伤害。",

  jsrg_kongrong: "起孔融",
  jsrg_kongrong_prefix: "起",
  jsrglirang: "礼让",
  jsrglirang_info:
    "每轮开始时，你可以选择至多两名其他角色并亮出牌堆顶的四张牌，这些角色依次可以获得其中任意张牌，然后你获得其余牌。",
  jsrgzhengyi: "争义",
  jsrgzhengyi_info:
    "当本轮获得牌数唯一最少的“礼让”角色每回合首次受到伤害时，本轮获得牌数唯一最多的“礼让”角色可以将此伤害转移给其。",

  ol_wangrong: "起王荣",
  ol_wangrong_prefix: "起",
  olfengzi: "丰姿",
  olfengzi_info:
    "出牌阶段内限一次，当你使用基本牌或普通锦囊牌时，你可以弃置一张同类别手牌，然后令此牌的效果额外结算一次。",
  oljizhan: "吉占",
  oljizhan_info:
    "摸牌阶段开始时，你可以改为展示牌堆顶的一张牌，猜测牌堆顶的下一张牌点数大于或小于此牌，然后展示之，若猜对，你可以重复此流程。最后你获得以此法展示的牌。",
  olfusong: "赋颂",
  olfusong_info:
    "当你死亡时，你可以令一名体力上限大于你的角色选择获得〖丰姿〗或〖吉占〗。",

  duanwei: "段煨",
  langmie: "狼灭",
  langmie_info:
    "其他角色的结束阶段，你可以选择一项：1.若其本回合使用过至少两张类别相同的牌，你弃置一张牌，然后摸两张牌；2.若其本回合造成过至少2点伤害，你弃置一张牌，然后对其造成1点伤害。",

  jsrg_zhujun: "起朱儁",
  jsrg_zhujun_prefix: "起",
  jsrgfendi: "分敌",
  jsrgfendi_info:
    "每回合限一次，当你使用【杀】指定一名角色为唯一目标后，你可以展示其至少一张手牌。若如此做，直到此【杀】结算结束后，其只能使用或打出这些牌；当此【杀】对其造成伤害后，你获得这些牌。",
  jsrgjuxiang: "拒降",
  jsrgjuxiang_info:
    "当你于摸牌阶段外获得牌后，你可以弃置这些牌，令当前回合角色于本回合额定出牌阶段内使用【杀】的次数上限+X（X为你此次弃置牌的花色数）。",

  jsrg_liuyan: "起刘焉",
  jsrg_liuyan_prefix: "起",
  jsrglimu: "立牧",
  jsrglimu_info:
    "出牌阶段，你可以将一张方块牌当【乐不思蜀】对自己使用，然后回复1点体力；若你的判定区有牌，你对攻击范围内的其他角色使用牌无次数和距离限制。",
  jsrgtushe: "图射",
  jsrgtushe_info:
    "当你使用非装备牌指定目标后，你可以展示所有手牌（无牌则跳过），若其中没有基本牌，你摸X张牌（X为此牌指定的目标数）。",
  jsrgtongjue: "通绝",
  jsrgtongjue_info:
    "主公技，出牌阶段限一次，你可以交给任意名其他群势力角色各一张牌，若如此做，本回合你不能对这些角色使用牌。",

  jsrg_liubei: "起刘备",
  jsrg_liubei_prefix: "起",
  jsrgjishan: "积善",
  jsrgjishan_info:
    "每回合各限一次，当一名角色受到伤害时，你可以失去1点体力并防止此伤害，然后令你或其摸一张牌；当你造成伤害后，你可以令一名以此法被防止过伤害的其他角色回复1点体力。",
  jsrgzhenqiao: "振鞘",
  jsrgzhenqiao_info:
    "锁定技，你的攻击范围+1；当你使用【杀】指定目标后，若你的装备区里没有武器牌，你令此【杀】结算两次。",

  jsrg_wangyun: "起王允",
  jsrg_wangyun_prefix: "起",
  jsrgshelun: "赦论",
  jsrgshelun_info:
    "出牌阶段限一次，若你有手牌，你可以选择一名其他角色，然后你令除其外所有手牌数不大于你的角色议事，若结果为：红色，你弃置其两张牌；黑色，你对其造成2点伤害。",
  jsrgfayi: "伐异",
  jsrgfayi_info:
    "当你参与议事结束后，你可以对任意名意见与你不同的角色各造成1点伤害。",

  // 江山如故·承
  jsrg_sunce: "梦孙策",
  jsrg_sunce_prefix: "梦",
  jsrgduxing: "独行",
  jsrgduxing_info:
    "出牌阶段限一次，你可以视为使用一张以任意名角色为目标的【决斗】，此牌结算中，你与所有目标角色的红色手牌均视为【杀】。",
  jsrgzhiheng: "猘横",
  jsrgzhiheng_info:
    "锁定技，当你使用牌对目标角色造成伤害时，若其本回合使用或打出牌响应过你使用的牌，此伤害+1。",
  jsrgzhasi: "诈死",
  jsrgzhasi_info: `限定技，当你受到致命伤害时，你可以防止之，失去${get.poptip("jsrgzhiheng")}并获得${get.poptip("rezhiheng")}，然后你不计入座次和距离计算直到你对其他角色使用牌或当你受到伤害后。`,
  jsrgbashi: "霸世",
  jsrgbashi_info:
    "主公技，每回合限四次，当你需要打出【杀】或【闪】时，你可以令其他吴势力角色各选择是否替你打出之。",

  jsrg_xugong: "承许贡",
  jsrg_xugong_prefix: "承",
  jsrgbiaozhao: "表召",
  jsrgbiaozhao_info:
    "准备阶段，你可以选择一名其他角色，直到你下回合开始或你进入濒死状态，除其外的角色对其使用牌无次数限制，且其对你使用的牌造成的伤害+1。",
  jsrgyechou: "业仇",
  jsrgyechou_info:
    "当你死亡时，你可以选择一名其他角色，当其于本局游戏内受到致命伤害时，其令此伤害翻倍。",

  yanfuren: "严夫人",
  channi: "谗逆",
  channi_info:
    "出牌阶段限一次，你可以交给一名其他角色任意张手牌，然后其可以将至多等量张手牌当一张【决斗】使用。其因此【决斗】：造成伤害后，其摸X张牌（X为其转化此【决斗】的牌数）；受到伤害后，你弃置所有手牌。",
  nifu: "匿伏",
  nifu_info: "锁定技，一名角色的回合结束时，你将手牌数调整至3。",

  jsrg_chunyuqiong: "承淳于琼",
  jsrg_chunyuqiong_prefix: "承",
  jsrgcangchu: "仓储",
  jsrgcangchu_info:
    "一名角色的结束阶段，若X：不大于存活角色数，你可以令至多X名角色各摸一张牌；大于存活角色数，你可以令任意名角色各摸两张牌。（X为你本回合得到的牌数）",
  jsrgshishou: "失守",
  jsrgshishou_info:
    "锁定技，当你使用【酒】时，你摸三张牌，然后你本回合不能使用牌。当你受到火焰伤害后，〖仓储〗失效直到你的下回合结束。",

  re_taoqian: "陶谦",
  zhaohuo: "招祸",
  zhaohuo_info:
    "锁定技，当其他角色进入濒死状态时，若你的体力上限大于1，你将体力上限减至1点，然后摸等同于体力上限减少数张牌。",
  reyixiang: "义襄",
  reyixiang_info:
    "锁定技，其他角色的出牌阶段内：当你受到其使用的第一张牌造成的伤害时，此伤害-1；当你成为其使用的第二张牌的目标后，若此牌为黑色，此牌对你无效。",
  reyirang: "揖让",
  reyirang_info:
    "出牌阶段开始时，你可以展示所有牌，将其中的非基本牌交给一名其他角色，然后若其体力上限大于你，你将体力上限加至与其相同并回复X点体力（X为你以此法交给其的牌数）。",

  yuantanyuanshang: "袁谭袁尚",
  neifa: "内伐",
  neifa_info:
    "出牌阶段开始时，你可以摸两张牌，然后弃置一张牌并展示所有手牌直到本回合结束。若弃置的牌：为基本牌，本回合你不能使用锦囊牌和装备牌，使用【杀】的次数上限+X且使用时可以增加一个目标；不为基本牌，本回合你不能使用基本牌，使用普通锦囊牌时可以为此牌增加或减少一个目标，首次使用装备牌时摸X张牌（X为你此次因此技能不能使用的手牌数，且至少为1至多为5）。",
  neifa_use: "内伐",
  visible_neifa: "invisible",

  sp_gaolan: "承高览",
  sp_gaolan_prefix: "承",
  spjungong: "峻攻",
  spjungong_info:
    "出牌阶段，你可以弃置X张牌或失去X点体力，视为使用一张无距离与次数限制且不计入次数限制的【杀】（X为你本阶段此前发动过此技能的次数+1），然后当此【杀】造成伤害后，此技能本回合失效。",
  spdengli: "等力",
  spdengli_info:
    "当你使用【杀】指定一名角色为目标时，或当你成为其他角色使用【杀】的目标时，若你与其体力值相等，你可以摸一张牌。",

  quyi: "麴义",
  fuqi: "伏骑",
  fuqi_info: "锁定技，与你距离为1的角色不能响应你使用的【杀】或普通锦囊牌。",
  jiaozi: "骄恣",
  jiaozi_info:
    "锁定技，当你造成或受到伤害时，若你的手牌数为全场唯一最多，此伤害+1。",

  caosong: "曹嵩",
  cslilu: "礼赂",
  cslilu_info:
    "摸牌阶段，你可以改为将手牌摸至体力上限（至多摸至五张），然后交给一名其他角色至少一张手牌。若你交出的牌数大于你上次以此法交出的牌数，你加1点体力上限并回复1点体力。",
  csyizheng: "翊正",
  csyizheng2: "翊正",
  csyizheng_info:
    "结束阶段，你可以选择一名其他角色。直到你的下回合开始，当其造成伤害时或回复体力前，若其体力上限小于你，你减1点体力上限，然后此伤害值或回复值+1。",

  jsrg_xuyou: "承许攸",
  jsrg_xuyou_prefix: "承",
  jsrglipan: "离叛",
  jsrglipan_info:
    "回合结束时，你可以变更势力，然后摸X张牌并执行一个额外的出牌阶段，此阶段结束时，所有势力与你相同的角色依次可以将一张牌当【决斗】对你使用（X为势力与你相同的其他角色数）。",
  jsrgqingxi: "轻袭",
  jsrgqingxi_info:
    "群势力技，出牌阶段每名角色限一次，你可以选择一名手牌数小于你的角色，你将手牌弃置至与其手牌数相同，然后视为对其使用一张无距离限制的刺【杀】。",
  jsrgjinmie: "烬灭",
  jsrgjinmie_info:
    "魏势力技，出牌阶段限一次，你可以视为对一名手牌数大于你的角色使用一张无次数和距离限制的火【杀】，此牌造成伤害后，你将其手牌弃置至与你手牌数相同。",

  jsrg_lvbu: "承吕布",
  jsrg_lvbu_prefix: "承",
  jsrgwuchang: "无常",
  jsrgwuchang_info:
    "锁定技，当你得到其他角色的牌后，你变更势力至与其相同；当你使用【杀】或【决斗】对势力与你相同的目标角色造成伤害时，你令此伤害+1，然后你变更势力至群。",
  jsrgqingjiao: "轻狡",
  jsrgqingjiao_info: `群势力技，出牌阶段各限一次，你可以将一张牌当${get.poptip("tuixinzhifu")}/${get.poptip("chenghuodajie")}对一名手牌数大于/小于你的角色使用。`,
  jsrgchengxu: "乘虚",
  jsrgchengxu_info: "蜀势力技，势力与你相同的其他角色不能响应你使用的牌。",

  jsrg_zhanghe: "承张郃",
  jsrg_zhanghe_prefix: "承",
  jsrgqiongtu: "穷途",
  jsrgqiongtu_info:
    "群势力技，每回合限一次，你可以将一张非基本牌置于武将牌上（称为“惭”），视为使用一张【无懈可击】。若此【无懈可击】生效，则你摸一张牌，否则你变更势力至魏并获得所有“惭”。",
  jsrgxianzhao: "先著",
  jsrgxianzhao_info:
    "魏势力技，你可以将一张普通锦囊牌当无次数限制的【杀】使用。此【杀】对唯一目标造成伤害后，你视为对其执行原锦囊牌的效果。",

  jsrg_zoushi: "承邹氏",
  jsrg_zoushi_prefix: "承",
  jsrgguyin: "孤吟",
  jsrgguyin_info:
    "准备阶段，你可以翻面，然后令所有其他男性角色各选择其是否翻面。若如此做，你和所有选择翻面的角色轮流各摸一张牌直到以此法摸牌数达到X张（X为本局游戏开始时的男性角色数）。",
  jsrgzhangdeng: "帐灯",
  jsrgzhangdeng_info:
    "当一名武将牌背面朝上的角色需要使用【酒】时，若你的武将牌背面朝上，其可以视为使用之。当本技能于一回合内第二或更多次发动时，你翻面至正面朝上。",

  jsrg_guanyu: "承关羽",
  jsrg_guanyu_prefix: "承",
  jsrgguanjue: "冠绝",
  jsrgguanjue_info:
    "锁定技，当你使用或打出一张牌时，你令所有其他角色于本回合内不能使用或打出花色与之相同的牌。",
  jsrgnianen: "念恩",
  jsrgnianen_info: `你可以将一张牌当任意基本牌使用或打出，然后若你以此法转化后的牌不为红色普【杀】，直到回合结束，你视为拥有${get.poptip("mashu")}且不能发动此技能。`,

  jsrg_chendeng: "承陈登",
  jsrg_chendeng_prefix: "承",
  jsrglunshi: "论势",
  jsrglunshi_info:
    "出牌阶段限一次，你可以令一名角色摸等同于其攻击范围内角色数的牌（至多摸至五张），然后令其弃置等同于攻击范围内含有其的角色数的牌。",
  jsrgguitu: "诡图",
  jsrgguitu_info:
    "准备阶段，你可以交换场上的两张武器牌，然后攻击范围以此法减少的角色选择对其攻击范围内的一名角色造成1点伤害。",

  jsrg_zhenji: "承甄宓",
  jsrg_zhenji_prefix: "承",
  jsrgjixiang: "济乡",
  jsrgjixiang_info: `你的回合内每种牌名限一次，当一名其他角色需要使用或打出一张基本牌时，你可以弃置一张牌令其视为使用或打出之，然后你摸一张牌并令${get.poptip("jsrgchengxian")}于此阶段可发动次数+1。`,
  jsrgchengxian: "称贤",
  jsrgchengxian_info:
    "出牌阶段限两次，你可以将一张手牌当一张本回合未以此法使用过的普通锦囊牌使用，以此法转化的普通锦囊牌须与原牌名的牌合法目标角色数相同。",

  jsrg_zhangliao: "承张辽",
  jsrg_zhangliao_prefix: "承",
  jsrgzhengbing: "整兵",
  jsrgzhengbing_info:
    "群势力技，出牌阶段限三次，你可以重铸一张牌，若此牌为：【杀】，你此回合手牌上限+2；【闪】，你摸一张牌；【桃】，你变更势力至魏。",
  jsrgtuwei: "突围",
  jsrgtuwei_info:
    "魏势力技，出牌阶段开始时，你可以获得攻击范围内任意名角色各一张牌，此回合结束时，其中此回合未成为过牌的目标的角色各获得你一张牌。",

  // 江山如故·转
  ying: "影",
  ying_info: "当此牌进入弃牌堆后，销毁之。",

  jsrg_guojia: "梦郭嘉",
  jsrg_guojia_prefix: "梦",
  jsrgqingzi: "轻辎",
  jsrgqingzi_info:
    "准备阶段，你可以弃置任意名其他角色装备区内的各一张牌，然后令这些角色获得〖神速〗直到你的下回合开始。",
  jsrgdingce: "定策",
  jsrgdingce_info:
    "当你受到伤害后，你可以依次弃置你和伤害来源各一张手牌，若这两张牌颜色相同，你视为使用一张【洞烛先机】。",
  jsrgzhenfeng: "针锋",
  jsrgzhenfeng_info:
    "出牌阶段每种类别限一次，你可以视为使用一张存活角色技能中包含的牌名的牌（无次数距离限制且须为基本牌或普通锦囊牌），当此牌对该角色生效后，你对其造成1点伤害。",

  jsrg_zhangfei: "转张飞",
  jsrg_zhangfei_prefix: "转",
  jsrgbaohe: "暴喝",
  jsrgbaohe_info:
    "一名角色出牌阶段结束时，你可以弃置两张牌，然后视为对攻击范围内包含其的所有角色使用一张无距离限制的【杀】。当其中一名目标角色响应此【杀】后，此【杀】对剩余目标造成的伤害+1。",
  jsrgxushi: "虚势",
  jsrgxushi_info:
    "出牌阶段限一次，你可以交给任意名角色各一张牌，然后你获得两倍数量的【影】。",

  jsrg_machao: "转马超",
  jsrg_machao_prefix: "转",
  jsrgzhuiming: "追命",
  jsrgzhuiming_info:
    "当你使用【杀】指定唯一目标后，你可以声明一种颜色并令目标角色弃置任意张牌，然后你展示其一张牌，若此牌颜色与你声明的相同，则此【杀】不计入次数限制、不能被响应且伤害+1。",

  jsrg_lougui: "转娄圭",
  jsrg_lougui_prefix: "转",
  jsrgshacheng: "沙城",
  jsrgshacheng_info:
    "游戏开始时，你将牌堆顶的两张牌置于你的武将牌上（称为“沙城”）；当一名角色使用一张【杀】结算后，你可以移去一张“沙城”，令其中一名目标角色摸X张牌（X为该目标本回合失去的牌数且至多为5）。",
  jsrgninghan: "凝寒",
  jsrgninghan_info:
    "锁定技，所有角色手牌中的梅花【杀】均视为冰【杀】；当一名角色受到冰冻伤害后，你可以将造成此伤害的牌置于武将牌上（称为“沙城”）。",

  jsrg_zhangren: "转张任",
  jsrg_zhangren_prefix: "转",
  jsrgfuni: "伏匿",
  jsrgfuni_info:
    "锁定技，你的攻击范围始终为0；每轮开始时，你令任意名角色获得共计X张【影】（X为存活角色数的一半，向上取整）；当一张【影】被置入弃牌堆时，你本回合使用牌无距离限制且不能被响应。",
  jsrgchuanxin: "穿心",
  jsrgchuanxin_info:
    "一名角色的结束阶段，你可以将一张牌当伤害值+X的【杀】使用（X为目标角色本回合回复过的体力值）。",

  jsrg_huangzhong: "转黄忠",
  jsrg_huangzhong_prefix: "转",
  jsrgcuifeng: "摧锋",
  jsrgcuifeng_info:
    "限定技，出牌阶段，你可以视为使用一张单目标伤害类牌（无距离限制），本回合结束时，若此牌的目标本回合受到的伤害值不为1，你重置你的所有技能。",
  jsrgdengnan: "登难",
  jsrgdengnan_info:
    "限定技，出牌阶段，你可以视为使用一张非伤害类普通锦囊牌，本回合结束时，若此牌的目标本回合均受到过伤害，你重置你的所有技能。",

  jsrg_xiahourong: "转夏侯荣",
  jsrg_xiahourong_prefix: "转",
  jsrgfenjian: "奋剑",
  jsrgfenjian_info:
    "每回合各限一次，当你需要对其他角色使用【决斗】或【桃】时，你可以令你受到的伤害+1直到本回合结束，然后你视为使用之。",

  jsrg_sunshangxiang: "转孙尚香",
  jsrg_sunshangxiang_prefix: "转",
  jsrgguiji: "闺忌",
  jsrgguiji_info:
    "每回合限一次，出牌阶段，你可以与一名手牌数小于你的男性角色交换手牌，然后其下个出牌阶段结束时，你可以与其交换手牌。",
  jsrgjiaohao: "骄豪",
  jsrgjiaohao_info:
    "其他角色出牌阶段限一次，其可以将手牌中的一张装备牌置于你的装备区中；准备阶段，你获得X张【影】（X为你空置的装备栏数的一半且向上取整）。",

  jsrg_pangtong: "转庞统",
  jsrg_pangtong_prefix: "转",
  jsrgmanjuan: "漫卷",
  jsrgmanjuan_info:
    "若你没有手牌，你可以如手牌般使用或打出弃牌堆中本回合置入的牌（每种点数每回合限一次）。",
  jsrgyangming: "养名",
  jsrgyangming_info:
    "出牌阶段限一次，你可以与一名角色拼点，若其：没赢，你可以与其重复此流程；赢，其摸等同于其本阶段拼点没赢次数的牌，然后你回复1点体力。",

  caimaozhangyun: "蔡瑁张允",
  lianzhou: "连舟",
  lianzhou_info:
    "锁定技，准备阶段，你横置，然后你横置任意名体力值等于你的角色。",
  jinglan: "惊澜",
  jinglan_info:
    "锁定技，当你造成伤害后，若你的手牌数：大于体力值，你弃置四张手牌；等于体力值，你弃置一张牌并回复1点体力；小于体力值，你受到1点火焰伤害并摸五张牌。",

  jianggan: "蒋干",
  weicheng: "伪诚",
  weicheng_info:
    "当你交给其他角色手牌，或你的手牌被其他角色获得后，若你的手牌数小于体力值，你可以摸一张牌。",
  daoshu: "盗书",
  daoshu_info:
    "出牌阶段限一次，你可以选择一名其他角色并选择一种花色，然后获得其一张手牌。若此牌与你选择的花色：相同，你对其造成1点伤害且此技能视为未发动过；不同，你交给其一张与此牌花色不同的手牌（若没有须展示所有手牌）。",

  huangchengyan: "转黄承彦",
  huangchengyan_prefix: "转",
  guanxu: "观虚",
  guanxu_info:
    "出牌阶段限一次，你可以观看一名其他角色的手牌和牌堆顶的五张牌，然后你可以从中各选择一张牌并交换之。若如此做，你可以弃置其手牌中三张相同花色的牌。",
  yashi: "雅士",
  yashi_info:
    "当你受到伤害后，你可以选择一项：1.令伤害来源的非锁定技失效直到其下回合开始；2.对一名其他角色发动一次〖观虚〗。",

  re_kanze: "阚泽",
  xiashu: "下书",
  xiashu_info:
    "出牌阶段开始时，你可以将所有手牌交给一名其他角色，然后其展示任意张手牌，你选择一项：1.获得其展示的手牌；2.获得其未展示的手牌。",
  rekuanshi: "宽释",
  rekuanshi_info:
    "结束阶段，你可以选择一名角色，直到你的下回合开始，当其于一回合内受到第2点伤害后，其回复1点体力。",

  jsrg_hansui: "转韩遂",
  jsrg_hansui_prefix: "转",
  jsrgniluan: "逆乱",
  jsrgniluan_info:
    "准备阶段，你可以选择至多两项依次执行：1.弃置一张牌，对一名未对你造成过伤害的角色造成1点伤害；2.令一名对你造成过伤害的角色摸两张牌。",
  jsrghuchou: "互雠",
  jsrghuchou_info:
    "锁定技，当上一名对你使用伤害类牌的其他角色受到你造成的伤害时，此伤害+1。",
  jsrgjiemeng: "皆盟",
  jsrgjiemeng_info:
    "主公技，锁定技，所有群势力角色计算与其他角色的距离-X（X为群势力角色数）。",

  jsrg_zhangchu: "转张楚",
  jsrg_zhangchu_prefix: "转",
  jsrghuozhong: "惑众",
  jsrghuozhong_info:
    "每名角色出牌阶段限一次，其可以将一张黑色非锦囊牌当【兵粮寸断】置入其判定区，然后令你摸两张牌。",
  jsrgrihui: "日彗",
  jsrgrihui_info:
    "当你使用【杀】对目标角色造成伤害后，你可以令所有判定区里有牌的其他角色各摸一张牌；每回合你对每名判定区里没有牌的角色使用的首张【杀】无次数限制。",

  jsrg_xiahouen: "转夏侯恩",
  jsrg_xiahouen_prefix: "转",
  jsrghujian: "护剑",
  jsrghujian_info:
    "游戏开始时，你从游戏外获得一张【赤血青锋】。每回合结束时，此回合最后一名使用或打出过牌的角色可以获得弃牌堆中的【赤血青锋】。",
  jsrgshili: "恃力",
  jsrgshili_info: "出牌阶段限一次，你可以将一张手牌中的装备牌当【决斗】使用。",

  jsrg_fanjiangzhangda: "转范疆张达",
  jsrg_fanjiangzhangda_prefix: "转",
  jsrgfushan: "负山",
  jsrgfushan_info:
    "出牌阶段开始时，所有其他角色依次可以交给你一张牌并令你本阶段使用【杀】的次数上限+1。本阶段结束时，若你使用【杀】的次数未达上限且本阶段以此法交给你牌的角色均存活，则你失去2点体力，否则你将手牌摸至体力上限。",

  // 江山如故·合
  xumou_jsrg: "蓄谋",
  xumou_jsrg_info:
    "你将一张手牌扣置于你的判定区内，此类牌可以被弃置、获得、移动等；你的判定阶段开始时，若你的判定区内有蓄谋牌，你按置入顺序（后置入的先处理）依次处理蓄谋牌：1.使用这张蓄谋牌，然后本阶段不能再使用牌名与之相同的蓄谋牌；2.将你判定区内所有蓄谋牌置入弃牌堆。",

  jsrg_zhugeliang: "梦诸葛亮",
  jsrg_zhugeliang_prefix: "梦",
  jsrgwentian: "问天",
  jsrgwentian_info:
    "你可以将牌堆顶的牌当【无懈可击】/【火攻】使用，若此牌不为黑色/红色，此技能于本轮内失效。每回合限一次，你的阶段开始时，你可以观看牌堆顶的五张牌，然后将其中一张牌交给一名其他角色，其余牌以任意顺序置于牌堆顶或牌堆底。",
  jsrgchushi: "出师",
  jsrgchushi_info:
    "出牌阶段限一次，你可以与主公议事，若结果为：红色，你与其各摸一张牌，若你们的手牌数之和小于7，你重复此流程；黑色，当你于本轮内造成属性伤害时，此伤害+1。",
  jsrgyinlve: "隐略",
  jsrgyinlve_info:
    "每轮各限一次，当一名角色受到火焰/雷电伤害时，你可以防止之，然后你于当前回合结束后执行一个只有摸牌/弃牌阶段的额外回合。",

  jsrg_jiangwei: "合姜维",
  jsrg_jiangwei_prefix: "合",
  jsrgjinfa: "矜伐",
  jsrgjinfa_info:
    "出牌阶段限一次，你可以展示一张手牌，然后令所有体力上限不大于你的角色议事，若结果与此牌颜色：相同，你令其中至多两名角色将手牌摸至体力上限；不同，你获得两张【影】。然后若没有其他角色与你意见相同，你可以变更势力。",
  jsrgfumou: "复谋",
  jsrgfumou_info:
    "魏势力技，议事结束后：与你意见不同的角色本回合不能使用或打出与其意见牌颜色相同的牌；你可以将一张【影】当【出其不意】对一名与你意见不同的角色使用。",
  jsrgxuanfeng: "选锋",
  jsrgxuanfeng_info:
    "蜀势力技，你可以将一张【影】当无距离次数限制的刺【杀】使用。",

  jsrg_simayi: "合司马懿",
  jsrg_simayi_prefix: "合",
  jsrgyingshi: "鹰视",
  jsrgyingshi_info:
    "当你翻面时，你可以观看牌堆底的三张牌（若死亡角色数大于2则改为五张），然后将这些牌以任意顺序置于牌堆顶或牌堆底。",
  jsrgtuigu: "蜕骨",
  jsrgtuigu_info:
    "回合开始时，你可以翻面并令你本回合的手牌上限+X，然后摸X张牌并视为使用一张【解甲归田】（目标角色不能使用这些装备牌直到其回合结束，X为存活角色数的一半且向下取整）；每轮结束时，若你本轮未执行过回合，你执行一个额外回合；当你失去装备区里的牌后，你回复1点体力。",

  jsrg_caofang: "合曹芳",
  jsrg_caofang_prefix: "合",
  jsrgzhaotu: "诏图",
  jsrgzhaotu_info:
    "每轮限一次，你可以将一张红色非锦囊牌当【乐不思蜀】使用，然后当前回合结束后，目标角色执行一个手牌上限-2的额外回合。",
  jsrgjingju: "惊惧",
  jsrgjingju_info:
    "你可以将其他角色判定区里的一张牌移至你的判定区里，视为使用一张基本牌。",
  jsrgweizhui: "危坠",
  jsrgweizhui_info:
    "主公技，其他魏势力角色的结束阶段，其可以将一张黑色手牌当【过河拆桥】对你使用。",

  jsrg_sunjun: "合孙峻",
  jsrg_sunjun_prefix: "合",
  jsrgyaoyan: "邀宴",
  jsrgyaoyan_info:
    "准备阶段，你可以令所有角色依次选择是否于本回合结束时参与议事，若此议事结果为：红色，你获得任意名未参与议事的角色各一张手牌；黑色，你可以对一名参与议事的角色造成2点伤害。",
  jsrgbazheng: "霸政",
  jsrgbazheng_info:
    "当你参与的议事意见展示时，本回合受到过你造成伤害的角色意见视为与你相同。",

  jsrg_luxun: "合陆逊",
  jsrg_luxun_prefix: "合",
  jsrgyoujin: "诱进",
  jsrgyoujin_info:
    "出牌阶段开始时，你可以与一名角色拼点，双方本回合不能使用或打出点数小于各自拼点牌的手牌，赢的角色视为对没赢的角色使用一张【杀】。",
  jsrgdailao: "待劳",
  jsrgdailao_info:
    "出牌阶段，若你没有可以使用的手牌，你可以展示所有手牌并摸两张牌，然后结束此回合。",
  jsrgzhubei: "逐北",
  jsrgzhubei_info:
    "锁定技，你对本回合受到过伤害的角色造成的伤害+1；你对本回合失去过最后手牌的角色使用牌无次数限制。",

  jsrg_guoxun: "合郭循",
  jsrg_guoxun_prefix: "合",
  jsrgeqian: "遏前",
  jsrgeqian_info:
    "结束阶段，你可以蓄谋任意次；当你使用【杀】或蓄谋牌指定其他角色为唯一目标后，你可以令此牌不计入次数限制并获得目标一张牌，然后目标可以令你本回合计算与其的距离+2。",
  jsrgfusha: "伏杀",
  jsrgfusha_info:
    "限定技，出牌阶段，若你的攻击范围内仅有一名角色，你可以对其造成X点伤害（X为你的攻击范围且至多为游戏人数）。",

  jsrg_sunlubansunluyu: "合孙鲁班孙鲁育",
  jsrg_sunlubansunluyu_prefix: "合",
  jsrgdaimou: "殆谋",
  jsrgdaimou_info:
    "每回合各限一次，当一名角色使用【杀】指定其他角色/你为目标时，你可以用牌堆顶的牌蓄谋/你须弃置你区域里的一张蓄谋牌。",
  jsrgfangjie: "芳洁",
  jsrgfangjie_info:
    "准备阶段，若你：没有蓄谋牌，你回复1点体力并摸一张牌；有蓄谋牌，你可以弃置任意张你区域里的蓄谋牌并失去此技能。",

  jsrg_zhaoyun: "合赵云",
  jsrg_zhaoyun_prefix: "合",
  jsrglonglin: "龙临",
  jsrglonglin_info:
    "当其他角色于其出牌阶段内首次使用【杀】指定目标后，你可以弃置一张牌令此【杀】无效，然后其可以视为对你使用一张【决斗】，当你以此法造成伤害后，其本阶段不能再使用手牌。",
  jsrgzhendan: "镇胆",
  jsrgzhendan_info:
    "你可以将一张非基本手牌当任意基本牌使用或打出；当你受到伤害后或每轮结束时，你摸X张牌，此技能本轮失效（X为本轮所有角色执行过的回合数且至多为5）。",

  caoshuang: "曹爽",
  shanzhuan: "擅专",
  shanzhuan_info:
    "当你对一名其他角色造成伤害后，若其判定区里没有延时锦囊牌，你可以将其一张牌置于其判定区：若此牌不为延时锦囊牌，则红色牌视为【乐不思蜀】、黑色牌视为【兵粮寸断】。结束阶段，若你本回合未造成过伤害，你可以摸一张牌。",
  tuogu: "托孤",
  tuogu_info:
    "当一名角色死亡时，你可以令其选择其武将牌上的一个技能（限定技、觉醒技、主公技、隐匿技除外），然后你失去上一次以此法获得的技能，获得此技能。",

  ol_wenqin: "文钦",
  olguangao: "犷骜",
  olguangao_info:
    "你使用【杀】可以多指定一个目标，其他角色使用【杀】可以多指定你为目标。然后若你的手牌数为偶数，你摸一张牌且可以令此【杀】对任意目标无效。",
  olhuiqi: "彗企",
  olhuiqi_info:
    "觉醒技，每回合结束后，若本回合包括你有且仅有三名角色成为过牌的目标，你回复1点体力并获得〖偕举〗。",
  olxieju: "偕举",
  olxieju_info:
    "出牌阶段限一次，你可以选择任意名本回合成为过牌目标的角色，令其各可以将一张黑色牌当【杀】使用。",

  jsrg_gaoxiang: "合高翔",
  jsrg_gaoxiang_prefix: "合",
  jsrgchiying: "驰应",
  jsrgchiying_info:
    "出牌阶段限一次，你可以选择一名角色，令其攻击范围内的其他角色各弃置一张牌。若弃置的基本牌数不大于其体力值，其获得这些基本牌。",

  jsrg_liuyong: "合刘永",
  jsrg_liuyong_prefix: "合",
  jsrgdanxin: "丹心",
  jsrgdanxin_info:
    "你可以将X张牌当【推心置腹】使用（X为此技能本回合发动次数），你须展示获得和给出的牌，以此法得到红桃牌的角色回复1点体力并摸一张牌，此牌结算结束后，本回合你计算与目标角色的距离+1。",
  jsrgfengxiang: "封乡",
  jsrgfengxiang_info:
    "锁定技，每回合限一次，当你受到或造成伤害后，你须与一名其他角色交换装备区里的所有牌，若你装备区里的牌数因此减少，你摸等同于减少数的牌。",

  jsrg_weiwenzhugezhi: "合卫温诸葛直",
  jsrg_weiwenzhugezhi_prefix: "合",
  jsrgfuhai: "浮海",
  jsrgfuhai_info:
    "出牌阶段限一次，你可以令所有其他角色同时展示一张手牌（没有则跳过），然后你选择顺时针或逆时针方向并摸X张牌（X为从你开始，该方向上的角色展示的点数连续严格递增或严格递减的牌数且至少为1）。",

  jsrg_zhangxuan: "合张嫙",
  jsrg_zhangxuan_prefix: "合",
  jsrgtongli: "同礼",
  jsrgtongli_info:
    "当你于出牌阶段内使用基本牌或普通锦囊牌指定目标后，若你手牌中的花色数等于你本阶段已使用过的牌数，你可以展示所有手牌，令此牌效果额外执行一次。",
  jsrgshezang: "奢葬",
  jsrgshezang_info:
    "每轮限一次，当你或你回合内有角色进入濒死状态时，你可以亮出牌堆顶的四张牌，然后获得其中任意张花色各不相同的牌。",

  chentai: "陈泰",
  dcctjiuxian: "救陷",
  dcctjiuxian_info:
    "出牌阶段限一次，你可以重铸一半的手牌（向上取整），视为使用一张【决斗】（此牌对目标角色造成伤害后，你可以令其攻击范围内的一名其他角色回复1点体力）。",
  dcchenyong: "沉勇",
  dcchenyong_info: "结束阶段，你可以摸X张牌（X为你本回合使用过牌的类别数）。",

  jsrg_guozhao: "合郭照",
  jsrg_guozhao_prefix: "合",
  jsrgpianchong: "偏宠",
  jsrgpianchong_info:
    "一名角色的结束阶段，若你于此回合内失去过牌，你可以进行判定，若结果为红色/黑色，你摸你此回合进入弃牌堆的红色/黑色牌数量的牌。",
  jsrgzunwei: "尊位",
  jsrgzunwei_info:
    "出牌阶段限一次，你可以选择一名其他角色并选择一项（每项限一次）：1.将手牌摸至与其相同（至多摸五张）；2.将其装备区里的牌移至你的装备区，直到你装备区里的牌数不小于其；3.将体力回复至与其相同。",

  // 江山如故·衰
  jsrg_yuanshao: "梦袁绍",
  jsrg_yuanshao_prefix: "梦",
  jsrgzhimeng: "执盟",
  jsrgzhimeng_info:
    "准备阶段，你可以亮出牌堆顶存活角色数张牌，令所有角色同时展示一张手牌，展示不重复花色牌的角色获得亮出牌中此花色的所有牌。",
  jsrgtianyu: "天予",
  jsrgtianyu_info:
    "当一张伤害类牌或装备牌置入弃牌堆后，若此牌本回合未属于过任何角色，你可以获得之。",
  jsrgzhuni: "诛逆",
  jsrgzhuni_info:
    "出牌阶段限一次，你可以令所有角色同时指定一名除你外的角色：你本回合对被指定次数唯一最多的角色使用牌无次数距离限制。",
  jsrghezhi: "合志",
  jsrghezhi_info:
    "主公技，锁定技，其他群势力角色因〖诛逆〗指定的角色视为与你指定的相同。",

  jsrg_liubiao: "衰刘表",
  jsrg_liubiao_prefix: "衰",
  jsrgyansha: "宴杀",
  jsrgyansha_info:
    "准备阶段，你可以视为使用一张以任意名角色为目标的【五谷丰登】，结算后所有非目标角色依次可以将一张装备牌当【杀】对其中一名目标角色使用（无距离限制）。",
  jsrgqingping: "清平",
  jsrgqingping_info:
    "结束阶段，若你的攻击范围内的角色手牌数均大于0且不大于你，你可以摸等同于这些角色数的牌。",

  jsrg_zhangjiao: "衰张角",
  jsrg_zhangjiao_prefix: "衰",
  jsrgxiangru: "相濡",
  jsrgxiangru_info:
    "当一名已受伤其他角色/你受到致命伤害时，你/已受伤其他角色可以交给伤害来源两张牌并防止此伤害。",
  jsrgwudao: "悟道",
  jsrgwudao_info: `觉醒技，当一名角色进入濒死状态时，若你没有手牌，你加1点体力上限并回复1点体力，获得${get.poptip("jsrgjinglei")}。`,
  jsrgjinglei: "惊雷",
  jsrgjinglei_info:
    "准备阶段，你可以选择一名角色，然后你令任意名手牌数之和小于其的角色各对其造成1点雷电伤害。",

  jsrg_yangqiu: "衰阳球",
  jsrg_yangqiu_prefix: "衰",
  jsrgsaojian: "扫奸",
  jsrgsaojian_info:
    "出牌阶段限一次，你可以观看一名其他角色的手牌并向其以外的角色展示其中一张，然后其重复弃置一张手牌（至多五张）直至其弃置了你展示的牌。然后若其手牌数大于你，你失去1点体力。",

  jsrg_zhanghuan: "衰张奂",
  jsrg_zhanghuan_prefix: "衰",
  jsrgzhushou: "诛首",
  jsrgzhushou_info:
    "每回合结束时，若你于本回合内失去过牌，你可以选择弃牌堆中本回合置入的点数唯一最大的牌，然后对本回合最后正面朝上失去此牌的角色造成1点伤害。",
  jsrgyangge: "扬戈",
  jsrgyangge_mizhao: "密诏",
  jsrgyangge_info: `每轮限一次，体力值最低的其他角色可以于其出牌阶段对你发动${get.poptip("mizhao")}。`,

  jsrg_caojiewangfu: "衰曹节王甫",
  jsrg_caojiewangfu_prefix: "衰",
  jsrgzonghai: "纵害",
  jsrgzonghai_info:
    "每轮限一次，当其他角色进入濒死状态时，你可以令其选择至多两名角色，仅被选择的角色可以于此次濒死结算中使用牌；其脱离濒死状态或死亡后，你对其选择的角色各造成1点伤害。",
  jsrgjueyin: "绝禋",
  jsrgjueyin_info:
    "当你每回合首次受到伤害后，你可以摸三张牌，然后本回合所有角色受到的伤害+1。",

  jsrg_zhangju: "衰张举",
  jsrg_zhangju_prefix: "衰",
  jsrgqiluan: "起乱",
  jsrgqiluan_info:
    "每回合限两次，当你需要使用【杀】或【闪】时，你可以弃置任意张牌，令至多等量名其他角色选择是否替你使用之，当有角色响应时，你摸等同于你弃置数量的牌。",
  jsrgxiangjia: "相假",
  jsrgxiangjia_info:
    "出牌阶段限一次，若你装备区内有武器牌，你可以视为使用一张【借刀杀人】，结算后目标可以视为对你使用一张【借刀杀人】。",

  jsrg_chenfan: "衰陈蕃",
  jsrg_chenfan_prefix: "衰",
  jsrggangfen: "刚忿",
  jsrggangfen_info:
    "手牌数大于你的角色使用【杀】指定目标后，你可以成为此【杀】的额外目标，并令所有其他角色也可以如此做。然后使用者展示所有手牌：若黑色手牌数小于目标数，则取消所有目标。",
  jsrgdangren: "当仁",
  jsrgdangren_info:
    "转换技，阳：当你需要对你使用【桃】时，你可以视为使用之；阴：当你需要对其他角色使用【桃】时，你须视为使用之。",

  jsrg_songhuanghou: "衰宋皇后",
  jsrg_songhuanghou_prefix: "衰",
  jsrgzhongzen: "众谮",
  jsrgzhongzen_info:
    "锁定技，弃牌阶段开始时，手牌数小于你的角色各交给你一张手牌，本阶段结束时，若你本阶段弃置的黑桃牌数大于体力值，你弃置所有牌。",
  jsrgxuchong: "虚宠",
  jsrgxuchong_info:
    "当你成为牌的目标后，你可以选择一项：1.摸一张牌；2.当前回合角色本回合手牌上限+2。然后你获得一张【影】。",

  jsrg_dongzhuo: "衰董卓",
  jsrg_dongzhuo_prefix: "衰",
  jsrgguanshi: "观势",
  jsrgguanshi_info:
    "出牌阶段限一次，你可以将【杀】当【火攻】对任意名角色使用，当此牌未对其中一名角色造成伤害时，此牌对剩余目标当【决斗】结算。",
  jsrgcangxiong: "藏凶",
  jsrgcangxiong_info:
    "当你的一张牌被弃置或被其他角色得到后，你可以用此牌蓄谋，然后若此时为你的出牌阶段，你摸一张牌。",
  jsrgjiebing: "劫柄",
  jsrgjiebing_info_identity: `觉醒技，准备阶段，若你区域内的蓄谋牌数大于主公的体力值，你加2点体力上限并回复2点体力，然后获得${get.poptip("jsrgbaowei")}。`,
  jsrgjiebing_info: `觉醒技，准备阶段，若你区域内的蓄谋牌数大于每轮首位角色的体力值，你加2点体力上限并回复2点体力，然后获得${get.poptip("jsrgbaowei")}。`,
  jsrgbaowei: "暴威",
  jsrgbaowei_info:
    "锁定技，结束阶段，若本回合使用或打出过牌的其他角色：为一或两名，你对其中一名角色造成2点伤害；大于两名，你失去2点体力。",

  jsrg_yl_luzhi: "衰卢植",
  jsrg_yl_luzhi_prefix: "衰",
  jsrgruzong: "儒宗",
  jsrgruzong_info:
    "回合结束时，若你本回合使用牌指定过的目标角色均为同一名且其：不为你，你可以将手牌摸至与其手牌数相同（至多摸五张）；为你，你可以令任意名其他角色将手牌摸至与你手牌数相同。",
  jsrgdaoren: "蹈刃",
  jsrgdaoren_info:
    "出牌阶段限一次，你可以将一张手牌交给一名角色，然后你对你与其攻击范围内均包含的所有角色各造成1点伤害。",

  // 江山如故·兴
  jsrg_simazhao: "梦司马昭",
  jsrg_simazhao_prefix: "梦",
  jin_jsrg_simazhao: "梦司马昭",
  jin_jsrg_simazhao_prefix: "梦",
  jsrgqiantun: "谦吞",
  jsrgqiantun_info:
    "出牌阶段限一次，你可以令一名其他角色展示至少一张手牌，然后你与其拼点（其本次拼点牌只能从展示牌中选择），若你：赢，你获得其展示的手牌；没赢，你获得其未展示的手牌。最后你展示所有手牌。",
  jsrgqiantun_tag: "invisible",
  jsrgxiezheng: "挟征",
  jsrgxiezheng_info:
    "结束阶段，你可以令至多三名角色依次将一张手牌置于牌堆顶，然后视为使用一张【兵临城下】，此牌结算结束后，若未造成过伤害，你失去1点体力。",
  jsrgzhaoxiong: "昭凶",
  jsrgzhaoxiong_info:
    "限定技，准备阶段，若你已受伤且发动过〖挟征〗，你可以变更势力至晋，失去〖谦吞〗，然后获得〖威肆〗、〖荡异〗。",
  jsrgweisi: "威肆",
  jsrgweisi_info:
    "出牌阶段限一次，你可以选择一名其他角色，令其将任意张手牌移出游戏直到回合结束，然后视为对其使用一张【决斗】，此牌对其造成伤害后，你获得其所有手牌。",
  jsrgdangyi: "荡异",
  jsrgdangyi_info:
    "主公技，每局游戏限X次（X为你获得此技能时已损失的体力值+1），当你造成伤害时，你可以令此伤害+1。",

  jsrg_dengai: "兴邓艾",
  jsrg_dengai_prefix: "兴",
  jsrgpiqi: "辟奇",
  jsrgpiqi_info:
    "出牌阶段限两次，你可以视为对一名本阶段未以此法选择过的角色使用一张无距离限制的【顺手牵羊】，与目标距离1以内的角色本回合可以将一张【闪】当【无懈可击】使用。",
  jsrgzhoulin: "骤临",
  jsrgzhoulin_info:
    "当你使用【杀】对一名角色造成伤害时，若本回合开始时其不在你的攻击范围内，此伤害+1。",

  jsrg_zhugedan: "兴诸葛诞",
  jsrg_zhugedan_prefix: "兴",
  jsrgzuozhan: "坐瞻",
  jsrgzuozhan_info:
    "游戏开始时，你选择你与至多两名其他角色，然后你的攻击范围+X（X为你选择角色中最大的体力值且至多为5）。当“坐瞻”角色死亡后，你令一名存活的“坐瞻”角色从弃牌堆中获得至多X张牌名各不相同的基本牌。",
  jsrgcuibing: "摧冰",
  jsrgcuibing_info:
    "锁定技，出牌阶段结束时，你发动此技能：将手牌摸或弃置至X张（X为你攻击范围内的角色数且至多为5）。若你因此弃置了牌，你弃置场上的至多等量张牌，否则你跳过弃牌阶段。",
  jsrglangan: "阑干",
  jsrglangan_info:
    "锁定技，当其他角色死亡后，你回复1点体力并摸两张牌，然后你的攻击范围-1（至多-3）。",

  jsrg_wenyang: "兴文鸯",
  jsrg_wenyang_prefix: "兴",
  jsrgfuzhen: "覆阵",
  jsrgfuzhen_info:
    "准备阶段，你可以失去1点体力并视为使用一张无距离限制的雷【杀】，此【杀】可以多指定至多两个目标，然后你秘密选择其中一名目标角色。此【杀】结算结束后：你摸造成伤害值张牌；若未对秘密选择的角色造成伤害，你视为对所有目标再使用一张雷【杀】。",

  jsrg_limi: "兴李密",
  jsrg_limi_prefix: "兴",
  jsrgciyin: "辞应",
  jsrgciyin_info:
    "每回合限一次，你可以将至少X张牌当任意基本牌使用或打出（X为本回合未进入过弃牌堆的花色数且至少为1）。此牌结算流程结束后，若本回合所有花色的牌均进入过弃牌堆，你将手牌摸至体力上限。",
  jsrgchendu: "陈笃",
  jsrgchendu_info:
    "锁定技，当你的牌因使用、打出或弃置进入弃牌堆时，若数量大于2，你将这些牌交给其他角色（若此时不为你的回合内，则选择的角色须包含当前回合角色）。",

  jsrg_lukang: "兴陆抗",
  jsrg_lukang_prefix: "兴",
  jsrgzhuwei: "筑围",
  jsrgzhuwei_info:
    "出牌阶段限一次，你可以移动场上一张装备牌，然后你可以令一名攻击范围内的角色数变为0的角色失去2点体力。",
  jsrgkuangjian: "匡谏",
  jsrgkuangjian_info:
    "你可以将一张装备牌当任意基本牌使用（目标不能为你且无次数限制），结算后目标角色使用此装备牌。",

  jsrg_tufashujineng: "兴秃发树机能",
  jsrg_tufashujineng_prefix: "兴",
  jsrgqinrao: "侵扰",
  jsrgqinrao_info:
    "其他角色的出牌阶段开始时，你可以将一张牌当【决斗】对其使用，结算流程中若其手牌中有可以打出的【杀】，其须打出响应，否则其展示所有手牌。",
  jsrgfuran: "复燃",
  jsrgfuran_info:
    "当你受到伤害后，若你不在伤害来源的攻击范围内，你可以于此回合结束时回复1点体力。",

  jsrg_wangjun: "兴王濬",
  jsrg_wangjun_prefix: "兴",
  jsrgchengliu: "乘流",
  jsrgchengliu_info:
    "准备阶段，你可以对一名装备区里的牌数小于你的角色造成1点伤害并令本回合接下来以此法造成的伤害+1，然后你可以弃置装备区里的一张牌，对一名本回合未以此法选择过的角色重复此流程。",
  jsrgjianlou: "舰楼",
  jsrgjianlou_info:
    "每回合限一次，当装备牌进入弃牌堆时，你可以弃置一张牌，选择并获得其中一张，然后若你的装备区里没有此副类别的牌，你使用之。",

  jsrg_simaliang: "兴司马亮",
  jsrg_simaliang_prefix: "兴",
  jsrgsheju: "慑惧",
  jsrgsheju_info:
    "锁定技，当你使用【杀】指定唯一目标后或成为【杀】的唯一目标后，你与对方议事：若结果为黑色，双方各减1点体力上限；否则意见为黑色的角色摸两张牌。",
  jsrgzuwang: "族望",
  jsrgzuwang_info: "锁定技，准备阶段和结束阶段，你将手牌摸至体力上限。",
  jsrgzuwang_append:
    '<span style="font-family: yuanli">“公何不讨人而惧为人所讨！”——何勖</span>',

  jsrg_malong: "兴马隆",
  jsrg_malong_prefix: "兴",
  jsrgfennan: "奋难",
  jsrgfennan_info:
    "出牌阶段限两次，你可以令一名角色选择一项：1.令你翻面，然后你移动其场上一张本回合未移动过的牌；2.令你观看其手牌并重铸其中至多三张。",
  jsrgxunji: "勋济",
  jsrgxunji_info:
    "结束阶段，若你本回合对本回合你使用牌指定过的其他角色均造成过伤害，你可以将弃牌堆中本回合造成过伤害的牌交给你选择的角色各一张。",

  jsrg_jiananfeng: "兴贾南风",
  jsrg_jiananfeng_prefix: "兴",
  jsrgshanzheng: "擅政",
  jsrgshanzheng_info:
    "出牌阶段限一次，你可以与任意名角色议事，若结果为：红色，你对一名未参与议事的角色造成1点伤害；黑色，你获得所有意见牌。",
  jsrgxiongbao: "凶暴",
  jsrgxiongbao_info:
    "当你参与议事时，你可以额外展示一张手牌，若如此做，其他角色改为随机展示手牌。",
  jsrgxiongbao_faq: "关于〖凶暴〗",
  jsrgxiongbao_faq_info:
    "<br>贾南风通过〖凶暴〗展示两张颜色不同的手牌作为意见牌时，视为贾南风无意见。",
  jsrgliedu: "烈妒",
  jsrgliedu_info: "锁定技，女性角色和手牌数大于你的角色不能响应你使用的牌。",
}

export default translates
