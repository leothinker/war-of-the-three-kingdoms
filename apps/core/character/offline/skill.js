import { _status, game, get, lib, ui } from "wtk"

/** @type { importCharacterConfig['skill'] } */
const skills = {
  // 神貂蝉
  // 魅魂
  meihun: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin",
      target: "useCardToTargeted",
    },
    direct: true,
    filter(event, player) {
      if (event.name !== "phaseJieshu" && event.card.name !== "sha") {
        return false
      }
      return game.hasPlayer(
        (current) => current !== player && current.countCards("h"),
      )
    },
    async content(event, trigger, player) {
      let result = await player
        .chooseTarget(
          get.prompt2("meihun"),
          (card, player, target) =>
            target !== player && target.countCards("h") > 0,
        )
        .set("ai", (target) => {
          var player = _status.event.player
          var att = get.attitude(player, target)
          if (att > 0) {
            return 0
          }
          return 0.1 - att / target.countCards("h")
        })
        .forResult()
      if (!result.bool) {
        return
      }

      const target = result.targets[0]
      player.logSkill("meihun", target)
      event.target = target
      result = await player
        .chooseControl(lib.suit)
        .set("prompt", "请选择一种花色")
        .set("ai", () => lib.suit.randomGet())
        .forResult()

      const suit = result.control
      player.chat(get.translation(suit + 2))
      game.log(player, "选择了", `#y${get.translation(suit + 2)}`)
      if (target.countCards("h", { suit })) {
        result = await target
          .chooseCard(
            "he",
            `交给${get.translation(player)}一张${get.translation(suit)}花色的牌`,
            true,
            (card, player) => get.suit(card, player) === _status.event.suit,
          )
          .set("suit", suit)
          .forResult()
      } else {
        await player.discardPlayerCard(target, true, "h", "visible")
        return
      }
      if (result.bool && result.cards?.length) {
        await target.give(result.cards, player, "give")
      }
    },
  },
  // 惑心
  huoxin: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (game.countPlayer() < 3) {
        return false
      }
      for (var i of lib.suit) {
        if (player.countCards("h", { suit: i }) > 1) {
          return true
        }
      }
      return false
    },
    complexCard: true,
    position: "h",
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        var suit = get.suit(card)
        return (
          player.countCards(
            "h",
            (card2) => card !== card2 && get.suit(card2, player) === suit,
          ) > 0
        )
      }
      return get.suit(card, player) === get.suit(ui.selected.cards[0], player)
    },
    selectCard: 2,
    selectTarget: 2,
    filterTarget: lib.filter.notMe,
    multitarget: true,
    multiline: true,
    delay: false,
    discard: false,
    lose: false,
    check(card) {
      return 6 - get.value(card)
    },
    targetprompt: ["拼点发起人", "拼点目标"],
    async content(event, trigger, player) {
      const { targets, cards } = event
      const list = []
      for (let i = 0; i < targets.length; i++) {
        list.push([targets[i], cards[i]])
      }
      await game
        .loseAsync({
          gain_list: list,
          player: player,
          cards: cards,
          giver: player,
          animate: "giveAuto",
        })
        .setContent("gaincardMultiple")
      await game.delayx()

      if (!targets[0].canCompare(targets[1])) {
        return
      }

      const result = await targets[0].chooseToCompare(targets[1]).forResult()
      if (result.winner !== targets[0]) {
        targets[0].addMark("huoxin", 1)
      }
      if (result.winner !== targets[1]) {
        targets[1].addMark("huoxin", 1)
      }
    },
    marktext: "魅",
    intro: {
      name: "魅惑",
      name2: "魅惑",
      content: "mark",
    },
    group: "huoxin_control",
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (target.hasMark("huoxin")) {
            return -2
          }
          return -1
        },
      },
    },
  },
  huoxin_control: {
    audio: "huoxin",
    forced: true,
    trigger: { global: "phaseBeginStart" },
    sourceSkill: "huoxin",
    filter(event, player) {
      return (
        player !== event.player &&
        !event.player._trueMe &&
        event.player.countMark("huoxin") > 1
      )
    },
    logTarget: "player",
    skillAnimation: true,
    animationColor: "key",
    async content(event, trigger, player) {
      trigger.player.removeMark("huoxin", trigger.player.countMark("huoxin"))
      trigger.player._trueMe = player
      game.addGlobalSkill("autoswap")
      if (trigger.player === game.me) {
        game.notMe = true
        if (!_status.auto) {
          ui.click.auto()
        }
      }
      trigger.player.addSkill("huoxin2")
    },
  },
  huoxin2: {
    trigger: {
      player: ["phaseAfter", "dieAfter"],
      global: "phaseBeforeStart",
    },
    lastDo: true,
    charlotte: true,
    forceDie: true,
    forced: true,
    silent: true,
    sourceSkill: "huoxin",
    async content(event, trigger, player) {
      player.removeSkill("huoxin2")
    },
    onremove(player) {
      if (player === game.me) {
        if (!game.notMe) {
          game.swapPlayerAuto(player._trueMe)
        } else {
          delete game.notMe
        }
        if (_status.auto) {
          ui.click.auto()
        }
      }
      delete player._trueMe
    },
  },
  // 神典韦
  // 捐甲
  juanjia: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame",
    },
    forced: true,
    filter(event, player) {
      return (
        (event.name !== "phase" || game.phaseNumber === 0) &&
        player.hasEnabledSlot(2)
      )
    },
    async content(event, trigger, player) {
      await player.disableEquip(2)
      await player.expandEquip(1)
    },
  },
  // 挈挟
  qiexie: {
    mod: {
      aiValue(player, card, num) {
        if (card.name.indexOf("qiexie_") === -1 || get.position(card) !== "e") {
          return num
        }
        const owner = get.owner(card)
        if (player !== owner) {
          return 0
        }
        if (
          _status.currentPhase !== player ||
          _status.event.skill !== "cuijue"
        ) {
          return num + 3
        }
      },
      aiUseful() {
        return lib.skill.qiexie.mod.aiValue.apply(this, arguments)
      },
    },
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.countEmptySlot(1) > 0
    },
    async content(event, trigger, player) {
      if (!_status.characterlist) {
        game.initCharacterList()
      }
      _status.characterlist.randomSort()

      const list = []
      for (const name of _status.characterlist) {
        if (
          get.character(name, 3).some((skill) => {
            const info = get.plainText(get.skillInfoTranslation(skill))
            if (!info.includes("【杀】")) {
              return false
            }
            const list = get.skillCategoriesOf(skill, player)
            list.remove("锁定技")
            return list.length === 0
          })
        ) {
          list.push(name)
          if (list.length >= 5) {
            break
          }
        }
      }
      const num = player.countEmptySlot(1)
      if (!list.length || !num) {
        return
      }
      const result = await player
        .chooseButton(
          [
            `挈挟：选择${num > 1 ? "至多" : ""}${get.cnNumber(num)}张武将置入武器栏`,
            [
              list,
              (item, type, position, noclick, node) => {
                return lib.skill.qiexie.$createButton(
                  item,
                  type,
                  position,
                  noclick,
                  node,
                )
              },
            ],
          ],
          [1, num],
          true,
        )
        .set("ai", (button) => {
          const name = button.link
          const skills = get.character(name, 3).filter((skill) => {
            const info = get.plainText(get.skillInfoTranslation(skill))
            if (!info.includes("【杀】")) {
              return false
            }
            const list = get.skillCategoriesOf(skill, get.player())
            list.remove("锁定技")
            return list.length === 0
          })
          let eff = 0.2
          for (const skill of skills) {
            eff += get.skillRank(skill, "in")
          }
          return eff
        })
        .forResult()
      if (result?.bool) {
        const list = result.links
        game.addVideo("skill", player, [event.name, [list]])
        _status.characterlist.removeArray(list)
        game.broadcastAll(
          (player, list) => {
            player.tempname.addArray(list)
            for (var name of list) {
              lib.skill.qiexie.createCard(name)
            }
          },
          player,
          list,
        )
        const cards = list.map((name) => {
          const card = game.createCard(`qiexie_${name}`, "none", "none")
          return card
        })
        player.$gain2(cards)
        await game.delayx()
        for (const card of cards) {
          await player.equip(card)
        }
      }
    },
    $createButton(item, type, position, noclick, node) {
      node = ui.create.buttonPresets.character(
        item,
        "character",
        position,
        noclick,
      )
      const info = lib.character[item]
      const skills = info[3].filter((skill) => {
        var info = get.skillInfoTranslation(skill)
        if (!info.includes("【杀】")) {
          return false
        }
        var list = get.skillCategoriesOf(skill, get.player())
        list.remove("锁定技")
        return list.length === 0
      })
      if (skills.length) {
        const skillstr = skills
          .map((i) => `[${get.translation(i)}]`)
          .join("<br>")
        const skillnode = ui.create.caption(
          `<div class="text" data-nature=${get.groupnature(info[1], "raw")}m style="font-family: ${"xingkai"},xinwei">${skillstr}</div>`,
          node,
        )
        skillnode.style.left = "2px"
        skillnode.style.bottom = "2px"
      }
      node._customintro = (uiintro, evt) => {
        const character = node.link,
          characterInfo = get.character(node.link)
        let capt = get.translation(character)
        if (characterInfo) {
          const infoHp = get.infoMaxHp(characterInfo[2])
          capt += `&nbsp;&nbsp;范围：${infoHp}`
        }
        uiintro.add(capt)
        if (lib.characterTitle[node.link]) {
          uiintro.addText(get.colorspan(lib.characterTitle[node.link]))
        }
        for (let i = 0; i < skills.length; i++) {
          if (lib.translate[`${skills[i]}_info`]) {
            const translation =
              lib.translate[`${skills[i]}_ab`] ||
              get.translation(skills[i]).slice(0, 2)
            if (lib.skill[skills[i]] && lib.skill[skills[i]].nobracket) {
              uiintro.add(
                `<div><div class="skilln">${get.translation(skills[i])}</div><div>${get.skillInfoTranslation(skills[i], null, false)}</div></div>`,
              )
            } else {
              uiintro.add(
                `<div><div class="skill">【${translation}】</div><div>${get.skillInfoTranslation(skills[i], null, false)}</div></div>`,
              )
            }
            if (lib.translate[`${skills[i]}_append`]) {
              uiintro._place_text = uiintro.add(
                `<div class="text">${lib.translate[`${skills[i]}_append`]}</div>`,
              )
            }
          }
        }
      }
      return node
    },
    video(player, info) {
      for (var name of info[0]) {
        lib.skill.qiexie.createCard(name)
      }
    },
    createCard(name) {
      if (!_status.postReconnect.qiexie) {
        _status.postReconnect.qiexie = [
          (list) => {
            for (var name of list) {
              lib.skill.qiexie.createCard(name)
            }
          },
          [],
        ]
      }
      _status.postReconnect.qiexie[1].add(name)
      if (!lib.card[`qiexie_${name}`]) {
        if (lib.translate[`${name}_ab`]) {
          lib.translate[`qiexie_${name}`] = lib.translate[`${name}_ab`]
        } else {
          lib.translate[`qiexie_${name}`] = lib.translate[name]
        }
        var info = lib.character[name]
        var card = {
          fullimage: true,
          image: `character:${name}`,
          type: "equip",
          subtype: "equip1",
          enable: true,
          selectTarget: -1,
          filterTarget(card, player, target) {
            if (player !== target) {
              return false
            }
            return target.canEquip(card, true)
          },
          modTarget: true,
          allowMultiple: false,
          content: lib.element.content.equipCard,
          toself: true,
          ai: {
            equipValue(card, player, index, raw) {
              return lib.skill.qiexie.mod.aiValue(player, card, 2)
            },
          },
          skills: ["qiexie_destroy"],
        }
        var maxHp = get.infoMaxHp(info[2])
        if (maxHp !== 1) {
          card.distance = { attackFrom: 1 - maxHp }
        }
        var skills = info[3].filter((skill) => {
          var info = get.skillInfoTranslation(skill)
          if (!info.includes("【杀】")) {
            return false
          }
          var list = get.skillCategoriesOf(skill, get.player())
          list.remove("锁定技")
          return list.length === 0
        })
        var str = "锁定技。"
        if (skills.length) {
          card.skills.addArray(skills)
          str += "你视为拥有技能"
          for (var skill of skills) {
            str += `〖${get.translation(skill)}〗`
            str += "、"
          }
          str = str.slice(0, str.length - 1)
          str += "；"
          card.ai.equipValue = (card, player) => {
            let val = maxHp
            if (player.hasSkill("qiexie")) {
              val *= 0.4
            } else {
              val *= 0.6
            }
            return lib.skill.qiexie.mod.aiValue(
              player,
              card,
              val + skills.length,
            )
          }
        }
        str += "此牌离开你的装备区后，改为置入剩余武将牌牌堆。"
        lib.translate[`qiexie_${name}_info`] = str
        var append = ""
        if (skills.length) {
          for (var skill of skills) {
            if (lib.skill[skill].nobracket) {
              append += `<div class="skilln">${get.translation(skill)}</div><div><span style="font-family: yuanli">${get.skillInfoTranslation(skill)}</span></div><br><br>`
            } else {
              var translation =
                lib.translate[`${skill}_ab`] ||
                get.translation(skill).slice(0, 2)
              append += `<div class="skill">【${translation}】</div><div><span style="font-family: yuanli">${get.skillInfoTranslation(skill)}</span></div><br><br>`
            }
          }
          str = str.slice(0, str.length - 8)
        }
        lib.translate[`qiexie_${name}_append`] = append
        lib.card[`qiexie_${name}`] = card
        game.finishCard(`qiexie_${name}`)
      }
    },
    subSkill: {
      destroy: {
        trigger: { player: "loseBegin" },
        equipSkill: true,
        forceDie: true,
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event.cards.some((card) => card.name.indexOf("qiexie_") === 0)
        },
        async content(event, trigger, player) {
          for (const card of trigger.cards) {
            if (card.name.indexOf("qiexie_") === 0) {
              card._destroy = true
              game.log(card, "被放回武将牌堆")
              const name = card.name.slice(7)
              if (player.tempname?.includes(name)) {
                game.broadcastAll(
                  (player, name) => {
                    player.tempname.remove(name)
                  },
                  player,
                  name,
                )
              }
              if (lib.character[name]) {
                _status.characterlist.add(name)
              }
            }
          }
        },
      },
    },
  },
  // 摧决
  cuijue: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he") > 0 //&&game.hasPlayer(target=>lib.skill.cuijue.filterTarget('SB',player,target));
    },
    filterCard: true,
    filterTarget(card, player, target) {
      if (
        player.getStorage("cuijue_used").includes(target) ||
        !player.inRange(target)
      ) {
        return false
      }
      var distance = get.distance(player, target)
      return !game.hasPlayer(
        (current) =>
          current !== target &&
          player.inRange(current) &&
          get.distance(player, current) > distance,
      )
    },
    selectTarget: [0, 1],
    filterOk() {
      var player = _status.event.player
      if (
        game.hasPlayer((target) =>
          lib.skill.cuijue.filterTarget("SB", player, target),
        )
      ) {
        return ui.selected.targets.length > 0
      }
      return true
    },
    position: "he",
    complexTarget: true,
    check: (card) => {
      var player = _status.event.player,
        goon = 0
      try {
        ui.selected.cards.add(card)
        if (
          game.hasPlayer((target) => {
            return lib.skill.cuijue.filterTarget("SB", player, target)
          })
        ) {
          goon = 6
        }
      } catch (e) {
        console.trace(e)
      }
      ui.selected.cards.remove(card)
      return goon - get.value(card)
    },
    async content(event, trigger, player) {
      const { target } = event
      if (target) {
        player.addTempSkill("cuijue_used", "phaseUseAfter")
        player.markAuto("cuijue_used", [target])
        target.damage("nocard")
      }
    },
    ai: {
      order: 2,
      result: {
        target: -1.5,
      },
      tag: {
        damage: 1,
      },
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true,
      },
    },
  },
  // 神贾诩
  // 炼魄
  jxlianpo: {
    audio: 2,
    init: () => {
      game.addGlobalSkill("jxlianpo_global")
    },
    onremove: () => {
      if (
        !game.hasPlayer((i) => i.hasSkill("jxlianpo", null, null, false), true)
      ) {
        game.removeGlobalSkill("jxlianpo_global")
      }
    },
    trigger: { global: "dieAfter" },
    filter(event, player) {
      if (lib.skill.jxlianpo.getMax(event.player).length <= 1) {
        return false
      }
      return event.source?.isIn()
    },
    forced: true,
    logTarget: "source",
    getMax: (dead) => {
      const curs = game.players.slice(0)
      if (get.itemtype(dead) === "player" && !curs.includes(dead)) {
        curs.push(dead)
      }
      const map = {
        zhu: curs.reduce((count, current) => {
          let num = 0
          if (["zhu", "zhong", "mingzhong"].includes(current.identity)) {
            num++
          }
          num += current.countMark("jxlianpo_mark_zhong")
          return num + count
        }, 0),
        fan: curs.reduce((count, current) => {
          let num = 0
          if (current.identity === "fan") {
            num++
          }
          num += current.countMark("jxlianpo_mark_fan")
          return num + count
        }, 0),
        nei: curs.reduce((count, current) => {
          let num = 0
          if (current.identity === "nei") {
            num++
          }
          num += current.countMark("jxlianpo_mark_nei")
          return num + count
        }, 0),
        commoner: curs.reduce((count, current) => {
          let num = 0
          if (current.identity === "commoner") {
            num++
          }
          num += current.countMark("jxlianpo_mark_commoner")
          return num + count
        }, 0),
      }
      let population = 0,
        identities = []
      for (const i in map) {
        const curPopulation = map[i]
        if (curPopulation >= population) {
          if (curPopulation > population) {
            identities = []
          }
          identities.add(i)
          population = curPopulation
        }
      }
      return identities
    },
    group: "jxlianpo_show",
    async content(event, trigger, player) {
      var source = trigger.source
      source.chooseDrawRecover(2, true)
    },
    mark: true,
    intro: {
      content: () =>
        `场上最大阵营为${lib.skill.jxlianpo
          .getMax()
          .map((i) => {
            if (i === "zhu") {
              return "主忠"
            }
            return get.translation(`${i}2`)
          })
          .join("、")}`,
    },
    $createButton(item, type, position, noclick, node) {
      node = ui.create.identityCard(item, position, noclick)
      node.link = item
      return node
    },
    subSkill: {
      show: {
        audio: "jxlianpo",
        trigger: { global: "roundStart" },
        filter(event, player) {
          var list = lib.config.mode_config.identity.identity.lastItem.slice()
          list.removeArray(
            game.filterPlayer().map((i) => {
              let identity = i.identity
              if (identity === "mingzhong") {
                identity = "zhong"
              }
              return identity
            }),
          )
          return list.length
        },
        forced: true,
        async content(event, trigger, player) {
          const list = lib.config.mode_config.identity.identity.lastItem.slice()

          const needRemoved = game.filterPlayer().map((current) => {
            var identity = current.identity
            return identity === "mingzhong" ? "zhong" : identity
          })
          list.removeArray(needRemoved).unique()

          const cards = [list, createCard]
          const title =
            '###炼魄：请展示一张未加入游戏或死亡角色的身份牌###<div class="text center">本轮该阵营角色数视为+1</div>'
          const next = player.chooseButton([title, cards], true)

          const result = await next.forResult()
          const choice = result.links[0]
          const mark = `jxlianpo_mark_${choice}`

          player
            .when({ global: "roundStart" }, false)
            .assign({
              firstDo: true,
            })
            .filter((evt) => evt !== trigger)
            .step(async (event, trigger, player) => {
              for (const storage in player.storage) {
                if (storage.startsWith("jxlianpo_mark_")) {
                  player.clearMark(storage)
                }
              }
            })

          player.addMark(mark, 1, false)
          event.videoId = lib.status.videoId++
          const createDialog = (player, identity, id) => {
            var dialog = ui.create.dialog(
              `${get.translation(player)}展示了“${get.translation(`${identity}2`)}”的身份牌<br>`,
              "forcebutton",
            )
            dialog.videoId = id
            ui.create.spinningIdentityCard(identity, dialog)
          }
          game.broadcastAll(createDialog, player, choice, event.videoId)
          let color = ""
          if (choice === "zhong") {
            color = "#y"
          } else if (choice === "fan") {
            color = "#g"
          } else if (choice === "nei") {
            color = "#b"
          }
          game.log(
            player,
            "展示了",
            `${color}${get.translation(`${choice}2`)}`,
            "的身份牌",
          )
          await game.delay(3)
          game.broadcastAll("closeDialog", event.videoId)

          return

          function createCard(item, type, position, noclick, node) {
            return lib.skill.jxlianpo.$createButton(
              item,
              type,
              position,
              noclick,
              node,
            )
          }
        },
      },
      global: {
        mod: {
          maxHandcard(player, num) {
            if (!lib.skill.jxlianpo.getMax().includes("fan")) {
              return
            }
            return (
              num -
              game.countPlayer((current) => {
                return current !== player && current.hasSkill("jxlianpo")
              })
            )
          },
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              if (!lib.skill.jxlianpo.getMax().includes("fan")) {
                return
              }
              return (
                num +
                game.countPlayer((current) => {
                  return current.hasSkill("jxlianpo")
                })
              )
            }
          },
          attackRange(player, num) {
            if (!lib.skill.jxlianpo.getMax().includes("fan")) {
              return
            }
            return (
              num +
              game.countPlayer((current) => {
                return current.hasSkill("jxlianpo")
              })
            )
          },
          cardSavable(card, player, target) {
            if (card.name === "tao" && !player.hasSkill("jxlianpo")) {
              if (!lib.skill.jxlianpo.getMax().includes("zhu")) {
                return
              }
              if (player === target) {
                return
              }
              return false
            }
          },
          playerEnabled(card, player, target) {
            if (card.name === "tao" && !player.hasSkill("jxlianpo")) {
              if (!lib.skill.jxlianpo.getMax().includes("zhu")) {
                return
              }
              if (player === target) {
                return
              }
              return false
            }
          },
        },
        trigger: { player: "dieAfter" },
        filter: () => {
          return !game.hasPlayer(
            (i) => i.hasSkill("jxlianpo", null, null, false),
            true,
          )
        },
        silent: true,
        forceDie: true,
        content: () => {
          game.removeGlobalSkill("jxlianpo_global")
        },
      },
    },
  },
  // 兆乱
  zhaoluan: {
    audio: 2,
    trigger: { global: "dieBegin" },
    filter(event, player) {
      return event.getParent().name === "dying" && event.player.isIn()
    },
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    logTarget: "player",
    check(event, player) {
      if (
        event.source?.isIn() &&
        get.attitude(player, event.source) > 0 &&
        player.identity === "fan"
      ) {
        return false
      }
      return get.attitude(player, event.player) > 3.5
    },
    async content(event, trigger, player) {
      var target = trigger.player
      player.awakenSkill(event.name)
      trigger.cancel()
      const skills = target.getSkills(null, false, false).filter((skill) => {
        var info = get.info(skill)
        if (info && !info.charlotte && !get.is.locked(skill)) {
          return true
        }
      })
      if (skills.length) {
        await target.removeSkills(skills)
      }
      await target.gainMaxHp(3)
      var num = 3 - target.getHp(true)
      if (num > 0) {
        await target.recover(num)
      }
      target.draw(4)
      player.addSkill("zhaoluan_effect")
      player.markAuto("zhaoluan_effect", target)
    },
    ai: {
      expose: 0.5,
      threaten: 3,
    },
    subSkill: {
      effect: {
        audio: 2,
        enable: "phaseUse",
        filter(event, player) {
          return player.getStorage("zhaoluan_effect").some((i) => i.isIn())
        },
        filterTarget(card, player, target) {
          return !player.getStorage("zhaoluan_hit").includes(target)
        },
        line: false,
        locked: true,
        charlotte: true,
        promptfunc() {
          var bodies = _status.event.player
            .getStorage("zhaoluan_effect")
            .filter((i) => i.isIn())
          return `你可以令${get.translation(bodies)}${bodies.length > 1 ? "中的一人" : ""}减1点体力上限并对一名你选择的角色造成1点伤害。`
        },
        delay: false,
        async content(event, trigger, player) {
          const bodies = player
            .getStorage("zhaoluan_effect")
            .filter((target) => target.isIn())

          let result
          if (bodies.length === 1) {
            result = { bool: true, targets: bodies }
          } else {
            result = await player
              .chooseTarget(
                "兆乱：请选择被减上限的傀儡",
                true,
                (card, player, target) => {
                  return get.event().targets.includes(target)
                },
              )
              .set("targets", bodies)
              .set("ai", (target) => {
                return 8 - get.attitude(_status.event.player, target)
              })
              .forResult()
          }

          if (!result.bool) {
            return
          }

          const target = result.targets[0]
          player.line(target)
          await target.loseMaxHp()
          await game.delayex()

          player.line(target)
          await event.targets[0].damage()
          if (!player.storage.zhaoluan_hit) {
            player
              .when("phaseUseAfter")
              .step(async (event, trigger, player) => {
                delete player.storage.zhaoluan_hit
              })
          }
          player.markAuto("zhaoluan_hit", event.targets)
        },
        ai: {
          order: 9,
          result: {
            player(player) {
              var bodies = player
                .getStorage("zhaoluan_effect")
                .filter((i) => i.isIn())
              var body
              if (bodies.length === 1) {
                body = bodies[0]
              } else {
                body = bodies.sort(
                  (a, b) => get.attitude(player, a) - get.attitude(player, b),
                )[0]
              }
              if (
                get.attitude(player, body) > 4 &&
                !body.isDamaged() &&
                body.getHp() <= 2
              ) {
                return -10
              }
              return 0
            },
            target(player, target) {
              return Math.sign(get.damageEffect(target, player, target))
            },
          },
        },
      },
    },
  },
  //神黄月英
  // 藏巧
  cangqiao: {
    audio: 2,
    trigger: {
      player: "useCard",
      global: "roundStart",
    },
    filter(event, player) {
      if (event.name === "useCard") {
        if (!["zheji", "nvzhuang", "numa"].includes(event.card.name)) {
          return false
        }
        return player.countCards("h") < player.maxHp
      }
      return true
    },
    async cost(event, trigger, player) {
      event.result = await player
        .chooseBool(get.prompt(event.skill), () => true)
        .forResult()
    },
    async content(event, trigger, player) {
      if (trigger.name === "useCard") {
        await player.drawTo(player.maxHp)
      } else {
        if (!_status.cangqiao) {
          game.broadcastAll(() => {
            _status.cangqiao = [
              { name: "zheji", number: 13, suit: "club" },
              { name: "nvzhuang", number: 9, suit: "heart" },
              { name: "numa", number: 13, suit: "club" },
            ]
            for (const info of _status.cangqiao) {
              if (!lib.inpile.includes(info.name)) {
                lib.inpile.add(info.name)
              }
            }
          })
        }
        const list = ["zheji", "nvzhuang", "numa"],
          cards = []
        for (const name of list) {
          let card = get.discardPile(name)
          if (card) {
            cards.add(card)
          } else {
            const info = _status.cangqiao.find((i) => i.name === name)
            if (info) {
              game.broadcastAll((info) => {
                _status.cangqiao.remove(info)
              }, info)
              card = game.createCard2(name, info.suit, info.number)
              card.addCardtag("gifts")
              cards.add(card)
            }
          }
        }
        if (cards.length) {
          await player.gain(cards, "draw2")
        }
      }
    },
  },
  // 神机
  shenji: {
    usable: 1,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      if (!event.targets.includes(player) || event.targets.length !== 1) {
        return false
      }
      if (get.color(event.card) !== "black") {
        return false
      }
      const storage = player.getStorage(
        "shenji",
        lib.inpile.filter((name) => get.type(name) === "delay"),
      )
      if (!storage.some((name) => player.hasUseTarget(name))) {
        return false
      }
      return game.hasPlayer((current) =>
        current.countCards("ej", { type: "equip" }),
      )
    },
    async cost(event, trigger, player) {
      const storage = player
        .getStorage(
          event.skill,
          lib.inpile.filter((name) => get.type(name) === "delay"),
        )
        .filter((name) => player.hasUseTarget(name))
      const choice = storage
        .map((name) => [
          name,
          player.getUseValue(get.autoViewAs({ name, isCard: false }, "unsure")),
        ])
        .reduce(
          (max, info) => {
            if (max[1] < info[1]) {
              return info
            }
            return max
          },
          [null, 0],
        )[0]
      const result = await player
        .chooseTarget(get.prompt2(event.skill), (_, player, target) =>
          target.countCards("ej", { type: "equip" }),
        )
        .set("ai", (target) => {
          const { player, choice } = get.event()
          const es = target.getCards("ej", { type: "equip" })
          if (!choice) {
            return 0
          }
          if (get.attitude(player, target) > 0) {
            return 5 - Math.min(...es.map((card) => get.equipValue(card)))
          }
          return Math.max(...es.map((card) => get.equipValue(card)))
        })
        .set("choice", choice)
        .forResult()
      event.result = {
        bool: result?.bool,
        targets: result?.targets,
        cost_data: choice,
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: choice,
      } = event
      const result = await player
        .choosePlayerCard(
          target,
          `###神械###将${get.translation(target)}场上的一张牌当作延时锦囊牌使用`,
          "ej",
          true,
        )
        .set("filterButton", ({ link }) => get.type(link) === "equip")
        .set("ai", ({ link }) => {
          const { player, target } = get.event()
          if (get.attitude(player, target) > 0) {
            return 10 - get.equipValue(link)
          }
          return get.equipValue(link)
        })
        .forResult()
      if (result?.bool && result.cards?.length) {
        const storage = player
          .getStorage(
            event.name,
            lib.inpile.filter((name) => get.type(name) === "delay"),
          )
          .filter((name) => player.hasUseTarget(name))
        const { links } = await player
          .chooseVCardButton(
            true,
            "神械：请选择要使用的延时锦囊牌",
            storage.slice(),
          )
          .set("ai", ({ link: [_, __, name] }) => {
            const { player, choice } = get.event()
            if (choice) {
              return name === choice
            }
            return player.getUseValue(name)
          })
          .set("choice", choice)
          .forResult()
        if (links?.length) {
          const name = links[0][2]
          storage.remove(name)
          if (!storage.length) {
            storage.addArray(
              lib.inpile.filter((name) => get.type(name) === "delay"),
            )
          }
          player.setStorage(event.name, storage, true)
          await player.chooseUseTarget(
            { name, storage: { equipEnable: true }, isCard: false },
            result.cards,
            true,
          )
        }
      }
    },
  },
  huaxiu: {
    audio: 2,
    usable: 1,
    enable: "phaseUse",
    onChooseToUse(event) {
      if (game.online) {
        return
      }
      event.set(
        "huaxiu",
        ["zheji", "nvzhuang", "numa"].filter((i) => i in lib.card),
      )
    },
    filter(event, player) {
      return event.huaxiu?.length
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      const list = event
        .getParent(2)
        .huaxiu.map((name) => [get.type(name), "", name])
      const result = await player
        .chooseButton(true, [
          "化朽",
          "选择要修改一种“藏巧”装备牌",
          [list, "vcard"],
        ])
        .set("ai", (button) => {
          const player = get.player(),
            name = button.link[2]
          const num = game.countPlayer((current) => {
            const hs = current.countVCards("h", (card) => name === card.name),
              es = current.countVCards("e", (card) => name === card.name),
              js = current.countVCards(
                "j",
                (card) =>
                  get.type(card) === "delay" &&
                  card.storage.equipEnable &&
                  name === get.name(card, false),
              )
            return (
              get.sgnAttitude(player, current) *
              (es + js + current === player ? hs : 0)
            )
          })
          return num
        })
        .forResult()
      if (result?.bool && result.links?.length) {
        const name = result.links[0][2],
          map = {
            zheji: "hun_zhuge",
            nvzhuang: "hun_bagua",
            numa: "lingling",
          }
        game.log(
          player,
          "将",
          `#y${get.translation({ name })}`,
          "升级为",
          `#y${get.translation({ name: map[name] })}`,
        )
        player.addTempSkill("huaxiu_restore", { player: "phaseBegin" })
        game.broadcastAll(
          (name, player, map) => {
            if (!_status.huaxiu_origin) {
              _status.huaxiu_origin = {}
              for (const name of ["zheji", "nvzhuang", "numa"]) {
                _status.huaxiu_origin[name] = {
                  info: lib.card[name],
                  translate: lib.translate[name],
                  translate2: lib.translate[`${name}_info`],
                }
              }
            }
            lib.card[name] = lib.card[map[name]]
            lib.translate[name] = lib.translate[map[name]]
            lib.translate[`${name}_info`] = lib.translate[`${map[name]}_info`]
            _status.huaxiu ??= {}
            _status.huaxiu[name] ??= []
            _status.huaxiu[name].add(player)
            lib.init.sheet(`
							.card[data-card-name = "${name}"]>.image {
								background-image: url(${lib.assetURL}image/card/${map[name]}.png) !important;
							}
						`)
          },
          name,
          player,
          map,
        )
        function check(name, target, method) {
          if (method === "e") {
            return target.hasVCard({ name }, "e")
          }
          if (method === "j") {
            return target.hasVCard((card) => {
              if (!card.storage?.equipEnable) {
                return false
              }
              return card.cards.some((cardx) => cardx.name === name)
            }, "j")
          }
          return false
        }
        const removeSkill = get.skillsFromEquips([{ name }]),
          addSkill = get.skillsFromEquips([{ name: map[name] }])
        for (const current of game.players) {
          const keepSkills = Object.values(current.additionalSkills).flat(),
            removeSkill2 = removeSkill.slice().removeArray(keepSkills)
          if (removeSkill2.length) {
            current.removeSkill(removeSkill2)
          }
          if (check(name, current, "j")) {
            current.addSkill(addSkill)
          }
          if (check(name, current, "e")) {
            current.addEquipTrigger({ name: map[name] })
          }
          const vcards = current.getVCards("e", { name })
          while (vcards.length) {
            const vcard = vcards.shift()
            current.$addVirtualEquip(vcard, vcard.cards)
          }
        }
      }
    },
    subSkill: {
      restore: {
        charlotte: true,
        onremove(player, skill) {
          get.info(skill).contentx.apply(this, [null, null, player])
        },
        trigger: { player: "phaseBegin" },
        filter(event, player) {
          for (const name of ["zheji", "nvzhuang", "numa"]) {
            if (_status.huaxiu?.[name]?.includes(player)) {
              return true
            }
          }
          return false
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          get.info(event.name).contentx.apply(this, arguments)
        },
        contentx(event, trigger, player) {
          game.broadcastAll((player) => {
            for (const name of ["zheji", "nvzhuang", "numa"]) {
              if (_status.huaxiu?.[name]?.includes(player)) {
                _status.huaxiu[name].remove(player)
                lib.init.sheet(`
									.card[data-card-name = "${name}"]>.image {
										background-image: url(${lib.assetURL}image/card/${name}.png) !important;
									}
								`)
              }
            }
          }, player)
          function check(name, target, method) {
            if (method === "e") {
              return target.hasVCard({ name }, "e")
            }
            if (method === "j") {
              return target.hasVCard((card) => {
                if (!card.storage?.equipEnable) {
                  return false
                }
                return card.cards.some((cardx) => cardx.name === name)
              }, "j")
            }
            return false
          }
          const map = {
            zheji: "hun_zhuge",
            nvzhuang: "hun_bagua",
            numa: "lingling",
          }
          for (const name of ["zheji", "nvzhuang", "numa"]) {
            if (name in _status.huaxiu && !_status.huaxiu[name].length) {
              game.log(`#y${get.translation({ name })}`, "的效果还原了")
              game.broadcastAll((name) => {
                delete _status.huaxiu[name]
              }, name)
              lib.card[name] = _status.huaxiu_origin[name].info
              lib.translate[name] = _status.huaxiu_origin[name].translate
              lib.translate[`${name}_info`] =
                _status.huaxiu_origin[name].translate2
              const addSkill = get.skillsFromEquips([{ name }]),
                removeSkill = get.skillsFromEquips([{ name: map[name] }])
              for (const current of game.players) {
                const keepSkills = Object.values(
                    current.additionalSkills,
                  ).flat(),
                  removeSkill2 = removeSkill.slice().removeArray(keepSkills)
                if (removeSkill2.length) {
                  current.removeSkill(removeSkill2)
                }
                if (check(name, current, "j")) {
                  current.addSkill(addSkill)
                } else if (check(name, current, "e")) {
                  current.addEquipTrigger({ name })
                }
                const vcards = current.getVCards("e", { name })
                while (vcards.length) {
                  const vcard = vcards.shift()
                  current.$addVirtualEquip(vcard, vcard.cards)
                }
              }
            }
          }
        },
      },
    },
    ai: {
      order: 10,
      result: {
        player: 1,
      },
    },
  },
  hun_zhuge_skill: {
    equipSkill: true,
    firstDo: true,
    locked: true,
    audio: "zhuge_skill",
    mod: {
      cardUsable(card, player, num) {
        const cards = player.getCards(
          "e",
          (card) => get.name(card) === "hun_zhuge",
        )
        if (card.name === "sha") {
          if (
            !cards.length ||
            player.hasSkill("hun_zhuge_skill", null, false) ||
            cards.some(
              (card) =>
                card !== _status.hun_zhuge_temp &&
                !ui.selected.cards.includes(card),
            )
          ) {
            if (get.is.versus() || get.is.changban()) {
              return num + 3
            }
            return Infinity
          }
        }
      },
      cardEnabled2(card, player) {
        if (
          !_status.event.addCount_extra ||
          player.hasSkill("hun_zhuge_skill", null, false)
        ) {
          return
        }
        const cards = player.getCards(
          "e",
          (card) => get.name(card) === "hun_zhuge",
        )
        if (card && cards.includes(card)) {
          let cardz
          try {
            cardz = get.card()
          } catch (e) {
            return
          }
          if (cardz?.name !== "sha") {
            return
          }
          _status.hun_zhuge_temp = card
          const bool = lib.filter.cardUsable(
            get.autoViewAs(cardz, ui.selected.cards.concat([card])),
            player,
          )
          delete _status.hun_zhuge_temp
          if (!bool) {
            return false
          }
        }
      },
    },
    trigger: { player: ["useCard1", "useCardToPlayered"] },
    filter(event, player, triggername) {
      if (event.card.name !== "sha") {
        return false
      }
      if (event.name === "useCard") {
        return (
          !event.audioed &&
          player.countUsed("sha", true) > 1 &&
          event.getParent().type === "phase"
        )
      }
      return game.dead.length && event.target.countCards("h")
    },
    async cost(event, trigger, player) {
      if (trigger.name === "useCard") {
        event.result = { bool: true }
      } else {
        event.result = await player
          .chooseTarget(
            `###${get.prompt(event.skill)}###令任意名死亡角色依次观看${get.translation(trigger.target)}的手牌并可以重铸其中一张牌`,
            [1, game.dead.length],
          )
          .set("filterTarget", (_, player, target) => target.isDead())
          .set("ai", (target) => get.attitude(get.player(), target) > 0)
          .set("deadTarget", true)
          .forResult()
      }
    },
    async content(event, trigger, player) {
      if (trigger.name === "useCard") {
        trigger.audioed = true
      } else {
        event.targets.sortBySeat(_status.currentPhase)
        for (const current of event.targets) {
          if (!current.isDead()) {
            continue
          }
          await current.viewHandcards(trigger.target)
          const cards = trigger.target.getCards("h", (card) =>
            lib.filter.cardRecastable(card, trigger.target, trigger.target),
          )
          if (!cards.length) {
            return
          }
          const result = await current
            .chooseCardButton(
              `请选择重铸${get.translation(trigger.target)}的一张牌`,
              cards,
            )
            .set("ai", ({ link }) => {
              const { player, target } = get.event()
              if (get.attitude(player, target) > 0) {
                return 20 - get.value(link)
              }
              return get.value(link)
            })
            .set("target", trigger.target)
            .set("forceDie", true)
            .forResult()
          if (result?.bool && result.links?.length) {
            await trigger.target.recast(result.links)
          }
        }
      }
    },
  },
  hun_bagua_skill: {
    equipSkill: true,
    audio: "bagua_skill",
    trigger: { player: ["chooseToRespondBegin", "chooseToUseBegin"] },
    filter(event, player) {
      if (event.responded) {
        return false
      }
      if (event.hun_bagua_skill) {
        return false
      }
      if (
        !event.filterCard?.(get.autoViewAs({ name: "shan" }, []), player, event)
      ) {
        return false
      }
      if (
        event.name === "chooseToRespond" &&
        !lib.filter.cardRespondable(
          get.autoViewAs({ name: "shan" }, []),
          player,
          event,
        )
      ) {
        return false
      }
      if (player.hasSkillTag("unequip2")) {
        return false
      }
      const evt = event.getParent()
      if (
        evt.player?.hasSkillTag("unequip", false, {
          name: evt.card ? evt.card.name : null,
          target: player,
          card: evt.card,
        })
      ) {
        return false
      }
      return true
    },
    check(event, player) {
      if (!event) {
        return true
      }
      if (event.ai1 || event.ai) {
        const ai = event.ai1 || event.ai
        const tmp = _status.event
        _status.event = event
        const result = ai({ name: "shan" }, _status.event.player, event)
        _status.event = tmp
        if (result > 0) {
          return true
        }
      }
      const type = event.name === "chooseToRespond" ? "respond" : "use"
      const evt = event.getParent()
      if (player.hasSkillTag("noShan", null, type)) {
        return false
      }
      if (
        !evt?.card ||
        !evt.player ||
        player.hasSkillTag("useShan", null, type)
      ) {
        return true
      }
      if (
        evt.card &&
        evt.player &&
        player.isLinked() &&
        game.hasNature(evt.card) &&
        get.attitude(player, evt.player._trueMe || evt.player) > 0
      ) {
        return false
      }
      return true
    },
    async content(event, trigger, player) {
      trigger.hun_bagua_skill = true
      if (game.dead.length) {
        const { targets } = await player
          .chooseTarget(`###${get.prompt(event.name)}###令一名死亡角色卜算3`)
          .set("filterTarget", (_, player, target) => target.isDead())
          .set("ai", (target) => get.attitude(get.player(), target) > 0)
          .set("deadTarget", true)
          .forResult()
        if (targets?.length) {
          player.line(targets[0])
          game.log(player, "令", targets[0], "卜算3")
          await targets[0].chooseToGuanxing(3).set("forceDie", true)
        }
      }
      const result = await player
        .judge("hun_bagua", (card) => (get.color(card) === "red" ? 1.5 : -0.5))
        .set("judge2", (result) => result.bool)
        .forResult()
      if (result.bool > 0) {
        trigger.untrigger()
        trigger.set("responded", true)
        trigger.result = {
          bool: true,
          card: get.autoViewAs({ name: "shan", isCard: true }, []),
          cards: [],
        }
      }
    },
    ai: {
      respondShan: true,
      freeShan: true,
      skillTagFilter(player, tag, arg) {
        if (tag !== "respondShan" && tag !== "freeShan") {
          return
        }
        if (player.hasSkillTag("unequip2")) {
          return false
        }
        if (!arg?.player) {
          return true
        }
        if (
          arg.player.hasSkillTag("unequip", false, {
            target: player,
          })
        ) {
          return false
        }
        return true
      },
      effect: {
        target(card, player, target, effect) {
          if (target.hasSkillTag("unequip2")) {
            return
          }
          if (
            player.hasSkillTag("unequip", false, {
              name: card ? card.name : null,
              target: target,
              card: card,
            }) ||
            player.hasSkillTag("unequip_ai", false, {
              name: card ? card.name : null,
              target: target,
              card: card,
            })
          ) {
            return
          }
          if (get.tag(card, "respondShan")) {
            return 0.5
          }
        },
      },
    },
  },
  lingling_skill: {
    equipSkill: true,
    trigger: {
      player: "phaseZhunbeiBegin",
      global: "roundEnd",
    },
    getIndex(event, player) {
      if (event.name === "phaseZhunbei") {
        return 1
      }
      const es = player.getCards(
          "e",
          (card) => get.info(card)?.name === "lingling",
        ),
        js = player.getCards("j", (card) => {
          if (get.type(card) !== "delay") {
            false
          }
          const vcard = card[card.cardSymbol]
          if (!vcard?.storage?.equipEnable) {
            return false
          }
          return vcard.cards.some(
            (cardx) => get.info(cardx)?.name === "lingling",
          )
        })
      return es.concat(js)
    },
    filter(event, player, triggername, card) {
      if (event.name === "phaseZhunbei") {
        return true
      }
      if (!game.dead.length) {
        return false
      }
      return !event.next[event.next.length - 1]?.lingling?.includes(card)
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name === "phaseZhunbei") {
        const { targets } = await player
          .chooseTarget(`軨軨：选择对一名角色造成1点雷电伤害`, true)
          .set("ai", (target) =>
            get.damageEffect(target, get.player(), get.player(), "thunder"),
          )
          .forResult()
        if (targets?.length) {
          await targets[0].damage(player, "thunder")
        }
      } else {
        trigger.next[trigger.next.length - 1].lingling ??= []
        trigger.next[trigger.next.length - 1].lingling.add(event.indexedData)
        const targets = game.dead.slice()
        const map = await game
          .chooseAnyOL(targets, get.info(event.name).chooseControl, [
            player,
            event.indexedData,
          ])
          .forResult()
        for (const target of targets) {
          let source = game.findPlayer((current) =>
              current.hasCard((card) => card === event.indexedData, "ej"),
            ),
            aim
          const control = map.get(target).control
          if (control === "上家") {
            aim = source?.previous
          } else if (control === "下家") {
            aim = source?.next
          }
          if (!source || !aim) {
            return
          }
          await target
            .moveCard(true, source, aim, (card) => {
              const cardx = get.event().card
              if (get.itemtype(card) === "card") {
                return card === cardx
              }
              return card === cardx[cardx.cardSymbol]
            })
            .set("card", event.indexedData)
            .set("forceDie", true)
            .setContent(async (event, trigger, player) => {
              if (
                player.canMoveCard(
                  null,
                  event.nojudge,
                  event.sourceTargets,
                  event.aimTargets,
                  event.filter,
                  event.canReplace ? "canReplace" : "noReplace",
                )
              ) {
                const source = event.sourceTargets[0],
                  aim = event.aimTargets[0]
                let position = "j"
                event.result = {
                  bool: true,
                  links: [event.card],
                  card: event.card,
                }
                if (source.getCards("e").includes(event.card)) {
                  position = "e"
                  await aim.equip(event.card)
                } else {
                  await aim.addJudge(event.card, event.card?.cards)
                }
                if (event.card.cards?.length) {
                  source.$give(event.card.cards, aim, false)
                }
                game.log(source, "的", event.card, "被移动给了", aim)
                event.result.position = position
                await game.delay()
              }
            })
        }
      }
    },
    chooseControl(player, source, card, eventId) {
      return player
        .chooseControl(["上家", "下家"])
        .set("prompt", "軨軨：秘密选择上家或下家")
        .set(
          "prompt2",
          `令${get.translation(source)}的${get.translation(card)}移动至其上家或下家`,
        )
        .set("ai", () => {
          //哪管死后洪水滔天
          const controls = get.event().controls.slice()
          return get.event().getRand() < 0.5 ? controls[0] : controls[1]
        })
        .set("id", eventId)
        .set("_global_waiting", true)
    },
  },
  chixueqingfeng: {
    equipSkill: true,
    trigger: { player: "useCardToPlayered" },
    filter(event) {
      return event.card.name === "sha"
    },
    logTarget: "target",
    forced: true,
    content() {
      var target = trigger.target
      target.addTempSkill("chixueqingfeng2")
      target.markAuto("chixueqingfeng2", [trigger.card])
    },
    ai: {
      unequip_ai: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (arg?.card && arg.card.name === "sha") {
          return true
        }
        return false
      },
    },
  },
  chixueqingfeng2: {
    equipSkill: true,
    trigger: { global: "useCardAfter" },
    forced: true,
    charlotte: true,
    popup: false,
    firstDo: true,
    onremove: true,
    filter(event, player) {
      return player.storage.chixueqingfeng2?.includes(event.card)
    },
    content() {
      player.storage.chixueqingfeng2.remove(trigger.card)
      if (!player.storage.chixueqingfeng2.length) {
        player.removeSkill("chixueqingfeng2")
      }
    },
    mark: true,
    marktext: "※",
    intro: {
      content: "无视防具且不能使用或打出手牌",
    },
    mod: {
      cardEnabled2(card) {
        if (get.position(card) === "h") {
          return false
        }
      },
    },
    ai: {
      unequip2: true,
    },
  },
  // 神马超
  // 狩骊
  shouli: {
    audio: 2,
    mod: {
      cardUsable(card) {
        if (card.storage?.shouli) {
          return Infinity
        }
      },
    },
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (
        player !== _status.currentPhase &&
        (name === "sha" || name === "shan")
      ) {
        return true
      }
    },
    filter(event, player) {
      if (event.responded || event.shouli || event.type === "wuxie") {
        return false
      }
      if (
        game.hasPlayer(
          (current) =>
            current.getCards("e", (card) => get.is.attackingMount(card))
              .length > 0,
        ) &&
        event.filterCard(
          get.autoViewAs(
            {
              name: "sha",
              storage: { shouli: true },
            },
            "unsure",
          ),
          player,
          event,
        )
      ) {
        return true
      }
      if (
        game.hasPlayer(
          (current) =>
            current.getCards("e", (card) => get.is.defendingMount(card))
              .length > 0,
        ) &&
        event.filterCard(
          get.autoViewAs(
            {
              name: "shan",
              storage: { shouli: true },
            },
            "unsure",
          ),
          player,
          event,
        )
      ) {
        return true
      }
      return false
    },
    delay: false,
    locked: false,
    filterTarget(card, player, target) {
      var event = _status.event,
        evt = event
      if (event._backup) {
        evt = event._backup
      }
      var equip3 = target.getCards("e", (card) =>
        get.is.defendingMount(card, false),
      )
      var equip4 = target.getCards("e", (card) =>
        get.is.attackingMount(card, false),
      )
      if (
        equip3.length &&
        equip3.some((card) =>
          evt.filterCard(
            get.autoViewAs(
              {
                name: "shan",
                storage: { shouli: true },
              },
              [card],
            ),
            player,
            event,
          ),
        )
      ) {
        return true
      }
      return equip4.some((card) => {
        var sha = get.autoViewAs(
          {
            name: "sha",
            storage: { shouli: true },
          },
          [card],
        )
        if (evt.filterCard(sha, player, event)) {
          if (!evt.filterTarget) {
            return true
          }
          return game.hasPlayer((current) =>
            evt.filterTarget(sha, player, current),
          )
        }
      })
    },
    prompt: "将场上的一张坐骑牌当做【杀】或【闪】使用或打出",
    async content(event, trigger, player) {
      /** @type {GameEvent} */
      // @ts-expect-error 类型必然存在
      const evt = event.getParent(2)
      evt.set("shouli", true)

      const equip3 = event.target.getCards("e", (card) =>
        get.is.defendingMount(card, false),
      )
      const equip4 = event.target.getCards("e", (card) =>
        get.is.attackingMount(card, false),
      )

      const cardsCanUse = []
      const backupx = _status.event
      _status.event = evt
      try {
        if (
          equip3.length &&
          equip3.some((card) => {
            var shan = get.autoViewAs(
              {
                name: "shan",
                storage: { shouli: true },
              },
              [card],
            )
            if (evt.filterCard(shan, player, event)) {
              return true
            }
            return false
          })
        ) {
          cardsCanUse.push("shan")
        }
        if (
          equip4.length &&
          equip4.some((card) => {
            var sha = get.autoViewAs(
              {
                name: "sha",
                storage: { shouli: true },
              },
              [card],
            )
            if (
              evt.filterCard(sha, player, evt) &&
              (!evt.filterTarget ||
                game.hasPlayer((current) => {
                  return evt.filterTarget(sha, player, current)
                }))
            ) {
              return true
            }
            return false
          })
        ) {
          cardsCanUse.push("sha")
        }
      } catch (e) {
        game.print(e)
      }
      _status.event = backupx

      let result
      if (cardsCanUse.length === 1) {
        event.cardName = cardsCanUse[0]
        const cards = cardsCanUse[0] === "shan" ? equip3 : equip4
        if (cards.length === 1) {
          result = {
            bool: true,
            links: [cards[0]],
          }
        } else {
          result = await player
            .choosePlayerCard(true, event.target, "e")
            .set("filterButton", (button) => {
              return _status.event.cards.includes(button.link)
            })
            .set("cards", cards)
            .forResult()
        }
      } else {
        result = await player
          .choosePlayerCard(true, event.target, "e")
          .set("filterButton", (button) => {
            const card = button.link
            return get.is.attackingMount(card) || get.is.defendingMount(card)
          })
          .forResult()
      }

      if (result.bool && result.links?.length) {
        const name =
          event.cardName ||
          (get.is.attackingMount(result.links[0]) ? "sha" : "shan")
        if (evt.name === "chooseToUse") {
          game.broadcastAll(
            (result, name) => {
              lib.skill.shouli_backup.viewAs = {
                name: name,
                cards: [result],
                storage: { shouli: true },
              }
              lib.skill.shouli_backup.prompt = `选择${get.translation(name)}（${get.translation(result)}）的目标`
            },
            result.links[0],
            name,
          )
          evt.set("_backupevent", "shouli_backup")
          evt.backup("shouli_backup")
          evt.set(
            "openskilldialog",
            `选择${get.translation(name)}（${get.translation(result.links[0])}）的目标`,
          )
          evt.set("norestore", true)
          evt.set("custom", {
            add: {},
            replace: { window() {} },
          })
        } else {
          delete evt.result.used
          delete evt.result.skill
          evt.result.card = get.autoViewAs(
            {
              name: name,
              cards: [result.links[0]],
              storage: { shouli: true },
            },
            result.links,
          )
          evt.result.cards = [result.links[0]]
          event.target.$give(result.links[0], player, false)
          if (player !== event.target) {
            event.target.addTempSkill("fengyin")
          }
          event.target.addTempSkill("shouli_thunder")
          player.addTempSkill("shouli_thunder")
          evt.redo()
          return
        }
      }
      evt.goto(0)
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        var func =
          get.is[tag === "respondSha" ? "attackingMount" : "defendingMount"]
        return game.hasPlayer((current) =>
          current.hasCard((card) => func(card, false), "e"),
        )
      },
      order: 2,
      result: {
        player(player, target) {
          var att = Math.max(8, get.attitude(player, target))
          if (_status.event.type !== "phase") {
            return 9 - att
          }
          if (!player.hasValueTarget({ name: "sha" })) {
            return 0
          }
          return 9 - att
        },
      },
    },
    group: "shouli_init",
    subSkill: {
      thunder: {
        charlotte: true,
        trigger: { player: "damageBegin1" },
        forced: true,
        mark: true,
        async content(event, trigger, player) {
          trigger.num++
          game.setNature(trigger, "thunder")
        },
        marktext: "⚡",
        intro: { content: "受到的伤害+1且视为雷电伤害" },
        ai: {
          effect: {
            target: (card, player, target) => {
              if (!get.tag(card, "damage")) {
                return
              }
              if (
                target.hasSkillTag("nodamage", null, {
                  natures: ["thunder"],
                }) ||
                target.hasSkillTag("nothunder")
              ) {
                return "zeroplayertarget"
              }
              if (
                target.hasSkillTag("filterDamage", null, {
                  player: player,
                  card: new lib.element.VCard(
                    {
                      name: card.name,
                      nature: "thunder",
                    },
                    [card],
                  ),
                })
              ) {
                return
              }
              return 2
            },
          },
        },
      },
      init: {
        audio: "shouli",
        trigger: {
          global: "phaseBefore",
          player: "enterGame",
        },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0
        },
        logTarget: () => game.filterPlayer(),
        equips: [
          ["spade", 13, "dayuan"],
          ["heart", 5, "chitu"],
          ["diamond", 13, "zixing"],
          ["spade", 5, "jueying"],
          ["heart", 13, "zhuahuang"],
          ["club", 5, "dilu"],
          ["diamond", 13, "hualiu"],
        ],
        async content(event, trigger, player) {
          // @ts-expect-error player.getNext()
          const targets = game.filterPlayer().sortBySeat(player.getNext())
          event.targets = targets

          for (const target of targets) {
            if (target.isIn()) {
              let cardx = lib.skill.shouli_init.equips.randomRemove()
              if (!cardx) {
                return
              }
              cardx = {
                suit: cardx[0],
                number: cardx[1],
                name: cardx[2],
              }
              const card = game.createCard(cardx)
              if (!_status.shouli_equips) {
                _status.shouli_equips = []
              }
              _status.shouli_equips.push(card.cardid)
              if (card) {
                await target.chooseUseTarget(card, "nopopup", "noanimate", true)
                player.addSkill("shouli_remove")
              }
            }
          }
        },
      },
      remove: {
        trigger: {
          global: [
            "loseAfter",
            "loseAsyncAfter",
            "cardsDiscardAfter",
            "equipAfter",
          ],
        },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        forceDie: true,
        filter(event, player) {
          if (!_status.shouli_equips?.length) {
            return false
          }
          var cards = event.getd()
          return cards.filter((i) => _status.shouli_equips.includes(i.cardid))
            .length
        },
        content() {
          var cards = trigger.getd(),
            remove = []
          for (var card of cards) {
            if (_status.shouli_equips.includes(card.cardid)) {
              _status.shouli_equips.remove(card.cardid)
              remove.push(card)
            }
          }
          if (remove.length) {
            game.cardsGotoSpecial(remove)
            lib.skill.shouli_init.equips.addArray(
              remove.map((i) => [i.suit, i.number, i.name]),
            )
            game.log("坐骑牌", remove, "被移出了游戏")
          }
        },
      },
      backup: {
        async precontent(event, trigger, player) {
          const cards = event.result.card?.cards
          event.result.cards = cards
          event.result._apply_args = { addSkillCount: false }
          const owner = get.owner(cards[0])
          event.target = owner
          owner.$give(cards[0], player, false)
          player.popup(event.result.card.name, "metal")
          await game.delayx()
          event.getParent().addCount = false
          if (player !== event.target) {
            event.target.addTempSkill("fengyin")
          }
          event.target.addTempSkill("shouli_thunder")
          player.addTempSkill("shouli_thunder")
        },
        filterCard: () => false,
        prompt: "请选择【杀】的目标",
        selectCard: -1,
        log: false,
      },
    },
  },
  // 横骛
  hengwu: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      var suit = get.suit(event.card)
      if (
        !lib.suit.includes(suit) ||
        player.hasCard((card) => get.suit(card, player) === suit, "h")
      ) {
        return false
      }
      return game.hasPlayer((current) =>
        current.hasCard((card) => get.suit(card, current) === suit, "e"),
      )
    },
    async content(event, trigger, player) {
      await player.showHandcards()
      const suit = get.suit(trigger.card)

      const num = game.countPlayer((current) => {
        return current.countCards(
          "e",
          (card) => get.suit(card, current) === suit,
        )
      })
      await player.draw(num)
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (typeof card !== "object") {
            return
          }
          const suit = get.suit(card)
          if (
            !lib.suit.includes(suit) ||
            player.hasCard((i) => get.suit(i, player) === suit, "h")
          ) {
            return
          }
          return [
            1,
            0.8 *
              game.countPlayer((current) => {
                return current.countCards("e", (card) => {
                  return get.suit(card, current) === suit
                })
              }),
          ]
        },
        target: (card, player, target) => {
          if (
            card.name === "sha" &&
            !player.hasSkillTag(
              "directHit_ai",
              true,
              {
                target: target,
                card: card,
              },
              true,
            ) &&
            game.hasPlayer((current) => {
              return current.hasCard((cardx) => {
                return get.subtype(cardx) === "equip3"
              }, "e")
            })
          ) {
            return [0, -0.5]
          }
        },
      },
    },
  },
  // 神马超
  // 狩骊
  mark_shouli: {
    audio: 2,
    addMark(player, name) {
      const next = game.createEvent("gainShouli", false)
      next.player = player
      next.num = 1
      next.mark = name
      next.setContent("emptyEvent")
      if (player.countMark(name)) {
        next.hasMark = true
      }
      player.addMark(name, 1)
      return next
    },
    changeMark(player, target, name) {
      const num = player.countMark(name)
      const next = game.createEvent("gainShouli", false)
      next.player = target
      next.num = num
      next.mark = name
      next.setContent("emptyEvent")
      if (target.countMark(name)) {
        next.hasMark = true
      }
      player.removeMark(name, num, false)
      target.addMark(name, num, false)
      game.log(
        player,
        "的",
        `#g“${get.translation(name)}”`,
        "被移动给了",
        target,
      )
      return next
    },
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (name !== "sha" && name !== "shan") {
        return false
      }
      return (
        !player.getStorage("mark_shouli_used").includes(name) &&
        game.hasPlayer((current) => {
          return (
            current !== player &&
            current.hasMark(`mark_shouli_${name === "sha" ? "jun" : "li"}`)
          )
        })
      )
    },
    filter(event, player) {
      if (event.responded || event.mark_shouli || event.type === "wuxie") {
        return false
      }
      return ["sha", "shan"].some((name) => {
        if (
          !game.hasPlayer((current) => {
            return (
              current !== player &&
              current.hasMark(`mark_shouli_${name === "sha" ? "jun" : "li"}`)
            )
          })
        ) {
          return false
        }
        if (player.getStorage("mark_shouli_used").includes(name)) {
          return false
        }
        return event.filterCard(
          get.autoViewAs(
            { name: name, storage: { mark_shouli: true }, isCard: true },
            "unsure",
          ),
          player,
          event,
        )
      })
    },
    filterTarget(card, player, target) {
      if (ui.selected.targets?.length) {
        const owner = ui.selected.targets[0]
        return target === owner.getNext() || target === owner.getPrevious()
      }
      if (target === player) {
        return false
      }
      let event = _status.event,
        evt = event
      if (event._backup) {
        evt = event._backup
      }
      return ["sha", "shan"].some((name) => {
        const card = get.autoViewAs(
            { name: name, storage: { mark_shouli: true }, isCard: true },
            "unsure",
          ),
          mark = `mark_shouli_${name === "sha" ? "jun" : "li"}`
        if (
          !target.hasMark(mark) ||
          player.getStorage("mark_shouli_used").includes(name)
        ) {
          return false
        }
        if (!evt.filterCard(card, player, event)) {
          return false
        }
        if (name === "sha") {
          return (
            !evt.filterTarget ||
            game.hasPlayer((current) => evt.filterTarget(card, player, current))
          )
        }
        return true
      })
    },
    selectTarget: 2,
    complexTarget: true,
    multitarget: true,
    delay: false,
    locked: false,
    prompt:
      "移动一名其他角色的所有“骏”/“骊”至其上家或下家，并视为使用或打出一张【杀】/【闪】",
    async content(event, trigger, player) {
      const evt = event.getParent(2)
      evt.set("mark_shouli", true)
      const list = []
      const backupx = _status.event
      _status.event = evt
      ;["sha", "shan"].forEach((name) => {
        const card = get.autoViewAs(
            { name: name, storage: { mark_shouli: true }, isCard: true },
            "unsure",
          ),
          mark = `mark_shouli_${name === "sha" ? "jun" : "li"}`
        if (
          !event.targets[0].hasMark(mark) ||
          player.getStorage("mark_shouli_used").includes(name)
        ) {
          return false
        }
        if (name === "sha") {
          if (!evt.filterCard(card, player, evt)) {
            return false
          }
          if (
            evt.filterTarget &&
            !game.hasPlayer((current) =>
              evt.filterTarget(card, player, current),
            )
          ) {
            return false
          }
        } else if (!evt.filterCard(card, player, event)) {
          return false
        }
        list.push(["", "", name])
      })
      _status.event = backupx
      const result =
        list.length > 1
          ? await player
              .chooseButton(
                ["狩骊：选择你要视为使用或打出的牌", [list, "vcard"]],
                true,
              )
              .set("ai", (button) => {
                return Math.random()
              })
              .forResult()
          : {
              bool: true,
              links: list,
            }
      if (!result?.bool) {
        return
      }
      const name = result.links[0][2],
        mark = `mark_shouli_${name === "sha" ? "jun" : "li"}`
      get.info(event.name).changeMark(...event.targets, mark)
      player.addTempSkill("mark_shouli_used")
      player.markAuto("mark_shouli_used", name)
      if (evt.name === "chooseToUse") {
        game.broadcastAll((name) => {
          lib.skill.mark_shouli_backup.viewAs = {
            name: name,
            storage: { mark_shouli: true },
            isCard: true,
          }
          lib.skill.mark_shouli_backup.prompt = `选择${get.translation(name)}的目标`
        }, name)
        evt.set("_backupevent", "mark_shouli_backup")
        evt.backup("mark_shouli_backup")
        evt.set("openskilldialog", `选择${get.translation(name)}的目标`)
        evt.set("norestore", true)
        evt.set("custom", {
          add: {},
          replace: { window() {} },
        })
      } else {
        delete evt.result.used
        delete evt.result.skill
        evt.result.card = get.autoViewAs({
          name: name,
          storage: { mark_shouli: true },
          isCard: true,
        })
        evt.result.cards = []
        evt.redo()
        return
      }
      evt.goto(0)
    },
    mod: {
      targetInRange(card, player) {
        if (card?.storage?.mark_shouli) {
          return true
        }
      },
      cardUsable(card, player) {
        if (card?.storage?.mark_shouli) {
          return Infinity
        }
      },
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        return get
          .info("mark_shouli")
          .hiddenCard(player, tag === "respondSha" ? "sha" : "shan")
      },
      order: 2,
      result: {
        player(player, target) {
          var att = Math.max(8, get.attitude(player, target))
          if (ui.selected.targets?.length) {
            return 10 + att
          }
          if (_status.event.type !== "phase") {
            return 9 - att
          }
          if (!player.hasValueTarget({ name: "sha" }, false)) {
            return 0
          }
          return 9 - att
        },
      },
    },
    group: "mark_shouli_init",
    global: ["mark_shouli_effect", "mark_shouli_noequip"],
    subSkill: {
      effect: {
        trigger: {
          player: [
            "phaseDrawBegin2",
            "useCardToPlayer",
            "damageBegin3",
            "damageBegin4",
          ],
          source: "damageBegin1",
        },
        filter(event, player, name) {
          const target = name === "damageBegin1" ? event.source : event.player
          if (
            !target?.isIn() ||
            !game.hasPlayer((current) => current.hasSkill("mark_shouli"))
          ) {
            return false
          }
          const jun = target.countMark("mark_shouli_jun"),
            li = target.countMark("mark_shouli_li")
          if (name === "damageBegin4") {
            if (jun + li <= 0) {
              return false
            }
            if (event.hasNature()) {
              return true
            }
            return (
              event.card?.name &&
              ["wanjian", "nanman"].includes(event.card.name)
            )
          }
          if (name === "useCardToPlayer") {
            return event.card?.name === "sha" && jun > 2
          }
          if (event.name === "damage") {
            return li > 2
          }
          return (jun > 1 || li > 1) && !event.numFixed
        },
        async cost(event, trigger, player) {
          event.result = {
            bool: true,
            skill_popup: false,
          }
        },
        async content(event, trigger, player) {
          const name = event.triggername,
            target = trigger[name === "damageBegin1" ? "source" : "player"],
            jun = target.countMark("mark_shouli_jun"),
            li = target.countMark("mark_shouli_li"),
            num = game.countPlayer((current) => current.hasSkill("mark_shouli"))
          switch (name) {
            case "phaseDrawBegin2": {
              if (jun > 1) {
                trigger.num += num
              }
              if (li > 1) {
                trigger.num += num
              }
              break
            }
            case "useCardToPlayer": {
              trigger.target.addTempSkill("fengyin")
              break
            }
            case "damageBegin1": {
              if (li > 2) {
                game.setNature(trigger, "thunder")
              }
              if (li > 3) {
                trigger.num += num
              }
              break
            }
            case "damageBegin3": {
              if (li > 2) {
                game.setNature(trigger, "thunder")
              }
              if (li > 3) {
                trigger.num += num
              }
              break
            }
            default: {
              if (
                jun > 0 &&
                target.getPrevious()?.isIn() &&
                target.getPrevious() !== target
              ) {
                get
                  .info("mark_shouli")
                  .changeMark(target, target.getPrevious(), "mark_shouli_jun")
              }
              if (
                li > 0 &&
                target.getNext()?.isIn() &&
                target.getNext() !== target
              ) {
                get
                  .info("mark_shouli")
                  .changeMark(target, target.getNext(), "mark_shouli_li")
              }
              break
            }
          }
        },
        locked: false,
        mod: {
          globalFrom(from, to, distance) {
            if (!from.countMark("mark_shouli_jun")) {
              return
            }
            const num = game.countPlayer((current) =>
              current.hasSkill("mark_shouli"),
            )
            return distance - num
          },
          globalTo(from, to, distance) {
            if (!to.countMark("mark_shouli_li")) {
              return
            }
            const num = game.countPlayer((current) =>
              current.hasSkill("mark_shouli"),
            )
            return distance + num
          },
        },
      },
      noequip: {
        trigger: {
          player: "equipBefore",
        },
        filter(event, player) {
          return (
            (get.is.attackingMount(event.card) &&
              player.countMark("mark_shouli_jun")) ||
            (get.is.defendingMount(event.card) &&
              player.countMark("mark_shouli_li"))
          )
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.cancel()
          if (trigger.cards?.length) {
            const map = new Map(),
              targets = []
            for (const card of trigger.cards) {
              const owner = get.owner(card)
              if (owner) {
                targets.add(owner)
                map.set(owner, (map.get(owner) ?? []).concat([card]))
              }
            }
            if (targets.length) {
              await game
                .loseAsync({
                  map: map,
                  targets: targets,
                  cards: trigger.cards,
                })
                .setContent(async (event, trigger, player) => {
                  const { map, targets, cards } = event
                  for (const target of targets) {
                    const lose = map.get(target)
                    const next = target.lose(lose, ui.discardPile)
                    next.getlx = false
                    await next
                  }
                  game.log(cards, "进入了弃牌堆")
                })
            }
          }
        },
        mod: {
          targetEnabled(card, player, target) {
            if (
              (get.is.attackingMount(card) &&
                target.countMark("mark_shouli_jun")) ||
              (get.is.defendingMount(card) &&
                target.countMark("mark_shouli_li"))
            ) {
              return false
            }
          },
        },
      },
      used: {
        charlotte: true,
        onremove: true,
      },
      backup: {
        async precontent(event, trigger, player) {
          event.result._apply_args = { addSkillCount: false }
          player.popup(event.result.card.name, "metal")
          await game.delayx()
          event.getParent().addCount = false
        },
        filterCard: () => false,
        prompt: "请选择【杀】的目标",
        selectCard: -1,
        log: false,
      },
      init: {
        audio: "mark_shouli",
        trigger: {
          player: "enterGame",
          global: "phaseBefore",
        },
        filter(event, player) {
          if (!game.hasPlayer((current) => current !== player)) {
            return false
          }
          return event.name !== "phase" || game.phaseNumber === 0
        },
        async cost(event, trigger, player) {
          event.result = {
            bool: true,
            targets: game.filterPlayer((current) => current !== player),
          }
        },
        async content(event, trigger, player) {
          const marks = []
          for (let i = 0; i < 4; i++) {
            marks.push("mark_shouli_li")
            if (i < 3) {
              marks.push("mark_shouli_jun")
            }
          }
          for (const target of event.targets) {
            if (!marks.length) {
              break
            }
            const mark = marks.randomRemove()
            await get.info("mark_shouli").addMark(target, mark)
          }
        },
      },
      jun: {
        markimage2: "image/card/chitu.png",
        nopop: true,
        intro: {
          name: "骏",
          content(storage, player) {
            const list = [
              "⚡你与其他角色的距离-1",
              "⚡摸牌阶段，你多摸一张牌",
              "⚡当你使用【杀】指定目标后，该角色本回合非锁定技失效",
            ]
            const str =
              "⚡当你受到属性伤害或【南蛮入侵】、【万箭齐发】造成的伤害时，你的所有“骏”移动至你上家<br>⚡有“骏”的角色装备区里不能置入进攻坐骑牌"
            if (typeof storage !== "number" || storage <= 0) {
              return str
            }
            return `${list.slice(0, storage).join("<br>")}<br>${str}`
          },
        },
      },
      li: {
        markimage2: "image/card/dilu.png",
        nopop: true,
        intro: {
          name: "骊",
          content(storage, player) {
            const list = [
              "⚡其他角色与你的距离+1",
              "⚡摸牌阶段，你多摸一张牌",
              "⚡你造成或受到的伤害均视为雷电伤害",
              "⚡你造成或受到的伤害+1",
            ]
            const str =
              "⚡当你受到属性伤害或【南蛮入侵】、【万箭齐发】造成的伤害时，你的所有“骊”移动至你下家<br>⚡有“骊”的角色装备区里不能置入防御坐骑牌"
            if (typeof storage !== "number" || storage <= 0) {
              return str
            }
            return `${list.slice(0, storage).join("<br>")}<br>${str}`
          },
        },
      },
    },
  },
  // 横骛
  mark_hengwu: {
    audio: 2,
    trigger: {
      global: "gainShouli",
    },
    filter(event, player) {
      const mark = event.mark
      return event.hasMark && event.player.countMark(mark)
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw(trigger.player.countMark(trigger.mark))
    },
    ai: {
      combo: "mark_shouli",
    },
  },
  // 魔貂蝉
  // 幻惑
  huanhuo: {
    audio: 2,
    trigger: { global: "roundStart" },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      await player.draw(2)
      const num = Math.min(
        2,
        game.countPlayer((target) => target !== player),
      )
      if (!num) {
        return
      }
      const result = await player
        .chooseCardTarget({
          prompt: get.prompt(event.name),
          prompt2: `弃置至多两张牌并选择等量的其他角色。其下回合出牌阶段强制选中一张可以使用的手牌，且使用一张牌后随机弃置一张牌，直到其使用了两张牌后`,
          filterCard: lib.filter.cardDiscardable,
          selectCard: [1, num],
          filterTarget: lib.filter.notMe,
          selectTarget: [1, num],
          complexCard: true,
          position: "he",
          filterOk() {
            if (!ui.selected.cards.length) {
              return false
            }
            return ui.selected.cards.length === ui.selected.targets.length
          },
          ai1(card) {
            return get.event().resultAI.cards.includes(card)
          },
          ai2(target) {
            return get.event().resultAI.targets.includes(target)
          },
        })
        .set(
          "resultAI",
          (() => {
            let cards = player
                .getDiscardableCards(
                  player,
                  "he",
                  (card) => get.value(card) < 7.5,
                )
                .sort((a, b) => get.value(a) - get.value(b)),
              targets = game
                .filterPlayer(
                  (current) =>
                    current !== player &&
                    -get.attitude(player, current) * current.countCards("hs") >
                      0,
                )
                .sort((a, b) => {
                  const num1 =
                      -get.attitude(get.player(), a) * a.countCards("hs"),
                    num2 = -get.attitude(get.player(), b) * b.countCards("hs")
                  return num2 - num1
                })
            const num2 = Math.min(cards.length, targets.length, num)
            cards = cards.slice(0, num2)
            targets = targets.slice(0, num2)
            return { cards, targets }
          })(),
        )
        .forResult()
      if (result?.cards?.length && result.targets?.length) {
        const { cards, targets } = result
        await player.discard(cards)
        player.line(targets)
        targets.forEach((target) => target.addSkill(`${event.name}_mark`))
      }
    },
    subSkill: {
      backup: {
        filterCard(card, player, event) {
          return (
            get.itemtype(card) === "card" && card === get.event().huanhuo_debuff
          )
        },
        viewAs(cards, player) {
          if (cards.length) {
            const card = get.event().huanhuo_debuff
            return {
              name: get.name(card, player),
              nature: get.nature(card, player),
              cards: [card],
              isCard: true,
            }
          }
          return null
        },
        popname: true,
        log: false,
      },
      mark: {
        charlotte: true,
        mark: true,
        intro: {
          content:
            "下回合出牌阶段强制选中一张可以使用的手牌，且使用一张牌后随机弃置一张牌，直到使用了两张牌后",
        },
        trigger: { player: "phaseBegin" },
        firstDo: true,
        silent: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name)
          player.addTempSkill("huanhuo_limit")
        },
      },
      limit: {
        charlotte: true,
        trigger: { player: "phaseUseBegin" },
        silent: true,
        async content(event, trigger, player) {
          player.addTempSkill("huanhuo_debuff", "phaseUseAfter")
          player.addMark("huanhuo_debuff", 2, false)
        },
      },
      debuff: {
        charlotte: true,
        onremove: true,
        intro: { content: "当前“幻惑”剩余次数：#" },
        trigger: { player: ["chooseToUseBegin", "useCardAfter"] },
        filter(event, player) {
          if (event.name === "chooseToUse") {
            return event.type === "phase"
          }
          return event.isPhaseUsing(player)
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (trigger.name === "useCard") {
            player.removeMark(event.name, 1, false)
            const hs = player.getDiscardableCards(player, "h"),
              es = player.getDiscardableCards(player, "e")
            const card = hs.length ? hs.randomGet() : es?.randomGet()
            if (card) {
              await player.discard(card)
            }
            if (!player.hasMark(event.name)) {
              player.removeSkill(event.name)
            }
          } else {
            game.broadcastAll(() => (_status._huanhuo_debuff_check = true))
            const cards = player.getCards("h", (card) =>
              player.hasUseTarget(card, null, trigger),
            )
            game.broadcastAll(() => delete _status._huanhuo_debuff_check)
            if (!cards.length) {
              return
            }
            const card = cards.randomGet()
            trigger.set(event.name, card)
            const name = "huanhuo_backup"
            trigger.set(
              "openskilldialog",
              `受【${get.translation(event.name)}】影响，须使用${get.translation(card)}`,
            )
            trigger.set("norestore", true)
            trigger.set("_backupevent", name)
            trigger.set("custom", {
              add: {},
              replace: { window() {} },
            })
            trigger.backup(name)
          }
        },
      },
    },
  },
  // 倾世
  olqingshi: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return (
        !player.hasSkill("rumo") ||
        !game.hasPlayer((target) =>
          target.countCards("h", (card) => card.hasGaintag("olqingshi_tag")),
        )
      )
    },
    async cost(event, trigger, player) {
      let result
      if (!player.hasSkill("rumo")) {
        result = await player
          .chooseBool(get.prompt2(event.skill))
          .set("choice", true)
          .forResult()
      } else {
        result = { bool: true }
      }
      if (result.bool) {
        event.result = {
          bool: true,
          targets: game.filterPlayer().sortBySeat(),
        }
      }
    },
    async content(event, trigger, player) {
      if (!player.hasSkill("rumo")) {
        const name = `${event.name}_animate`
        player.trySkillAnimate(name, name, player.checkShow(name))
        player.addSkill("rumo")
      }
      const { targets } = event
      const effect = async (target) => {
        const card = get.cardPile((card) => {
          const info = get.info(card)
          return (
            get.is.damageCard(card) &&
            info.selectTarget &&
            get.select(info.selectTarget).every((num) => num === 1)
          )
        })
        if (card) {
          const next = target.gain(card, "draw")
          next.gaintag.add("olqingshi_tag")
          await next
        } else {
          target.chat("无牌可拿")
        }
      }
      await game.doAsyncInOrder(targets, effect)
    },
    group: ["olqingshi_effect"],
    subSkill: {
      tag: {},
      animate: {
        skillAnimation: true,
        animationColor: "metal",
      },
      effect: {
        audio: "olqingshi",
        trigger: {
          global: [
            "damageSource",
            "loseAfter",
            "cardsDiscardAfter",
            "loseAsyncAfter",
            "useCardToPlayer",
          ],
        },
        filter(event, player, name) {
          const tag = "olqingshi_tag"
          if (name === "useCardToPlayer") {
            const evtx = event.getParent()
            return (
              event.targets.length === 1 &&
              event.player !== player &&
              event.isFirstTarget &&
              game.hasPlayer2((target) => {
                return target.hasHistory("lose", (evt) => {
                  if ((evt.relatedEvent || evt.getParent()) !== evtx) {
                    return false
                  }
                  return Object.values(evt.gaintag_map || {})
                    .flat()
                    .includes(tag)
                })
              })
            )
          }
          if (event.name === "damage") {
            return (
              event.card &&
              event.cards &&
              game.hasPlayer2((target) => {
                return target.hasHistory("lose", (evt) => {
                  if (
                    evt.getParent().card !== event.card ||
                    evt.relatedEvent?.card === event.card
                  ) {
                    return false
                  }
                  return Object.values(evt.gaintag_map || {})
                    .flat()
                    .includes(tag)
                })
              })
            )
          }
          if (event.name.indexOf("lose") === 0) {
            if (event.getlx === false || event.position !== ui.discardPile) {
              return false
            }
          } else {
            var evt = event.getParent()
            if (evt.relatedEvent?.name === "useCard") {
              return false
            }
          }
          return lib.skill.olqingshi_effect.getCards(event, tag).length
        },
        getCards(event, tag) {
          const cards = []
          const targets = game.filterPlayer2()
          for (const target of targets) {
            if (event.name.startsWith("lose")) {
              const evt = event.getl(target)
              cards.addArray(
                evt.cards2.filter(
                  (card) =>
                    evt.gaintag_map?.[card.cardid]?.includes(tag) &&
                    get.position(card) === "d",
                ),
              )
            } else {
              game.checkGlobalHistory("cardMove", (evt) => {
                if (evt.name !== "cardsDiscard" || evt !== event) {
                  return false
                }
                const evtx = evt.getParent()
                if (evtx.name !== "orderingDiscard") {
                  return false
                }
                const evt2 = evtx.relatedEvent || evtx.getParent()
                target.checkHistory("lose", (evt3) => {
                  const evt4 = evt3.relatedEvent || evt3.getParent()
                  if (evt2 !== evt4) {
                    return false
                  }
                  cards.addArray(
                    evt3
                      .getl(target)
                      .cards2.filter(
                        (card) =>
                          evt3.gaintag_map?.[card.cardid]?.includes(tag) &&
                          get.position(card) === "d",
                      ),
                  )
                })
              })
            }
          }
          return cards
        },
        async cost(event, trigger, player) {
          const name = event.triggername
          if (name === "useCardToPlayer") {
            const targets = game.filterPlayer((target) =>
              lib.filter.targetEnabled2(trigger.card, trigger.player, target),
            )
            const next = player.chooseCardTarget({
              prompt: `###${get.prompt(event.skill, trigger.player)}###弃置一张牌，重新指定${get.translation(trigger.card)}的目标（无距离限制）`,
              filterCard: lib.filter.cardDiscardable,
              position: "he",
              filterTarget(card, player, target) {
                return get.event().targets.includes(target)
              },
              ai1(card) {
                if (get.event().goon) {
                  return 7 - get.value(card)
                }
                return 0
              },
              ai2(target) {
                return get.effect(
                  target,
                  get.event().getTrigger().card,
                  get.event().getTrigger().player,
                  get.player(),
                )
              },
              targets: targets,
              goon:
                Math.max(
                  ...targets
                    .filter((target) => target !== trigger.target)
                    .map((target) =>
                      get.effect(target, trigger.card, trigger.player, player),
                    ),
                ) >
                get.effect(
                  trigger.target,
                  trigger.card,
                  trigger.player,
                  player,
                ),
            })
            next.targetprompt2.add((target) => {
              if (
                !target.isIn() ||
                target !== get.event().getTrigger().target
              ) {
                return false
              }
              return "原目标"
            })
            event.result = await next.forResult()
          } else {
            event.result = {
              bool: true,
            }
          }
        },
        async content(event, trigger, player) {
          const name = event.triggername
          if (name === "useCardToPlayer") {
            const { cards, targets } = event
            await player.discard(cards)
            const evt = trigger.getParent()
            player.line(targets)
            evt.targets.length = 0
            evt.targets.addArray(targets)
            game.log(targets, "成为了", trigger.card, "的新目标")
          } else if (trigger.name === "damage") {
            await player.draw()
          } else {
            const cards = lib.skill[event.name].getCards(
              trigger,
              "olqingshi_tag",
            )
            await player.gain(cards, "gain2")
          }
        },
      },
    },
  },
  rumo: {
    charlotte: true,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      return !player.getRoundHistory("sourceDamage", (evt) => evt.num > 0)
        .length
    },
    forced: true,
    popup: false,
    content() {
      player.loseHp()
    },
    nopop: true,
    mark: true,
    marktext: "魔",
    intro: { content: "你已入魔" },
  },
  // 司马炎
  // 举棋
  jdjuqi: {
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      const storage = player.storage.jdjuqi
      return (
        event.player === player ||
        event.player.countCards(
          "h",
          (card) =>
            _status.connectMode ||
            (get.color(card, event.player) === storage ? "red" : "black"),
        )
      )
    },
    async cost(event, trigger, player) {
      const target = trigger.player
      if (target === player) {
        event.result = { bool: true }
      } else {
        const color = player.storage.jdjuqi ? "red" : "black"
        event.result = await target
          .chooseCard(
            (card, player) => get.color(card, player) === _status.event.color,
            `举棋：你可以交给${get.translation(player)}一张${get.translation(color)}手牌`,
          )
          .set("ai", (card) => {
            const player = get.player()
            const target = get.event().target
            if (get.attitude(player, target) <= 0) {
              return 0
            }
            return 6 - get.value(card)
          })
          .set("color", color)
          .set("target", player)
          .forResult()
      }
    },
    async content(event, trigger, player) {
      const target = trigger.player
      player.changeZhuanhuanji(event.name)
      if (target === player) {
        if (player.storage[event.name]) {
          await player.draw(3)
        } else {
          player.addTempSkill(`${event.name}_effect`)
        }
      } else {
        await target.showCards(event.cards)
        await target.give(event.cards, player, true)
      }
    },
    mark: true,
    zhuanhuanji: true,
    marktext: "☯",
    intro: {
      content(storage) {
        if (storage) {
          return "<li>准备阶段，你令你本回合使用牌无次数限制且造成的伤害+1<br><li>其他角色的准备阶段，其可以展示并交给你一张红色手牌"
        }
        return "<li>准备阶段，你摸三张牌<br><li>其他角色的准备阶段，其可以展示并交给你一张黑色手牌"
      },
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: { cardUsable: () => Infinity },
        forced: true,
        popup: false,
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          return event.card && event.getParent().type === "card"
        },
        async content(event, trigger, player) {
          trigger.num++
        },
        mark: true,
        intro: { content: "本回合使用牌无次数限制且造成的伤害+1" },
      },
    },
  },
  // 封土
  jdfengtu: {
    mode: ["identity", "guozhan", "doudizhu", "versus"],
    available(mode) {
      if (mode === "versus" && _status.mode === "three") {
        return false
      }
    },
    trigger: { global: "dieAfter" },
    filter(event, player) {
      //if (game.players.includes(event.player)) return false;
      return game.hasPlayer(
        (target) =>
          !game.getAllGlobalHistory(
            "everything",
            (evt) =>
              evt.name === "loseMaxHp" &&
              evt.getParent().name === "jdfengtu" &&
              evt.player === target,
          ).length,
      )
    },
    async cost(event, trigger, player) {
      event.result = await player
        .chooseTarget(get.prompt2(event.skill), (card, player, target) =>
          get.event().targets.includes(target),
        )
        .set("ai", (target) => {
          const player = get.event().player
          const att = get.attitude(player, target)
          if (target.maxHp <= 1) {
            return 114514119810 * get.sgn(-att)
          }
          if (player.identity === "nei" && target !== player) {
            return 0
          }
          return (target.maxHp - 1) * att
        })
        .set(
          "targets",
          game.filterPlayer(
            (target) =>
              !game.getAllGlobalHistory(
                "everything",
                (evt) =>
                  evt.name === "loseMaxHp" &&
                  evt.getParent().name === "jdfengtu" &&
                  evt.player === target,
              ).length,
          ),
        )
        .forResult()
    },
    async content(event, trigger, player) {
      if (!lib.onround.includes(lib.skill.jdfengtu.onRound)) {
        lib.onround.push(lib.skill.jdfengtu.onRound)
      }
      const target = event.targets[0]
      await target.loseMaxHp()
      target.addSkill("jdfengtu_phase")
      target.markAuto("jdfengtu_phase", [trigger.player])
    },
    onRound(event) {
      return (
        event.getParent().skill !== "jdfengtu_phase" &&
        (event.relatedEvent || event.getParent(2)).name !== "jdfengtu_phase"
      )
    },
    check(source, player) {
      const players = game.players
        .slice()
        .concat(game.dead)
        .sort(
          (a, b) =>
            parseInt(a.dataset.position, 10) - parseInt(b.dataset.position, 10),
        )
      const num = players.indexOf(source)
      const num2 = players.indexOf(player)
      return num2 - num === 1 || (num === players.length - 1 && num2 === 0)
    },
    subSkill: {
      phase: {
        charlotte: true,
        trigger: { global: "phaseOver" },
        filter(event, player) {
          return player
            .getStorage("jdfengtu_phase")
            .some(
              (target) =>
                !game.players.includes(target) &&
                lib.skill.jdfengtu.check(event.player, target),
            )
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const next = player.insertPhase()
          delete next.skill
        },
        intro: { content: "获得$的额定回合" },
      },
    },
  },
  // 泰始
  jdtaishi: {
    zhuSkill: true,
    trigger: { global: "phaseBeginStart" },
    filter(event, player) {
      return game.hasPlayer((current) => current.isUnseen(2))
    },
    logTarget() {
      return game.filterPlayer((current) => current.isUnseen(2)).sortBySeat()
    },
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      player.awakenSkill(event.name)
      for (const target of game
        .filterPlayer((current) => current.isUnseen(2))
        .sortBySeat()) {
        await target.showCharacter(2)
      }
    },
  },
  // 青史曹奂
  // 君威
  hsjunwei: {
    enable: "chooseToUse",
    usable: 1,
    filterCard(card) {
      if (!ui.selected.cards.length) {
        return true
      }
      return get.color(card) === get.color(ui.selected.cards[0])
    },
    viewAsFilter(player) {
      return player.countCards("hes") > 1
    },
    viewAs: {
      name: "wuxie",
      storage: {
        hsjunwei: true,
      },
    },
    selectCard: 2,
    position: "hes",
    prompt: "将两张颜色相同的牌当无懈可击使用",
    check(card) {
      return 8 - get.value(card)
    },
    group: ["hsjunwei_effect"],
    subSkill: {
      effect: {
        trigger: { player: "useCardToEnd" },
        filter(event, player) {
          if (
            event.card.name !== "wuxie" ||
            !event.card?.storage?.hsjunwei ||
            event.getParent()._neutralized
          ) {
            return false
          }
          const card = event.getParent().respondTo?.[1]
          const evt = event.getParent(6)
          if (!card) {
            return false
          }
          const info = get.info(card)
          const bool1 =
            evt.targets && info.allowMultiple !== false && !info.multitarget
          const bool2 = game.hasPlayer(
            (target) =>
              !evt.targets?.includes(target) &&
              lib.filter.targetEnabled2(card, evt.player, target),
          )
          event.set("respondToEvent", evt)
          return bool1 && bool2
        },
        async cost(event, trigger, player) {
          const evt = trigger.respondToEvent
          const targets = evt.targets
          const source = evt.player
          const card = evt.card
          event.result = await player
            .chooseTarget({
              prompt: `###${get.prompt("hsjunwei")}###令至多两名角色也成为${get.translation(card)}的目标`,
              selectTarget: [1, 2],
              filterTarget: (card, player, target) =>
                !get.event().targets.includes(target) &&
                lib.filter.targetEnabled2(
                  get.event().card,
                  get.event().sourcex,
                  target,
                ),
              ai: (target) =>
                get.effect(
                  target,
                  get.event().card,
                  get.event().sourcex,
                  get.player(),
                ),
            })
            .set("targets", targets)
            .set("sourcex", source)
            .set("card", card)
            .forResult()
        },
        async content(event, trigger, player) {
          const evt = trigger.respondToEvent
          const targets = event.targets.sortBySeat(evt.player)
          evt.targets.addArray(targets)
          game.log(targets, "也成为", evt.card, "的目标")
        },
      },
    },
  },
  // 默然
  hsmoran: {
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event, player) {
      return event.num > 0
    },
    async content(event, trigger, player) {
      const list = [1, 2, 3]
      const result = await player
        .chooseControl({
          controls: list,
          prompt:
            "默然：你选择于一至三个回合结束后（包含此回合）摸两倍所选回合数量的牌，在此期间中你的所有技能失效。",
          ai: () => get.rand(0, 2),
        })
        .forResult()
      if (result?.control) {
        const skill = `${event.name}_draw`
        const num = result.control
        player.addMark(skill, num, false)
        player.storage[`${skill}_num`] = num * 2
        player.addSkill(skill)
        player.addTempSkill("baiban", { player: "dieAfter" })
      }
    },
    subSkill: {
      draw: {
        onremove(player, skill) {
          delete player.storage[skill]
          delete player.storage[`${skill}_num`]
          player.removeSkill("baiban")
        },
        trigger: { global: "phaseEnd" },
        charlotte: true,
        direct: true,
        filter(event, player) {
          return player.hasMark("hsmoran_draw")
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false)
          if (!player.hasMark(event.name)) {
            const num = player.storage[`${event.name}_num`]
            player.logSkill("hsmoran")
            player.removeSkill(event.name)
            player.draw(num)
          }
        },
        mark: true,
        intro: {
          content(storage, player, skill) {
            return `${storage}个回合结束后你摸${player.storage[`${skill}_num`]}张牌`
          },
        },
      },
    },
  },
  // 青史刘璿
  // 俟奋
  hssifen: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return (
        target.hasCard(
          (cardx) =>
            target.hasUseTarget(
              get.autoViewAs({ name: "juedou" }, [cardx]),
              false,
              false,
            ),
          "hs",
        ) && target !== player
      )
    },
    async content(event, trigger, player) {
      const { target } = event
      if (
        !target.hasCard(
          (cardx) =>
            target.hasUseTarget(
              get.autoViewAs({ name: "juedou" }, [cardx]),
              false,
              false,
            ),
          "hs",
        )
      ) {
        return
      }
      const next = target.chooseToUse({ forced: true })
      next.set("openskilldialog", `俟奋：将任意张手牌当作【决斗】使用`)
      next.set("norestore", true)
      next.set("_backupevent", "hssifen_backup")
      next.set("custom", {
        add: {},
        replace: { window() {} },
      })
      next.backup("hssifen_backup")
      next.set("targetRequired", true)
      next.set("complexSelect", true)
      next.set("addCount", false)
      const result = await next.forResult()
      await player.draw(2)
      player.addTempSkill("hssifen_viewAs", [
        "phaseChange",
        "phaseAfter",
        "phaseBeforeStart",
      ])
      player.storage.hssifen_viewAs[target.playerid] = result.cards.length
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          const juedou = new lib.element.VCard({ name: "juedou", isCard: true })
          return target.getUseValue(juedou) * Math.sqrt(target.countCards("h"))
        },
      },
    },
    subSkill: {
      backup: {
        filterCard(card, player) {
          return get.itemtype(card) === "card"
        },
        position: "hs",
        viewAs: {
          name: "juedou",
        },
        selectCard: [1, Infinity],
        ai1(card) {
          if (ui.selected.cards.length) {
            return 0
          }
          return 5 - get.value(card)
        },
        log: false,
      },
      viewAs: {
        init(player, skill) {
          player.storage[skill] = {}
        },
        onremove: true,
        charlotte: true,
        enable: "phaseUse",
        viewAsFilter(player) {
          return (
            player.countCards("hes", lib.skill.hssifen_viewAs.filterCard) > 0
          )
        },
        filterCard: {
          color: "red",
        },
        complexCard: true,
        selectCard() {
          const map = get.player()?.storage.hssifen_viewAs
          if (map && Object.keys(map)?.length) {
            const maxCard = Object.keys(map).maxBy((i) => map[i])
            const minCard = Object.keys(map).minBy((i) => map[i])
            if (maxCard && minCard) {
              return [map[minCard], map[maxCard]]
            }
          }
          return [1, Infinity]
        },
        prompt() {
          let str = "将指定张红色牌当决斗对【俟奋】目标使用"
          const map = get.player()?.storage.hssifen_viewAs
          if (map) {
            const list = []
            for (const id in map) {
              const target = game.findPlayer(
                (current) => current.playerid === id,
              )
              if (target) {
                list.push(`${get.translation(target)}：${map[id]}`)
              }
            }
            if (list.length) {
              str += `<br><span class="text" style="font-family: yuanli">${list.join(" ")}</span>`
            }
          }
          return str
        },
        filterTarget(card, player, target) {
          const ids = Object.keys(player.storage.hssifen_viewAs)
          if (!ids.includes(target.playerid)) {
            return false
          }
          if (
            ui.selected.cards.length !==
            player.storage.hssifen_viewAs[target.playerid]
          ) {
            return false
          }
          return lib.filter.targetEnabled.apply(this, arguments)
        },
        viewAs: {
          name: "juedou",
        },
        position: "hes",
        check(card) {
          return 6 - get.value(card)
        },
      },
    },
  },
  // 赴难
  hsfunan: {
    zhuSkill: true,
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (
        player.hasSkill("hsfunan_used") ||
        !player.hasZhuSkill("hsfunan") ||
        !game.hasPlayer(
          (current) => current !== player && current.group === "shu",
        )
      ) {
        return false
      }
      return !event.hsfunan
    },
    viewAs: { name: "sha" },
    filterCard: () => false,
    selectCard: -1,
    group: ["hsfunan_2"],
    derivation: "rejijiang",
    ai: {
      order(item, player) {
        const order = get.order({ name: "sha" })
        _status.debugger = _status.event
        if (order <= 0) {
          return order
        }
        const losehp = get.effect(player, { name: "losehp" }, player, player)
        if (losehp > 0) {
          return order + 0.3
        }
        if (player.hp <= 1) {
          // 避免苦肉死
          return 0
        }
        const draw = 2 * get.effect(player, { name: "draw" }, player, player)
        if (losehp + draw > 0) {
          // 即使不出杀收益也够了
          return order + 0.1
        }
        const eff = player.getUseValue({ name: "sha" }, null, true)
        if (eff <= 0) {
          return 0
        }
        const maySha = Math.max(
          ...game
            .filterPlayer((current) => {
              return (
                player !== current &&
                current.group === "shu" &&
                get.attitude(player, current) > 0
              )
            })
            .map((current) => {
              return current.mayHaveSha(
                player,
                _status.event?.name === "chooseToUse" ? "use" : "respond",
                null,
                "count",
              )
            }),
        )
        if (maySha < 1 && (1 - maySha) * losehp + draw < 0) {
          // 有概率出杀但不值得崩血
          return 0
        }
        return order + 0.3
      },
      respondSha: true,
      skillTagFilter(player) {
        if (
          !player.hasZhuSkill("hsfunan") ||
          !game.hasPlayer(
            (current) => current !== player && current.group === "shu",
          )
        ) {
          return false
        }
      },
    },
    subSkill: {
      2: {
        trigger: { player: ["useCardBegin", "respondBegin"] },
        filter(event, player) {
          return event.skill === "hsfunan"
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addTempSkill("hsfunan_used")
          const targets = game.filterPlayer(
            (target) => target !== player && target.group === "shu",
          )
          if (!targets.length) {
            return
          }
          player.logSkill("rejijiang", targets)
          trigger.getParent().set("hsfunan", true)
          let responded = false
          for (const target of targets.sortBySeat()) {
            const next = target.chooseToRespond({
              prompt: `是否替${get.translation(player)}打出一张杀？`,
              card: { name: "sha" },
              ai: () => {
                const event = _status.event
                return get.attitude(event.player, event.source) - 2
              },
            })
            next.set("source", player)
            next.set("hsfunan", true)
            next.set("skillwarn", `替${get.translation(player)}打出一张杀`)
            next.noOrdering = true
            next.autochoose = lib.filter.autoRespondSha
            const result = await next.forResult()
            if (result.bool) {
              trigger.card = result.card
              trigger.cards = result.cards
              trigger.throw = false
              if (
                typeof target.ai.shown === "number" &&
                target.ai.shown < 0.95
              ) {
                target.ai.shown += 0.3
                if (target.ai.shown > 0.95) {
                  target.ai.shown = 0.95
                }
              }
              responded = true
              break
            }
          }
          if (!responded) {
            await player.loseHp()
            await player.draw(2)
            trigger.cancel()
            trigger.getParent().goto(0)
          }
        },
      },
      used: {
        charlotte: true,
      },
    },
  },
  // 青史孙皓
  // 设座
  hsshezuo: {
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const list = lib.skill[event.skill].effectList.slice()
      const controls = [1, 2, 3].map((num) => `选项${get.cnNumber(num, true)}`)
      const result = await player
        .chooseControl({
          controls: [...controls, "cancel2"],
          choiceList: list,
          prompt: `###${get.prompt(event.skill)}###选择一项令本回合下次拼点结束后没赢的角色执行`,
          ai: () => get.rand(2),
        })
        .forResult()
      if (result?.control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.index,
        }
      }
    },
    async content(event, trigger, player) {
      const index = event.cost_data
      player.addTempSkill(`${event.name}_effect`)
      player.markAuto(`${event.name}_effect`, index)
    },
    effectList: [
      `依次弃置两张牌，不足则失去等量体力；`,
      `横置并受到1点火焰伤害`,
      `将所有手牌当一张普通锦囊牌使用`,
    ],
    group: ["hsshezuo_compare"],
    subSkill: {
      compare: {
        prompt: "摸一张牌与一名其他角色进行拼点",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          return game.hasPlayer((target) => player.canCompare(target, true))
        },
        filterTarget(card, player, target) {
          return player.canCompare(target, true)
        },
        async content(event, trigger, player) {
          const target = event.target
          await player.draw()
          if (player.canCompare(target)) {
            await player.chooseToCompare(target)
          }
        },
        ai: {
          order: 9,
          result: {
            target(player, target) {
              return -1
            },
          },
        },
      },
      effect: {
        onremove: true,
        charlotte: true,
        forced: true,
        intro: {
          content(storage, player) {
            const list = lib.skill.hsshezuo.effectList.slice()
            let str = "下次拼点结束后没赢的角色须执行："
            if (!storage.length) {
              str += "无"
            } else {
              storage.forEach((index) => (str += `<br><li>${list[index]}`))
            }
            return str
          },
        },
        trigger: {
          global: ["chooseToCompareAfter", "compareMultipleAfter"],
        },
        filter(event, player, name, target) {
          if (event.preserve || event.result?.cancelled) {
            return false
          }
          if (!lib.skill.hsshezuo_effect.logTarget(event, player).length) {
            return false
          }
          if (event.name === "compareMultiple") {
            return true
          }
          return !event.compareMultiple
        },
        logTarget(event, player) {
          const list = []
          if (event.targets?.length) {
            list.addArray(
              [event.player]
                .concat(event.targets)
                .filter((target) => target !== event.result?.winner),
            )
          } else {
            list.addArray(
              [event.player, event.target].filter(
                (target) => target !== event.result?.winner,
              ),
            )
          }
          return list.sortBySeat()
        },
        async content(event, trigger, player) {
          const { targets } = event
          const storage = player.getStorage(event.name)
          player.removeSkill(event.name)
          for (const target of targets) {
            if (storage.includes(0)) {
              let count = 2
              while (target.countDiscardableCards(target, "he") && count > 0) {
                await target.chooseToDiscard({ position: "he", forced: true })
                count--
              }
              if (count > 0) {
                await target.loseHp(count)
              }
            }
            if (storage.includes(1)) {
              await target.link(true)
              await target.damage({ nature: "fire" })
            }
            if (storage.includes(2)) {
              if (!target.countCards("h")) {
                continue
              }
              const list = get.inpileVCardList((info) => info[0] === "trick")
              const hs = target.getCards("h")
              if (
                !list.some((info) =>
                  target.hasUseTarget(
                    get.autoViewAs({ name: info[2] }, hs),
                    true,
                    false,
                  ),
                )
              ) {
                continue
              }
              const result = await target
                .chooseButton({
                  createDialog: [
                    "设座：将所有手牌当作一张普通锦囊牌使用",
                    [list, "vcard"],
                  ],
                  forced: true,
                  filterButton: (button) =>
                    get
                      .player()
                      .hasUseTarget(get.event().viewAs(button), true, false),
                  ai: (button) =>
                    get.player().getUseValue(get.event().viewAs(button)),
                })
                .set("viewAs", (button) =>
                  get.autoViewAs(
                    { name: button.link[2] },
                    get.player().getCards("h"),
                  ),
                )
                .forResult()
              if (result?.links?.length) {
                const name = result.links[0][2]
                const card = get.autoViewAs({ name: name }, hs)
                await target.chooseUseTarget({
                  card,
                  cards: hs,
                  forced: true,
                  addCount: false,
                })
              }
            }
          }
        },
      },
    },
  },
  // 青史刘协
  // 济恤
  hsjixu: {
    enable: "phaseUse",
    filterTarget(card, player, target) {
      const storage = player.getStorage("hsjixu_used")
      const selected = ui.selected.targets
      if (!selected.length) {
        return true
      }
      const targets = selected.concat([target]).sortBySeat()
      return !storage.some((targetsx) =>
        targetsx
          .sortBySeat()
          .every((targetx, index) => targetx === targets[index]),
      )
    },
    selectTarget: 2,
    multiline: true,
    multitarget: true,
    complexTarget: true,
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat()
      const num1 = targets.reduce(
        (sum, target) => (sum += target.countCards("h")),
        0,
      )
      const others = game.filterPlayer().removeArray(targets)
      let goon = true
      player.addTempSkill(`${event.name}_used`, [
        "phaseChange",
        "phaseAfter",
        "phaseBeforeStart",
      ])
      player.markAuto(`${event.name}_used`, [[...targets]])
      if (!others.length) {
        goon = true
      }
      if (others.length === 1 && others[0].countCards("h") <= num1) {
        goon = false
      }
      if (others.length > 1) {
        for (let i = 0; i < others.length; i++) {
          for (let j = i + 1; j < others.length; j++) {
            if (others[i].countCards("h") + others[j].countCards("h") <= num1) {
              goon = false
            }
          }
        }
      }
      if (!goon) {
        player.popup("杯具")
        return
      }
      player.popup("洗具")
      if (_status.connectMode) {
        game.broadcastAll(() => (_status.noclearcountdown = true))
      }
      const cards = get.cards(3, true)
      const map = {}
      while (cards.length) {
        const result = await player
          .chooseButtonTarget({
            createDialog: [`济恤：请选择要分配的牌和目标`, cards],
            forced: true,
            selectButton: [1, 2],
            cardsx: cards,
            targets: targets,
            map: map,
            filterTarget(card, player, target) {
              return get.event().targets.includes(target)
            },
            ai1(button) {
              const { player, map } = get.event()
              return Math.max(
                ...game.filterPlayer().map((target) => {
                  return [
                    ...ui.selected.cards,
                    button.link,
                    ...(map[target.playerid] || []),
                  ].reduce((sum, card) => {
                    return (
                      get.value(card, target) * get.attitude(player, target)
                    )
                  }, 0)
                }),
              )
            },
            ai2(target) {
              const player = get.player()
              const card = ui.selected.buttons[0].link
              if (card) {
                return get.value(card, target) * get.attitude(player, target)
              }
              return 0
            },
          })
          .forResult()
        if (result?.bool && result.targets?.length && result.links?.length) {
          cards.removeArray(result.links)
          const id = result.targets[0].playerid
          if (!map[id]) {
            map[id] = []
          }
          map[id].addArray(result.links)
        } else {
          break
        }
        const nogain = targets.filter((target) => !map[target.playerid]?.length)
        if (cards.length === 1 && nogain.length > 0) {
          map[nogain[0].playerid] = [cards.pop()]
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown
          game.stopCountChoose()
        })
      }
      if (Object.keys(map).length) {
        const gain_list = []
        for (const i in map) {
          const source = (_status.connectMode ? lib.playerOL : game.playerMap)[
            i
          ]
          player.line(source, "green")
          gain_list.push([source, map[i]])
          game.log(source, "获得了", map[i])
        }
        await game
          .loseAsync({
            gain_list: gain_list,
            giver: player,
            animate: "gain2",
          })
          .setContent("gaincardMultiple")
      }
    },
    ai: {
      order: 7,
      result: {
        target: 1,
      },
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage, player, skill) {
            let str = "已触发过的组合："
            if (!storage.length) {
              str += "无"
            } else {
              for (const targets of storage) {
                str += `<br><li>${get.translation(targets)}`
              }
            }
            return str
          },
        },
      },
    },
  },
  // 优崇
  hsyouchong: {
    enable: "chooseToUse",
    usable: 1,
    filter(event, player) {
      if (
        event.responded ||
        event.hsyouchong ||
        !game.hasPlayer(
          (target) => target.countCards("h") > player.countCards("h"),
        )
      ) {
        return false
      }
      const list = get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false
        }
        return event.filterCard(
          get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"),
          player,
          event,
        )
      })
      return list.length > 0
    },
    hiddenCard(player, name) {
      if (
        get.type(name) === "basic" &&
        lib.inpile.includes(name) &&
        game.hasPlayer(
          (target) => target.countCards("h") > player.countCards("h"),
        )
      ) {
        return true
      }
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false
          }
          return event.filterCard(
            get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"),
            player,
            event,
          )
        })
        return ui.create.dialog("优崇", [list, "vcard"], "hidden")
      },
      filter(button, player) {
        return get
          .event()
          .getParent()
          .filterCard(
            { name: button.link[2], nature: button.link[3] },
            player,
            get.event().getParent(),
          )
      },
      backup(links, player) {
        return {
          selectCard: -1,
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
          },
          log: false,
          async precontent(event, trigger, player) {
            if (
              !game.hasPlayer(
                (target) => target.countCards("h") > player.countCards("h"),
              )
            ) {
              return
            }
            const skill = "hsyouchong"
            const cards = event.result.cards
            const card = get.autoViewAs(event.result.card, "unsure")
            const result = await player
              .chooseTarget({
                prompt: `优崇：令任意名手牌数多于你的角色选择是否将三张牌当作${get.translation(card)}替你使用`,
                selectTarget: [1, Infinity],
                forced: true,
                filterTarget: (card, player, target) =>
                  target.countCards("h") > player.countCards("h"),
                ai: () => true,
              })
              .forResult()
            if (!result?.targets) {
              return
            }
            const targets = result.targets.sortBySeat()
            player.logSkill(skill, targets)
            let goon = false
            for (const target of targets) {
              const resultx = await target
                .chooseCard({
                  prompt: `优崇：是否将三张牌当作${get.translation(card)}替${get.translation(player)}使用`,
                  selectCard: 3,
                  ai: (card) => (get.event().att ? 7 - get.value(card) : 0),
                })
                .set("att", get.attitude(target, player) > 0)
                .forResult()
              if (resultx?.cards?.length) {
                target.popup("响应")
                goon = true
                if (
                  typeof target.ai.shown === "number" &&
                  target.ai.shown < 0.95
                ) {
                  target.ai.shown += 0.3
                  if (target.ai.shown > 0.95) {
                    target.ai.shown = 0.95
                  }
                }
                event.result.cards = resultx.cards
              }
            }
            if (!goon) {
              const evt = event.getParent()
              evt.set(skill, true)
              evt.goto(0)
              return
            }
          },
        }
      },
      prompt(links, player) {
        const name = links[0][2]
        const nature = links[0][3]
        return `选择${get.translation(nature) || ""}${get.translation(name)}的目标`
      },
    },
  },
  //陈寿
  //用扑克牌打牌神将
  poker_record: {
    mark: true,
    marktext: "🃏",
    intro: {
      name: "扑克牌堆",
      markcount(storage, player) {
        const pile = _status.pokerPile
        const discarded = _status.pokerDiscarded
        if (!pile || !discarded) {
          return 0
        }
        return `${discarded.length || 0}/${pile.length || 0}`
      },
      mark(dialog, storage, player) {
        const pile = _status.pokerPile
        const discarded = _status.pokerDiscarded
        if (pile.length) {
          dialog.addText("牌堆")
          dialog.addText(`共${pile.length}张牌`)
        }
        if (discarded.length) {
          dialog.addText("弃牌堆")
          dialog.addSmall(discarded)
        }
        if (!pile.length && !discarded.length) {
          dialog.addText("空空如也")
        }
      },
    },
    charlotte: true,
  },
  hschenzhi: {
    //初始化扑克牌堆
    init(player, skill) {
      if (!lib.commonArea.has("pokerPile")) {
        lib.commonArea.set("pokerPile", {
          translate: "扑克牌堆",
          areaStatusName: "pokerPile",
          isUnseen: true,
          toName: "toPokerPile",
          fromName: "fromPokerPile",
          async addHandeler(event, trigger, player) {
            const { cards } = event
            _status.pokerPile.addArray(
              cards.filter(
                (card) =>
                  !card.willBeDestroyed("pokerPile", null, event.relatedEvent),
              ),
            )
            lib.skill.hschenzhi.update()
          },
          /** 处理从相应区域中移出的卡牌*/
          async removeHandeler(event, trigger, player) {
            _status.pokerPile.removeArray(event.cards)
            lib.skill.hschenzhi.update()
          },
        })
      }
      if (!lib.commonArea.has("pokerDiscarded")) {
        lib.commonArea.set("pokerDiscarded", {
          translate: "扑克弃牌堆",
          areaStatusName: "pokerDiscarded",
          toName: "toPokerDiscarded",
          fromName: "fromPokerDiscarded",
          async addHandeler(event, trigger, player) {
            const { cards } = event
            _status.pokerDiscarded.addArray(
              cards.filter(
                (card) =>
                  !card.willBeDestroyed(
                    "pokerDiscarded",
                    null,
                    event.relatedEvent,
                  ),
              ),
            )
            game.log(cards, "被移入扑克弃牌堆")
            lib.skill.hschenzhi.update()
          },
          /** 处理从相应区域中移出的卡牌*/
          async removeHandeler(event, trigger, player) {
            _status.pokerDiscarded.removeArray(event.cards)
            lib.skill.hschenzhi.update()
          },
        })
      }
      player.addSkill("poker_record")
      if (!_status.pokerPile) {
        lib.skill[skill].initPile()
      }
    },
    //初始化单张扑克
    initPoker(suit = "none", number = "none") {
      const card = game.createCard2("hschenzhi_poker", suit, number)
      game.broadcastAll(
        (card, suit) => {
          //card.node.image.setBackgroundImage(`image/card/lukai_${suit}.png`);
          //处理移出游戏的部分
          card.destroyed = (card, position, player, event) => {
            //如果要移入的位置是弃牌堆，直接转移到special
            if (position === "discardPile") {
              lib.skill.hschenzhi.discard(card, true)
            }
            return false
          }
        },
        card,
        suit,
      )
      return card
    },
    //初始化牌堆
    initPile(nocardpile) {
      const suits = lib.suit.slice()
      const cards = []
      if (nocardpile) {
        game.broadcastAll(() => {
          _status.pokerPile ??= []
          _status.pokerDiscarded ??= []
        })
      } else {
        for (const suit of suits) {
          for (let i = 1; i < 14; i++) {
            const card = lib.skill.hschenzhi.initPoker(suit, i)
            cards.add(card)
          }
        }
        cards.randomSort()
        _status.pokerPile ??= cards
        _status.pokerDiscarded ??= []
        game.cardsGotoSpecial(cards)
      }
      lib.skill.hschenzhi.update()
    },
    //扑克牌堆洗牌
    washCard() {
      if (!_status.pokerPile || !_status.pokerDiscarded) {
        lib.skill.hschenzhi.initPile(true)
      }
      if (!_status.pokerPile.length && !_status.pokerDiscarded.length) {
        return
      }
      const cards = _status.pokerPile.concat(_status.pokerDiscarded)
      _status.pokerDiscarded = []
      cards.randomSort()
      _status.pokerPile = cards
      lib.skill.hschenzhi.update()
    },
    //更新扑克牌堆
    update() {
      game.broadcast(
        (pile, discard) => {
          _status.pokerPile = pile
          _status.pokerDiscarded = discard
        },
        _status.pokerPile,
        _status.pokerDiscarded,
      )
      game
        .filterPlayer((target) => target.hasSkill("poker_record"))
        .forEach((target) => target.markSkill("poker_record"))
    },
    //从扑克牌堆获得牌
    getCards(num) {
      if (typeof num !== "number") {
        num = 1
      }
      if (num <= 0) {
        return []
      }
      const list = []
      while (num > 0) {
        if (!_status.pokerPile.length) {
          lib.skill.hschenzhi.washCard()
        }
        if (!_status.pokerPile.length) {
          break
        }
        const cardx = _status.pokerPile.shift()
        if (!cardx) {
          break
        }
        cardx.original = "s"
        list.push(cardx)
        num--
      }
      list
        .slice()
        .reverse()
        .forEach((card) => _status.pokerPile.unshift())
      //数量不够，用牌堆补一下
      if (num > 0) {
        list.addArray(get.cards(num, true))
      }
      lib.skill.hschenzhi.update()
      return list
    },
    //将扑克牌放回牌堆或弃置
    discard(card, noinsert) {
      if (card.name !== "hschenzhi_poker") {
        card.discard(false)
        return
      }
      if (noinsert) {
        game.cardsGotoSpecial(card, "toPokerDiscarded")
      } else {
        ui.special.appendChild(card)
        _status.pokerPile.splice(
          get.rand(0, _status.pokerPile.length - 1),
          0,
          card,
        )
        lib.skill.hschenzhi.update()
      }
    },
    trigger: {
      player: "drawBegin",
      global: ["gameDrawBegin", "replaceHandcardsBegin"],
    },
    forced: true,
    lastDo: true,
    filter(event, player) {
      if (event.name === "draw") {
        return event.num > 0
      }
      return true
    },
    async content(event, trigger, player) {
      if (trigger.name === "draw") {
        trigger.set("otherGetCards", lib.skill.hschenzhi.getCards)
      } else {
        if (!trigger.otherPile) {
          trigger.set("otherPile", {})
        }
        //第一个元素放获得牌相关的，第二个放弃置牌相关的
        trigger.otherPile[player.playerid] = {
          getCards: lib.skill.hschenzhi.getCards,
          discard: lib.skill.hschenzhi.discard,
        }
      }
    },
    ai: {
      sortCardByNum: true,
      combo: "hsdianmo",
    },
  },
  hsdianmo: {
    init(player, skill) {
      lib.skill[skill].initList()
    },
    initList() {
      //先用许劭评鉴那个函数初始化一下角色列表
      if (!_status.characterlist) {
        game.initCharacterList()
      }
      const characters = _status.characterlist.slice()
      //获取各个角色的技能并去重
      const skills = characters.flatMap((i) => get.character(i, 3)).unique()
      const list = []
      /*for(let skill of skills){
				const info = get.info(skill);
				//去除觉醒技、隐匿技、势力技、主公技
				if (!info || info.silent || info.juexingji || info.hiddenSkill || info.groupSkill || info.zhuSkill) continue;
				//去除有联动的技能和负面技能
				if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) continue;
				//筛选跟转化相关的
				const str = get.plainText(get.skillInfoTranslation(skill));
				if (!["当","当做","当作"].some(s=>str.includes(s))) continue;
				list.add(skill);
			}*/

      //展开技能
      game.expandSkills(skills, true)
      //筛选技能
      for (let skill of skills) {
        let info = get.info(skill)
        //判断是否有印牌效果
        if (info.viewAs) {
          info = info.viewAs
          //有些viewAs是函数形式，就转成字符串了，其他的按键值对处理即可
          if (typeof info === "function") {
            const str = info?.toString()
            if (!str || str.includes("isCard: true")) {
              continue
            }
          } else if (info.isCard === true) {
            continue
          }
        } else if (info.chooseButton?.backup) {
          //backup基本都是函数，也要转字符串
          info = info.chooseButton?.backup
          const str = info?.toString()
          if (!str?.includes("viewAs: ") || str.includes("isCard: true")) {
            continue
          }
        } else {
          continue
        }
        skill = get.sourceSkillFor(skill)
        info = get.info(skill)
        //去除觉醒技、隐匿技、势力技、主公技
        if (
          !info ||
          info.silent ||
          info.juexingji ||
          info.hiddenSkill ||
          info.groupSkill ||
          info.zhuSkill
        ) {
          continue
        }
        //去除有联动的技能和负面技能
        if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
          continue
        }
        const str = get.skillInfoTranslation(skill)
        if (!["当", "当做", "当作"].some((s) => str.includes(s))) {
          continue
        }
        list.add(skill)
      }

      //最后用全局变量存储，就不需要反复执行这个函数了
      _status.viewAsSkills = list
    },
    keepSkill: true,
    trigger: { player: ["phaseZhunbeiBegin", "damageEnd"] },
    filter(event, player) {
      if (event.name === "damage") {
        return (
          player.getHistory("damage", (evt) => evt.num > 0).indexOf(event) === 0
        )
      }
      return true
    },
    async cost(event, trigger, player) {
      if (!_status.viewAsSkills) {
        lib.skill[event.skill].initList()
      }
      const list = _status.viewAsSkills.filter(
        (skill) => !player.hasSkill(skill, null, null, false),
      )
      if (!list.length) {
        return
      }
      const skills = list.randomGets(2)
      const result = await player
        .chooseButton({
          createDialog: [
            `${get.prompt2(event.skill)}<span class=thundertext style="font-weight:bold;">当前拥有技能：${get.translation(player.additionalSkills.hsdianmo)}</span>`,
            [
              [
                ["gain", "获得技能"],
                ["replace", "替换技能"],
                ["draw", "直接摸牌"],
              ],
              "tdnodes",
            ],
            [skills, "skill"],
          ],
          selectButton: () => {
            if (
              ui.selected.buttons.length &&
              ui.selected.buttons[0].link === "draw"
            ) {
              return 1
            }
            return 2
          },
          filterButton: (button) => {
            const actions = ["gain", "replace", "draw"]
            const len = get.player().additionalSkills.hsdianmo?.length || 0
            if (!ui.selected.buttons.length) {
              if (button.link === "gain") {
                return len < 4
              }
              if (button.link === "replace") {
                return len > 0
              }
              if (button.link === "draw") {
                return len < 4
              }
              return false
            }
            return ui.selected.buttons[0].link === "draw"
              ? false
              : !actions.includes(button.link)
          },
          complexSelect: true,
          ai: () => Math.random(),
        })
        .forResult()
      if (result?.links?.length) {
        event.result = {
          bool: true,
          cost_data: result.links,
        }
      }
    },
    async content(event, trigger, player) {
      const skill = event.cost_data[1]
      const action = event.cost_data[0]
      const skills = player.additionalSkills[event.name]?.slice() || []
      if (action === "replace") {
        if (!skills.length) {
          return
        }
        const result = await player
          .chooseButton({
            createDialog: [
              `###点墨：请选择一个要替换的技能###${get.translation(skill)}：${get.translation(`${skill}_info`)}`,
              [skills, "skill"],
            ],
            forced: true,
            ai: () => Math.random(),
          })
          .forResult()
        if (!result?.links?.length) {
          return
        }
        const replaced = result.links[0]
        skills.remove(replaced)
      }
      if (action !== "draw") {
        skills.add(skill)
        await player.addAdditionalSkills(event.name, skills)
      }
      await player.draw(4 - (player.additionalSkills[event.name]?.length || 0))
    },
  },
  hszaibi: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he", (card) => player.canRecast(card)) > 1
    },
    filterCard(card, player) {
      const selected = ui.selected.cards.slice()
      if (!selected.length) {
        return player.canRecast(card)
      }
      selected.add(card)
      const nums = selected
        .map((card) => get.number(card, get.player()))
        .unique()
        .sort((a, b) => a - b)
      if (nums.length === selected.length && nums.length > 1) {
        if (nums[nums.length - 1] - nums[0] === nums.length - 1) {
          return player.canRecast(card)
        }
      }
      return false
    },
    position: "he",
    selectCard: [2, Infinity],
    complexCard: true,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const cards = event.cards
      await player.recast(cards)
      const card = game.createCard2("chunqiubi", "heart", 5)
      if (player.canEquip(card, true)) {
        await player.equip(card)
      }
    },
    ai: {
      order: 7,
      result: {
        player: 1,
      },
    },
  },
  chunqiubi_skill: {
    enable: "phaseUse",
    usable: 1,
    prompts: [
      "起：失去1点体力",
      "承：摸已损失体力值张牌",
      "转：回复1点体力",
      "合：弃置已损失体力值张手牌",
    ],
    async content(event, trigger, player) {
      let funcs = [
        async (target) => {
          await target.loseHp()
        },
        async (target) => {
          if (!target.getDamagedHp()) {
            return
          }
          await target.draw(target.getDamagedHp())
        },
        async (target) => {
          if (!target.isDamaged()) {
            return
          }
          await target.recover()
        },
        async (target) => {
          if (
            !target.countDiscardableCards(target, "he") ||
            !target.isDamaged()
          ) {
            return
          }
          await target.chooseToDiscard({
            position: "he",
            selectCard: target.getDamagedHp(),
            forced: true,
          })
        },
      ]
      let prompts = lib.skill.chunqiubi_skill.prompts.slice()
      const selected = prompts.randomGet()
      const char = selected.slice(0, 1)
      const index = prompts.indexOf(selected)
      prompts = prompts.slice(index, 4).concat(prompts.slice(0, index))
      funcs = funcs.slice(index, 4).concat(funcs.slice(0, index))
      game.log(player, "抽中了", `#y${char}`)
      const result = await player
        .chooseButtonTarget({
          createDialog: [
            `###春秋笔：令一名角色正序或逆序执行以下项（上面为正序。下面为逆序）###${prompts.join("<br>")}<br><br>${[prompts[0]].concat(prompts.slice(1, 4).reverse()).join("<br>")}`,
            [
              [
                ["forward", "正序"],
                ["reverse", "逆序"],
              ],
              "tdnodes",
            ],
          ],
          forced: true,
          filterButton: true,
          filterTarget: true,
          ai1(button) {},
          ai2(target) {},
        })
        .forResult()
      if (result?.bool) {
        const target = result.targets[0]
        const link = result.links[0]
        player.line(target)
        if (link === "reverse") {
          funcs = [funcs[0]].concat(funcs.slice(1, 4).reverse())
        }
        for (const func of funcs) {
          if (!target.isIn()) {
            break
          }
          await func(target)
        }
      }
    },
    ai: {
      order: 5,
      ai: {
        player: 1,
      },
    },
  },
  // 梦貂蝉
  ymdiyu: {
    audio: 2,
    trigger: { global: "roundStart" },
    derivation: ["benghuai", "tongji", "olbihun", "dcyiju"],
    async cost(event, trigger, player) {
      event.result = await player
        .chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: "令一名角色本轮伤害+1",
          ai(target) {
            const player = get.player()
            if (player.getStorage("ymdiyu_gived").length > 3) {
              return (
                get.attitude(player, target) *
                Math.max(1, target.countCards("h"))
              )
            }
            if (player.hasCards("hs", (card) => get.name(card) === "shan")) {
              return -get.attitude(player, target)
            }
            return 0
          },
        })
        .forResult()
    },
    async content(event, trigger, player) {
      const target = event.targets[0]
      target.addTempSkill(`${event.name}_dam`, "roundStart")
      target.addMark(`${event.name}_dam`, 1, false)
      const skills = get
        .info(event.name)
        .derivation.slice()
        .removeArray(player.getStorage(`${event.name}_gived`))
        .removeArray(target.getSkills(null, false, false))
      if (skills.length) {
        const list = []
        for (const skill of skills) {
          list.push([
            skill,
            `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">【${get.translation(skill)}】</div><div>${lib.translate[`${skill}_info`]}</div></div>`,
          ])
        }
        const result =
          skills.length > 1
            ? await player
                .chooseButton({
                  createDialog: [
                    `令${get.translation(target)}获得一个技能`,
                    [list, "textbutton"],
                  ],
                  forced: true,
                  ai(button) {
                    const { player, skills, target } = get.event()
                    if (
                      get.attitude(player, target) > 0 &&
                      skills.containsSome("benghuai", "tongji")
                    ) {
                      return (
                        button.link ===
                        ["benghuai", "tongji"].removeArray(skills).randomGet()
                      )
                    }
                    return button.link === skills.randomGet()
                  },
                })
                .set("skills", skills)
                .set("target", target)
                .forResult()
            : { bool: true, links: skills }
        if (result?.bool && result.links?.length) {
          const skill = result.links[0]
          await target.addSkills(skill)
          player.addSkill(`${event.name}_gived`)
          player.markAuto(`${event.name}_gived`, [skill])
        }
      }
    },
    subSkill: {
      gived: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage, player) {
            return `已选择过：${storage.map((skill) => get.poptip(skill)).join("、")}`
          },
        },
      },
      dam: {
        charlotte: true,
        forced: true,
        mark: true,
        onremove: true,
        intro: { content: "本轮造成伤害+#" },
        trigger: { source: "damageBegin2" },
        filter(event, player) {
          return player.hasMark("ymdiyu_dam")
        },
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name)
        },
      },
    },
  },
  ymfuyi: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      return (
        event.card.name === "sha" &&
        game.hasPlayer(
          (current) =>
            lib.filter.targetEnabled2(event.card, event.player, current) &&
            !event.targets.includes(current),
        )
      )
    },
    async cost(event, trigger, player) {
      event.result = await player
        .chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: `选择一名角色也成为${get.translation(trigger.card)}的目标`,
          filterTarget(crd, player, target) {
            return (
              lib.filter.targetEnabled2(
                get.event().card,
                get.event().targetx,
                target,
              ) && !get.event().targets.includes(target)
            )
          },
          ai(target) {
            const { player, targetx, card } = get.event()
            return get.effect(target, card, targetx, player)
          },
        })
        .set("card", trigger.card)
        .set("targetx", trigger.player)
        .set("targets", trigger.targets)
        .forResult()
    },
    async content(event, trigger, player) {
      const target = event.targets[0]
      trigger.targets.add(target)
      await game.asyncDraw(trigger.targets)
      player
        .when({ global: "shaMiss" })
        .filter(
          (evt) => evt.player === trigger.player && evt.card === trigger.card,
        )
        .step(async (event, trigger2, player) => {
          const targets = trigger.targets
          const index = targets.indexOf(trigger2.target)
          if (index !== -1) {
            const targetx = targets.slice(index + 1, targets.length)
            trigger.getParent().excluded.addArray(targetx)
            game.log(trigger.card, "对", targetx, "无效")
          }
        })
    },
  },
  ymjiuji: {
    audio: 2,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      return game.players.length > 1
    },
    async cost(event, trigger, player) {
      event.result = await player
        .chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2:
            "选择两名角色依次执行一个仅能对对方使用牌且双方技能互换的额外回合",
          selectTarget: 2,
          ai(target) {
            return get.attitude(get.player(), target)
          },
        })
        .forResult()
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat()
      const target1 = targets[0]
      const target2 = targets[1]
      const skills1 = target1.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill)
        return info && !info.charlotte
      })
      const skills2 = target2.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill)
        return info && !info.charlotte
      })
      player.addTempSkill(`${event.name}_effect2`, "roundStart")
      player.setStorage(
        `${event.name}_effect2`,
        [target1, target2, skills1, skills2],
        true,
      )
      target1.insertPhase()
      target2.insertPhase()
    },
    subSkill: {
      effect2: {
        charlotte: true,
        silent: true,
        lastDo: true,
        popup: false,
        onremove(player, skill) {
          const storage = player.storage[skill]
          if (storage?.length && player.storage[`${skill}2`]) {
            const [target1, target2, skills1, skills2] = storage
            target1.changeSkills(skills1, skills2)
            target1.removeSkill("ymjiuji_effect")
            target2.changeSkills(skills2, skills1)
            target2.removeSkill("ymjiuji_effect")
          }
          delete player.storage[skill]
          delete player.storage[`${skill}2`]
        },
        trigger: {
          global: ["phaseBefore", "phaseAfter", "phaseCancelled"],
        },
        filter(event, player, name) {
          const storage = player.storage.ymjiuji_effect2
          if (storage?.length) {
            const [target1, target2, skills1, skills2] = storage
            if (name === "phaseBefore") {
              return event.player === target1 && event.skill === "ymjiuji"
            }
            if (name === "phaseCancelled") {
              return event.player === target2 && event.skill === "ymjiuji"
            }
            return (
              (event.player === target2 && event.skill === "ymjiuji") ||
              !target2?.isIn()
            )
          }
          return false
        },
        async content(event, trigger, player) {
          const storage = player.storage.ymjiuji_effect2
          if (storage?.length) {
            const [target1, target2, skills1, skills2] = storage
            const name = event.triggername
            if (name === "phaseBefore") {
              player.setStorage(`${event.name}2`, true, true)
              target1.changeSkills(skills2, skills1)
              target1.addSkill("ymjiuji_effect")
              target1.markAuto("ymjiuji_effect", [target2])
              if (target2?.isIn()) {
                target2.changeSkills(skills1, skills2)
                target2.addSkill("ymjiuji_effect")
                target2.markAuto("ymjiuji_effect", [target1])
              }
            } else {
              player.removeSkill(event.name)
            }
          }
        },
      },
      effect: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: {
          content: "使用牌仅能指定$为目标",
        },
        mod: {
          playerEnabled(card, player, target) {
            if (!player.getStorage("ymjiuji_effect").includes(target)) {
              return false
            }
          },
        },
      },
    },
  },
  // 弼昏
  olbihun: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    forced: true,
    filter(event, player) {
      return (
        event.isFirstTarget &&
        player.countCards("h") > player.getHandcardLimit() &&
        event.targets.some((target) => target !== player)
      )
    },
    //group:'olbihun_give',
    async content(event, trigger, player) {
      if (trigger.targets.length === 1) {
        const cards = trigger.cards.filterInD()
        if (cards.length) {
          game.delayx()
          trigger.targets[0].gain({ cards, animate: "gain2" })
        }
      }
      const targets = trigger.targets.filter((target) => target !== player)
      trigger.targets.removeArray(targets)
      trigger.getParent().triggeredTargets1.removeArray(targets)
    },
    ai: {
      threaten: 0.8,
      neg: true,
      effect: {
        player(card, player, target) {
          if ((!card.isCard || !card.cards) && get.itemtype(card) !== "card") {
            return
          }
          let cs = 0
          if (
            target &&
            player !== target &&
            player.countCards("h", (i) => {
              if (card === i || card.cards?.includes(i)) {
                cs++
                return false
              }
              return true
            }) > player.getHandcardLimit()
          ) {
            const targets = [],
              evt = _status.event.getParent("useCard")
            targets.addArray(ui.selected.targets)
            if (evt && evt.card === card) {
              targets.addArray(evt.targets)
            }
            if (targets.length) {
              if (targets.length > 1 || !targets.includes(target)) {
                return "zeroplayertarget"
              }
              return
            }
            const info = get.info(card)
            if (!info || info.notarget || !info.filterTarget) {
              return
            }
            let range,
              select = get.copy(info.selectTarget),
              filter
            if (select === undefined) {
              range = [1, 1]
            } else if (typeof select === "number") {
              range = [select, select]
            } else if (get.itemtype(select) === "select") {
              range = select
            } else if (typeof select === "function") {
              range = select(card, player)
              if (typeof range === "number") {
                range = [range, range]
              }
            }
            if (info.singleCard) {
              range = [1, 1]
            }
            game.checkMod(card, player, range, "selectTarget", player)
            if (range[1] < -1) {
              range = [1, 1]
            } else if (range[0] < 0) {
              if (info.filterTarget === true) {
                filter = game.players.length
              } else {
                filter = game.countPlayer((current) => {
                  return info.filterTarget(card, player, current)
                })
              }
              range = [filter, filter]
            }
            if (range && range[0] > 1 && range[1] > 1) {
              return "zeroplayertarget"
            }
            return [0, 0, 0, 1]
          }
        },
      },
    },
    /*subSkill:{
			give:{
				trigger:{player:'useCardAfter'},
				filter:function(event,player){
					return event._olbihun&&event._olbihun.isIn()&&event.cards.filterInD().length;
				},
				forced:true,
				popup:false,
				content:function(){
					trigger._olbihun.gain(trigger.cards.filterInD(),'gain2');
				}
			}
		}*/
  },
  // 义拒
  dcyiju: {
    audio: 2,
    trigger: { target: "useCardToPlayered" },
    forced: true,
    filter(event, player) {
      return (
        event.player !== player &&
        event.targets.length === 1 &&
        player.countDiscardableCards(player, "he")
      )
    },
    async content(event, trigger, player) {
      await player
        .chooseToDiscard(`义拒：请弃置一张牌`, "he", true)
        .set("ai", (card) => {
          const player = get.player()
          if (player.hasSkill("dcshuguo", null, false, false)) {
            return Math.max(
              ...game
                .filterPlayer2((target) =>
                  player.canUse(card, target, true, false),
                )
                .map((target) => get.effect_use(target, card, player, player)),
            )
          }
          return 6 - get.value(card)
        })
    },
    ai: {
      neg: true,
      combo: "dcshuguo",
    },
  },
  // 关银屏
  ymsaxue: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.countPlayer((current) => !current.isLinked()) > 1
    },
    async cost(event, trigger, player) {
      event.result = await player
        .chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: "横置两名角色",
          filterTarget(card, player, target) {
            return !target.isLinked()
          },
          selectTarget: 2,
          ai(target) {
            const player = get.player()
            if (target === player) {
              return 1
            }
            return -get.attitude(player, target)
          },
        })
        .forResult()
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat()
      await game.doAsyncInOrder(targets, async (target) => {
        await target.link(true)
      })
      let result
      if (game.hasPlayer((current) => current !== player)) {
        result = await player
          .chooseTarget({
            prompt: "洒血：选择一名其他角色对你和其造成共计2点火焰伤害",
            filterTarget: lib.filter.notMe,
            forced: true,
            ai(target) {
              return (
                -get.attitude(get.player(), target) *
                (target.isLinked() ? 2 : 0)
              )
            },
          })
          .forResult()
        if (result?.bool && result.targets?.length) {
          const target = result.targets[0]
          player.line(target)
          const func = () => {
            const event = get.event()
            const controls = [
              (link) => {
                const targets = game.filterPlayer()
                if (targets.length) {
                  for (const target of targets) {
                    target.classList.remove("selectable")
                    target.classList.remove("selected")
                    const counterNode = target.querySelector(".caption")
                    if (counterNode) {
                      counterNode.childNodes[0].innerHTML = ``
                    }
                  }
                  ui.selected.targets.length = 0
                  game.check()
                }
                return
              },
            ]
            event.controls = [
              ui.create.control(controls.concat(["清除选择", "stayleft"])),
            ]
          }
          if (event.isMine()) {
            func()
          } else if (event.isOnline()) {
            event.player.send(func)
          }
          const num = 2
          result = await target
            .chooseTarget({
              prompt: `${get.translation(player)}对你发动了洒血：请分配2点火焰伤害`,
              filterTarget(card, player, target) {
                return target === player || target === get.event().targetx
              },
              selectTarget: 2,
              ai(target) {
                const player = get.player()
                return get.damageEffect(target, player, player, "fire")
              },
              forced: true,
              custom: {
                add: {
                  confirm(bool) {
                    if (bool !== true) {
                      return
                    }
                    const event = get.event().parent
                    if (event.controls) {
                      event.controls.forEach((i) => {
                        if (i.textContent === "清除选择") {
                          i.custom()
                        }
                        i.close()
                      })
                    }
                    if (ui.confirm) {
                      ui.confirm.close()
                    }
                    game.uncheck()
                  },
                  target() {
                    if (ui.selected.targets.length) {
                      return
                    }
                    const targets = game.filterPlayer()
                    if (targets.length) {
                      for (const target of targets) {
                        const counterNode = target.querySelector(".caption")
                        if (counterNode) {
                          counterNode.childNodes[0].innerHTML = ``
                        }
                      }
                    }
                    if (!ui.selected.targets.length) {
                      const evt = event.parent
                      if (evt.controls) {
                        evt.controls[0].classList.add("disabled")
                      }
                    }
                  },
                },
                replace: {
                  target(target) {
                    const event = get.event()
                    const sum = get.event().sum
                    if (!event.isMine()) {
                      return
                    }
                    if (target.classList.contains("selectable") === false) {
                      return
                    }
                    if (ui.selected.targets.length >= sum) {
                      return false
                    }
                    target.classList.add("selected")
                    ui.selected.targets.push(target)
                    let counterNode = target.querySelector(".caption")
                    const count = ui.selected.targets.filter(
                      (i) => i === target,
                    ).length
                    if (counterNode) {
                      counterNode = counterNode.childNodes[0]
                      counterNode.innerHTML = `×${count}`
                    } else {
                      counterNode = ui.create.caption(
                        `<span style="font-size:24px; font-family:xinwei; text-shadow:#FFF 0 0 4px, #FFF 0 0 4px, rgba(74,29,1,1) 0 0 3px;">×${count}</span>`,
                        target,
                      )
                      counterNode.style.right = "30px"
                      counterNode.style.bottom = "15px"
                    }
                    const evt = event.parent
                    if (evt.controls) {
                      evt.controls[0].classList.remove("disabled")
                    }
                    game.check()
                  },
                },
              },
            })
            .set("targetx", player)
            .set("sum", num)
            .forResult()
          if (result?.bool && result.targets?.length) {
            if (!event.isMine()) {
              await game.delay()
            }
            const targets = result.targets.sortBySeat()
            for (const i of [player, target]) {
              if (targets.includes(i)) {
                i.classList.remove("selectable")
                i.classList.remove("selected")
                const counterNode = i.querySelector(".caption")
                if (counterNode) {
                  counterNode.childNodes[0].innerHTML = ``
                }
                await i.damage({
                  source: target,
                  nature: "fire",
                  num: targets.filter((y) => y === i).length,
                })
              }
            }
          }
        }
      }
    },
  },
  ymxianfeng: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return (
        event.source?.isIn() && event.source.hasDiscardableCards(player, "he")
      )
    },
    getIndex: (event) => event.num,
    async cost(event, trigger, player) {
      const target = trigger.source
      const list = [event.skill, target]
      event.result = await player
        .discardPlayerCard({
          target,
          prompt: get.prompt(...list),
          prompt2: "弃置其一张牌，若此牌花色为本回合首次进入弃牌堆，你获得之",
          position: "he",
          ai(button) {
            if (!get.event().att) {
              return 0
            }
            const card = button.link
            if (get.position(card) !== "e") {
              return 1
            }
            return (
              get.value(card) * (get.subtypes(card).includes("equip2") ? 5 : 1)
            )
          },
        })
        .set("att", get.attitude(player, target) < 0)
        .set("logSkill", list)
        .forResult()
    },
    popup: false,
    logTarget: "source",
    async content(event, trigger, player) {
      const {
        cards: [card],
      } = event
      const suit = get.suit(card)
      let num = 0
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt.name !== "lose" && evt.name !== "cardsDiscard") {
          return false
        }
        if (evt.name === "lose" && evt.position !== ui.discardPile) {
          return false
        }
        if (evt === trigger || evt.getParent() === trigger) {
          return false
        }
        if (evt.cards?.some((card) => get.suit(card) === suit)) {
          num++
        }
      })
      if (num === 1 && [card].someInD("od")) {
        await player.gain({ cards: [card], animate: "gain2" })
      }
    },
  },
  // 张星彩
  ymhengren: {
    audio: 2,
    zhuanhuanji: true,
    marktext: "☯",
    mark: true,
    intro: {
      content(storage, player) {
        return `其他角色的出牌阶段${storage ? "结束时" : "开始时"}，若其本阶段有【杀】的剩余使用次数，你可以使用一张【杀】（将计入其使用次数且伤害+1）。`
      },
    },
    trigger: { global: ["phaseUseBegin", "phaseUseEnd"] },
    filter(event, player, name) {
      const storage = player.storage.ymhengren
      const num = event.player.getCardUsable("sha", false)
      if (name !== `phaseUse${storage ? "End" : "Begin"}`) {
        return false
      }
      if (player === event.player) {
        return false
      }
      return num > 0
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const target = trigger.player
      const result = await player
        .chooseToUse({
          filterCard(card) {
            if (get.name(card) !== "sha") {
              return false
            }
            return lib.filter.filterCard.apply(this, arguments)
          },
          prompt: "横刃：你可以使用一张【杀】",
          ai1(card) {
            return 10 - get.value(card)
          },
        })
        .set("logSkill", event.name)
        .set("oncard", () => {
          const evt = _status.event
          if (typeof evt.baseDamage !== "number") {
            evt.baseDamage = 1
          }
          evt.baseDamage++
        })
        .forResult()
      if (result?.bool) {
        player.changeZhuanhuanji(event.name)
        const stat = target.getStat("card")
        const name = "sha"
        if (typeof stat[name] !== "number") {
          stat[name] = 0
        }
        stat[name]++
      }
    },
  },
  ymdanjue: {
    audio: 2,
    trigger: { global: "useCardToTargeted" },
    filter(event, player) {
      return (
        event.card.name === "sha" &&
        get.distance(event.target, player) <= 1 &&
        event.getParent().addCount !== false
      )
    },
    check(event, player) {
      if (
        get.attitude(player, event.player) > 0 &&
        event.player.countCards("h") > 3
      ) {
        return true
      }
      if (
        get.attitude(player, event.target) > 0 &&
        event.player.countCards("h") <= 3
      ) {
        return true
      }
      return false
    },
    async content(event, trigger, player) {
      trigger.getParent().addCount = false
      const stat = trigger.player.getStat("card")
      const name = trigger.card.name
      if (typeof stat[name] === "number" && stat[name] > 0) {
        stat[name]--
      }
      if (trigger.target?.isIn()) {
        await trigger.target.draw({ num: 1 })
        if (player === trigger.target) {
          return
        }
        await trigger.target
          .chooseToGive({
            target: player,
            position: "he",
            prompt: `你可以交给${get.translation(player)}一张牌`,
            ai(card) {
              const { player, target } = get.event()
              if (get.attitude(player, target) > 0) {
                return 10 - get.value(card)
              }
              return 0
            },
          })
          .set("target", player)
      }
    },
  },
  // 赵襄
  ymqianling: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return (
        player.hasCards("h") &&
        game.hasPlayer((current) =>
          get.info("ymqianling").filterTarget(null, player, current),
        )
      )
    },
    filterTarget(card, player, target) {
      return player !== target && target.hasCards("h")
    },
    selectTarget: [1, 3],
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const targets = event.targets
        .concat(player)
        .filter((i) => i.hasCards("h"))
      targets.sortBySeat()
      const cards = targets.flatMap((target) => target.getCards("h"))
      await player
        .showCards(cards, `${get.translation(player)}发动了【潜聆】`)
        .set("customButton", (button) => {
          const target = get.owner(button.link)
          if (target) {
            game.createButtonCardsetion(`${target.getName(true)}`, button)
          }
        })
        .set("delay_time", 4)
        .set("multipleShow", true)
      if (
        targets.some(
          (target) =>
            target !== player &&
            target.countCards("h", (card) => get.color(card) === "black") ===
              player.countCards("h", (card) => get.color(card) === "black"),
        )
      ) {
        const result = await player
          .chooseTarget({
            prompt: "潜聆：你可以与一名黑色手牌数与你相同的其他角色交换手牌",
            filterTarget(card, player, target) {
              return (
                target !== player &&
                get.event().targets.includes(target) &&
                target.countCards(
                  "h",
                  (card) => get.color(card) === "black",
                ) ===
                  player.countCards("h", (card) => get.color(card) === "black")
              )
            },
            ai(target) {
              const player = get.player()
              if (get.attitude(player, target) < 0) {
                return (
                  target.getCards("h").reduce((a, b) => a + get.value(b), 0) >
                  player.getCards("h").reduce((a, b) => a + get.value(b), 0)
                )
              }
              return 0
            },
          })
          .set("targets", targets)
          .forResult()
        if (result?.bool && result.targets?.length) {
          await player.swapHandcards(result.targets[0])
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player: 1,
        target(player, target) {
          return target.countCards("h")
        },
      },
    },
  },
  ymqueying: {
    audio: 2,
    enable: ["chooseToUse"],
    filter(event, player) {
      if (player.countCards("h") >= player.maxHp) {
        return false
      }
      return get.inpileVCardList((info) => {
        if (!["sha", "shan"].includes(info[2])) {
          return false
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3],
            },
            "unsure",
          ),
          player,
          event,
        )
      }).length
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["sha", "shan"].includes(info[2])) {
            return false
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3],
              },
              "unsure",
            ),
            player,
            event,
          )
        })
        return ui.create.dialog("雀影", [list, "vcard"])
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
          },
          player,
          _status.event.getParent(),
        )
      },
      check(button) {
        if (get.event().getParent()?.type !== "phase") {
          return 1
        }
        return get.player().getUseValue({
          name: button.link[2],
          nature: button.link[3],
        })
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          selectCard: -1,
          audio: "ymqueying",
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
          },
          log: false,
          async precontent(event, trigger, player) {
            player.logSkill("ymqueying")
            await player.gain({
              cards: lib.card.ying.getYing(1),
              animate: "gain2",
            })
          },
        }
      },
      prompt(links, player) {
        return `获得一张【影】然后视为使用一张${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}`
      },
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false
      }
      return (
        ["sha", "shan"].includes(name) && player.countCards("h") < player.maxHp
      )
    },
    ai: {
      order: 7,
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (player.countCards("h") >= player.maxHp) {
          return false
        }
      },
      result: {
        player: 1,
      },
    },
  },
  // 罗贯中
  // 著魂
  ymzhuhun: {
    audio: 2,
    trigger: {
      player: "enterGame",
      global: "phaseBefore",
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0
    },
    locked: false,
    forced: true,
    async content(event, trigger, player) {
      if (!_status.characterlist) {
        game.initCharacterList()
      }
      _status.characterlist.randomSort()
      const list = _status.characterlist.randomGets(4)
      if (!list.length) {
        player.popup("没有武将牌？")
        return
      }
      let num = list.length
      await player.draw({ num })
      num = Math.min(num, player.countCards("h"))
      get.info(event.name).addVisitors(list, player)
      const huns = list.map((name) =>
        game.createCard(`huashen_card_${name}`, " ", " "),
      )
      await player.showCards(
        huns,
        `${get.translation(player)}发动了〖${get.translation(event.name)}〗`,
      )
      const result = await player
        .chooseToMove_new({
          prompt: "著魂",
          forced: true,
          list: [
            ["你的手牌", player.getCards("h")],
            ["魂对应的卡牌", []],
            ["魂", huns],
          ],
          huns: huns,
          num: num,
          filterMove(from, to, moved) {
            const { huns, player } = get.event()
            if (
              from?.link &&
              huns.includes(from.link) &&
              typeof to === "number"
            ) {
              return false
            }
            if (
              from?.link &&
              huns.includes(from.link) &&
              to?.link &&
              player.getCards("h").includes(to.link)
            ) {
              return false
            }
            return true
          },
          filterOk(moved) {
            const { num, huns } = get.event()
            if (
              [moved[1], moved[0]].some((move) => move.containsSome(...huns))
            ) {
              return false
            }
            return moved?.[1]?.length === num
          },
          processAI(list) {
            const { player, huns, num } = get.event()
            const cards = player.getCards("h")
            cards.sort((a, b) => get.value(a) - get.value(b))
            const cardx = cards.slice(num)
            return [cards.removeArray(cardx), cardx, huns]
          },
        })
        .forResult()
      if (result?.bool && result.moved?.length) {
        const moved = result.moved
        const cards = moved?.[1],
          huns = moved?.[2]
        if (huns?.length) {
          player.setStorage(event.name, [huns, []], true)
        }
        if (cards?.length) {
          await player.addToExpansion({
            cards: cards.reverse(),
            source: player,
            animate: "give",
            gaintag: [event.name],
          })
        }
      }
    },
    addVisitors(characters, player) {
      _status.characterlist.removeArray(characters)
      game.log(
        player,
        "将",
        `#y${get.translation(characters)}`,
        "加入了",
        "#g“著魂”",
      )
      game.broadcastAll(
        (player, characters) => {
          player.tempname.addArray(characters)
          player.$draw(
            characters.map((name) => {
              const cardname = `huashen_card_${name}`
              const skills = get.character(name, 3) ?? []
              const translates = skills
                .map(
                  (skill) =>
                    `${lib.translate[skill]}：${lib.translate[`${skill}_info`]}`,
                )
                .join("<br>")
              lib.card[cardname] = {
                fullimage: true,
                image: `character:${name}`,
                skills: [],
              }
              lib.translate[cardname] = get.slimName(name)
              lib.translate[`${cardname}_info`] = translates
              return game.createCard(cardname, " ", " ")
            }),
            "nobroadcast",
          )
        },
        player,
        characters,
      )
    },
    removeVisitors(characters, player) {
      if (Array.isArray(player.tempname)) {
        game.broadcastAll(
          (player, characters) => player.tempname.removeArray(characters),
          player,
          characters,
        )
      }
      const storage = player.getStorage("ymzhuhun")
      player.setStorage(
        "ymzhuhun",
        [storage[0].slice(0).removeArray(characters), storage[1]],
        true,
      )
      _status.characterlist.addArray(characters)
      game.log(player, "移去了", `#y${get.translation(characters)}`)
    },
    marktext: "魂",
    onremove(player, skill) {
      const cards = player.getExpansions(skill)
      if (cards.length) {
        player.loseToDiscardpile({ cards })
      }
      const characters = player.storage[skill]?.[0]?.map((card) =>
        card.name.replace("huashen_card_", ""),
      )
      if (characters?.length) {
        get.info(skill).removeVisitors(characters, player)
      }
      const characterx = player.storage[skill]?.[1]?.map((card) =>
        card.name.replace("huashen_card_", ""),
      )
      if (characterx?.length) {
        get.info(skill).removeVisitors(characterx, player)
      }
      delete player.storage[skill]
    },
    intro: {
      markcount(storage, player) {
        return storage?.[0]?.length
      },
      mark(dialog, [anhun, minghun], player) {
        if (anhun?.length) {
          dialog.add(`暗魂数：${anhun.length}`)
          if (player.isUnderControl(true)) {
            dialog.addSmall([anhun, "card"])
          }
        }
        if (minghun?.length) {
          dialog.add(`明魂数：${minghun.length}`)
          dialog.addSmall([minghun, "card"])
        }
        const cards = player.getExpansions("ymzhuhun")
        if (cards.length) {
          dialog.add("剩余提示牌")
          dialog.addAuto(cards)
        } else {
          dialog.add("无提示牌")
        }
      },
    },
  },
  // 经世
  ymjingshi: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      return player !== event.player && player.storage.ymzhuhun?.[0]?.length
    },
    popup: false,
    async cost(event, trigger, player) {
      const target = trigger.player
      const storage = player.storage.ymzhuhun,
        cards = player.getExpansions("ymzhuhun")
      if (!storage?.[0]?.length) {
        return
      }
      const createDialog = [
        "经世：你可以根据卡牌提示选择一张武将牌",
        [[storage[0], "card"]],
      ]
      if (cards.length) {
        createDialog[1].push(cards.slice(0).randomSort())
      }
      if (cards.length < storage[0].length) {
        createDialog[1].push([[["nocard", "此武将牌上没有放牌"]], "tdnodes"])
      }
      //加一个小巧思
      const numx = Math.max(1, storage[0].length - cards.length)
      const result = await target
        .chooseButton({
          createDialog,
          filterButton(button) {
            const { cards } = get.event()
            if (!ui.selected.buttons?.length) {
              return cards.includes(button.link) || button.link === "nocard"
            }
            return !cards.includes(button.link) && button.link !== "nocard"
          },
          selectButton: 2,
          ai(button) {
            const { player, target, storage } = get.event()
            if (get.attitude(player, target) > 0 || storage?.[0].length > 1) {
              return 1 + Math.random()
            }
            return 0
          },
        })
        .set("storage", storage)
        .set("target", player)
        .set("cards", cards)
        .forResult()
      if (result?.bool && result.links?.length) {
        event.result = {
          bool: true,
          cost_data: [result.links, numx],
        }
      }
    },
    async content(event, trigger, player) {
      const target = trigger.player
      target.logSkill(event.name, player)
      const {
        cost_data: [[link, hun], numx],
      } = event
      const storage = player.storage.ymzhuhun,
        cards = player.getExpansions("ymzhuhun")
      const num = cards.indexOf(link),
        card = cards[num],
        anhun = storage[0][num]
      if (card) {
        await player.loseToDiscardpile({ cards: [card] })
      }
      get.info("ymzhuhun").removeVisitors([anhun], player)
      storage[0].remove(anhun)
      storage[1].push(anhun)
      player.setStorage("ymzhuhun", storage, true)
      let bool = false
      if (hun === anhun) {
        //如果是没牌的情况则根据numx进行一次随机判定
        if (
          (num === -1 && link === "nocard" && Math.random() <= 1 / numx) ||
          card === link
        ) {
          bool = true
        }
      }
      if (bool) {
        player.popup("洗具")
        await player.draw(2)
        if (player.countCards("he") > 1 && target?.isIn()) {
          await player
            .chooseToGive({
              prompt: `你可以交给${get.translation(target)}两张牌`,
              position: "he",
              target,
              selectCard: 2,
              ai(card) {
                const { player, target } = get.event()
                if (get.attitude(player, target) > 0) {
                  return 8 - get.value(card)
                }
                return 0
              },
            })
            .set("target", target)
            .forResult()
        }
      } else {
        player.popup("杯具")
      }
      if (!player.storage.ymzhuhun?.[0]?.length) {
        get.info("ymzhuhun").removeVisitors(player.storage.ymzhuhun[1], player)
        player.setStorage("ymzhuhun", [[], []], true)
        await player.useSkill("ymzhuhun")
      }
    },
    ai: { combo: "ymzhuhun" },
  },
  // 染瀚
  ymranhan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return (
        !get.cardPile("huhaibi", "field") &&
        game.hasPlayer((current) => current.hasDiscardableCards(player, "ej"))
      )
    },
    chooseButton: {
      dialog(event, player) {
        const dialog = [get.prompt("ymranhan")]
        for (const target of game.players.sortBySeat()) {
          if (target.hasDiscardableCards(player, "e")) {
            dialog.push(
              `<div class="text center">${get.translation(target)}的装备区</div>`,
            )
            dialog.push(target.getDiscardableCards(player, "e"))
          }
          if (target.hasDiscardableCards(player, "j")) {
            dialog.push(
              `<div class="text center">${get.translation(target)}的判定区</div>`,
            )
            dialog.push(target.getDiscardableCards(player, "j"))
          }
        }
        return dialog
      },
      select: [1, Infinity],
      filter(button) {
        const link = button.link
        if (!ui.selected.buttons?.length) {
          return true
        }
        return !ui.selected.buttons
          ?.map((b) => b.link)
          .some((card) => get.suit(card) === get.suit(button.link))
      },
      check(button) {
        const owner = get.owner(button.link)
        const player = get.player()
        if (get.attitude(player, owner) > 0) {
          return get.position(button.link) === "j"
        }
        return get.position(button.link) === "e" && get.value(button.link) > 0
      },
      backup(links, player) {
        return {
          audio: "ymranhan",
          cards: links,
          log: false,
          delay: false,
          async content(event, trigger, player) {
            const skill = "ymranhan"
            const cards = get.info(event.name).cards
            const targets = cards
              .map((card) => get.owner(card))
              .unique()
              .sortBySeat()
            player.logSkill(skill, targets)
            for (const target of targets) {
              const cardx = cards.filter((card) =>
                target.getCards("ej").includes(card),
              )
              if (cardx.length) {
                await target.modedDiscard({ cards: cardx, discarder: player })
              }
            }
            if (!lib.inpile.includes("huhaibi")) {
              lib.inpile.push("huhaibi")
            }
            const card = game.createCard2("huhaibi", "spade", 5)
            if (card) {
              player.$gain2(card)
              await player.equip(card)
            }
          },
        }
      },
    },
    ai: {
      order: 10,
      result: {
        player: 1,
      },
    },
  },
  // 湖海笔
  huhaibi_skill: {
    equipSkill: true,
    trigger: {
      player: ["equipAfter", "phaseJieshuBegin"],
      global: "damageBegin1",
    },
    init(player, skill) {
      player.setStorage(skill, ["wei", "shu", "wu", "qun"], true)
    },
    onremove(player, skill) {
      delete player.storage[skill]
    },
    filter(event, player) {
      if (event.name === "damage") {
        if (!event.source?.isIn() || !event.player?.isIn()) {
          return false
        }
        const storage = player.storage.huhaibi_skill ?? [
          "wei",
          "shu",
          "wu",
          "qun",
        ]
        const index1 = storage.indexOf(event.source.group),
          index2 = storage.indexOf(event.player.group)
        if (index1 === -1 || index2 === -1) {
          return false
        }
        return Math.abs(index1 - index2) === 1
      }
      return event.name === "phaseJieshu" || event.card.name === "huhaibi"
    },
    async cost(event, trigger, player) {
      if (trigger.name === "damage") {
        event.result = {
          bool: true,
        }
      } else {
        if (!player.storage[event.skill]) {
          player.setStorage(event.skill, ["wei", "shu", "wu", "qun"], true)
        }
        const storage = player.storage[event.skill]
        const choices = storage.map((group, index) => [index + 1, "", group])
        const result = await player
          .chooseToMove({
            list: [
              [
                "你可以调整笔上势力的顺序",
                [
                  choices,
                  (item, type, position, noclick, node) => {
                    const showCard = [
                      item[0],
                      item[1],
                      `${get.translation(item[2])}`,
                    ]
                    node = ui.create.buttonPresets.vcard(
                      showCard,
                      type,
                      position,
                      noclick,
                    )
                    node.node.info.innerHTML = `<span style = "color:#ffffff">${item[0]}</span>`
                    node.node.info.style["font-size"] = "20px"
                    node._link = node.link = item
                    node._customintro = (uiintro) => {
                      uiintro.add(get.translation(node._link[2]))
                      uiintro.addText(`相邻势力的角色互相造成的伤害+1`)
                      return uiintro
                    }
                    return node
                  },
                ],
              ],
            ],
            //插眼等
            //processAI(list) {},
          })
          .set("choices", choices)
          .set("storage", storage)
          .forResult()
        if (result?.bool && result.moved?.length) {
          event.result = {
            bool: true,
            cost_data: result.moved[0].map((i) => i[2]),
          }
        }
      }
    },
    async content(event, trigger, player) {
      if (trigger.name === "damage") {
        trigger.num++
      } else {
        const { cost_data: groups } = event
        player.setStorage(event.name, groups, true)
      }
    },
    intro: { content: "$" },
  },
}

export default skills
