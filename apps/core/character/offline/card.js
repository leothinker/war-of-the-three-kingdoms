import { _status, game, get } from "wtk"

const cards = {
  hun_zhuge: {
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    derivation: "shen_huangyueying",
    skills: ["hun_zhuge_skill"],
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.1
      },
      equipValue(card, player) {
        if (player._zhuge_temp) {
          return 1
        }
        player._zhuge_temp = true
        var result = (() => {
          if (
            !game.hasPlayer(
              (current) =>
                get.distance(player, current) <= 1 &&
                player.canUse("sha", current) &&
                get.effect(current, { name: "sha" }, player, player) > 0,
            )
          ) {
            return 1.5
          }
          if (player.hasSha() && _status.currentPhase === player) {
            if (
              (player.getEquip("zhuge") && player.countUsed("sha")) ||
              player.getCardUsable("sha") === 0
            ) {
              return 10.5
            }
          }
          var num = player.countCards("h", "sha")
          if (num > 1) {
            return 6.5 + num
          }
          return 3.5 + num
        })()
        delete player._zhuge_temp
        return result
      },
      basic: {
        equipValue: 6,
      },
      tag: {
        valueswap: 1.5,
      },
    },
  },
  hun_bagua: {
    fullskin: true,
    type: "equip",
    subtype: "equip2",
    derivation: "shen_huangyueying",
    skills: ["hun_bagua_skill"],
    ai: {
      basic: {
        equipValue: 8,
      },
    },
  },
  lingling: {
    name: "lingling",
    fullskin: true,
    type: "equip",
    subtype: "equip4",
    derivation: "shen_huangyueying",
    skills: ["lingling_skill"],
    distance: { globalFrom: -2 },
    ai: {
      value(card, player) {
        if (
          !game.hasPlayer(
            (current) =>
              get.damageEffect(current, player, player, "thunder") > 0,
          )
        ) {
          return 0
        }
        return 8
      },
      equipValue(card, player) {
        if (
          !game.hasPlayer(
            (current) =>
              get.damageEffect(current, player, player, "thunder") > 0,
          )
        ) {
          return 0
        }
        return 8
      },
      basic: {
        equipValue: 2,
      },
    },
  },
  chixueqingfeng: {
    derivation: "jsrg_xiahouen",
    bingzhu: ["赵云"],
    cardcolor: "spade",
    type: "equip",
    fullskin: true,
    modeimage: "boss",
    subtype: "equip1",
    distance: { attackFrom: -1 },
    skills: ["chixueqingfeng"],
    ai: {
      equipValue: 6.7,
    },
  },
  hschenzhi_poker: {
    type: "poker",
    fullskin: true,
    noname: true,
    image: (card) => `image/card/lukai_${card.suit}.png`,
  },
  chunqiubi: {
    derivation: "chenshou",
    cardcolor: "heart",
    type: "equip",
    subtype: "equip5",
    skills: ["chunqiubi_skill"],
    fullskin: true,
    destroy: true,
    ai: {
      basic: {
        equipValue: 5,
        order: (card, player) => {
          const equipValue = get.equipValue(card, player) / 20
          return player?.hasSkillTag("reverseEquip")
            ? 8.5 - equipValue
            : 8 + equipValue
        },
        useful: 2,
        value: (card, player, index, method) => {
          if (
            !player.getCards("e").includes(card) &&
            !player.canEquip(card, true)
          ) {
            return 0.01
          }
          const info = get.info(card)
          const current = player.getEquip(info.subtype)
          const value =
            current && card !== current && get.value(current, player)
          let equipValue = info.ai.equipValue || info.ai.basic.equipValue
          if (typeof equipValue === "function") {
            if (method === "raw") {
              return equipValue(card, player)
            }
            if (method === "raw2") {
              return equipValue(card, player) - value
            }
            return Math.max(0.1, equipValue(card, player) - value)
          }
          if (typeof equipValue !== "number") {
            equipValue = 0
          }
          if (method === "raw") {
            return equipValue
          }
          if (method === "raw2") {
            return equipValue - value
          }
          return Math.max(0.1, equipValue - value)
        },
      },
      result: {
        target: (player, target, card) => get.equipResult(player, target, card),
      },
    },
    async onLose({ player }) {
      if (player.getStat().skill.chunqiubi_skill) {
        delete player.getStat().skill.chunqiubi_skill
      }
    },
  },
  huhaibi: {
    audio: true,
    fullskin: true,
    type: "equip",
    derivation: "ym_luoguanzhong",
    subtype: "equip5",
    bingzhu: ["ym_luoguanzhong"],
    cardcolor: "spade",
    skills: ["huhaibi_skill"],
    destroy: true,
    ai: {
      equipValue: 6,
      basic: {
        equipValue: 6,
      },
    },
    enable: true,
    selectTarget: -1,
    filterTarget: (card, player, target) =>
      player === target && target.canEquip(card, true),
    modTarget: true,
    allowMultiple: false,
    async equipCard(event) {
      const { card, target } = event
      if (!card?.cards.some((card2) => get.position(card2, true) !== "o")) {
        await target.equip(card)
      }
    },
    toself: true,
  },
}
export default cards
