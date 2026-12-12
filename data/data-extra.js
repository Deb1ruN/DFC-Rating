// data/data-extra.js
// 谱面附加数据：与谱面文件本身无关、但需要在网站中展示/编辑的数据。
// 当前字段：recommendation（推荐度，0~5，0 表示未编辑）、tags（标签）。
// 键名规则：
//   单曲：song:<规范化曲名>|<定数>
//   段位：seg:<规范化段位名>|<规范化谱师>|<难度>
// 键名刻意不包含 Phira ID，因此谱面上架/下架不会丢失附加数据。
// 以后新增字段时，直接给条目增加属性，并在 fields 中登记即可。
window.EXTRA_DATA = {
  "version": 1,
  "fields": {
    "recommendation": {
      "label": "推荐度",
      "type": "integer",
      "min": 0,
      "max": 5,
      "default": 0
    },
    "tags": {
      "label": "标签",
      "type": "string[]",
      "values": [
        {
          "id": "Simple-only",
          "label": "叠"
        },
        {
          "id": "Slide-only",
          "label": "技"
        },
        {
          "id": "Speed-only",
          "label": "乱"
        },
        {
          "id": "Stamina-only",
          "label": "切"
        },
        {
          "id": "Simple",
          "label": "叠"
        },
        {
          "id": "Slide",
          "label": "技"
        },
        {
          "id": "Speed",
          "label": "乱"
        },
        {
          "id": "Stamina",
          "label": "切"
        },
        {
          "id": "Hold",
          "label": "长条"
        },
        {
          "id": "Hold-many",
          "label": "长条海"
        },
        {
          "id": "Endurance",
          "label": "耐力"
        },
        {
          "id": "mixed",
          "label": "混合"
        },
        {
          "id": "Long",
          "label": "长曲"
        },
        {
          "id": "Moving",
          "label": "位移"
        },
        {
          "id": "Explosion",
          "label": "爆发"
        },
        {
          "id": "Reading",
          "label": "读谱"
        },
        {
          "id": "Effect",
          "label": "特效"
        },
        {
          "id": "Start",
          "label": "入门"
        },
        {
          "id": "Coordinate",
          "label": "协调"
        },
        {
          "id": "Hand-leap",
          "label": "出张"
        },
        {
          "id": "Speed-slide",
          "label": "速划"
        },
        {
          "id": "Speedbrust",
          "label": "手速"
        },
        {
          "id": "Segments",
          "label": "段位"
        }
      ]
    }
  },
  "songs": {
    "song:deathender|19": {
      "recommendation": 1,
      "tags": [
        "Speed-only",
        "Explosion",
        "Reading",
        "Effect"
      ]
    },
    "song:of ambrosia|19": {
      "recommendation": 2,
      "tags": [
        "Simple-only",
        "Endurance",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:lost requiem|18.8": {
      "recommendation": 2,
      "tags": [
        "Stamina-only",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:rocky buinne|18.8": {
      "recommendation": 3,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:cirno's perfect math class (camellia's 999 remix)|18.6": {
      "recommendation": 1,
      "tags": [
        "Slide-only",
        "Hold",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:stalemate|18.6": {
      "recommendation": 2,
      "tags": [
        "Speed-only",
        "Endurance",
        "Moving",
        "Explosion"
      ]
    },
    "song:izumi 7983264359275436|18.4": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Slide",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:parallel universe shifter|18.4": {
      "recommendation": 4,
      "tags": [
        "Speed",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading",
        "Effect"
      ]
    },
    "song:fullest adventure from the abyss to divine|18.2": {
      "recommendation": 1,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:fallen symphony|18.1": {
      "recommendation": 5,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Hold",
        "Endurance",
        "mixed",
        "Long",
        "Explosion",
        "Reading"
      ]
    },
    "song:nhelv|18": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Hold",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:lost requiem|17.9": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:blue army|17.8": {
      "recommendation": 0,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Moving",
        "Reading"
      ]
    },
    "song:illusory truth|17.7": {
      "recommendation": 4,
      "tags": [
        "Speed-only",
        "Hold-many",
        "Endurance",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:hello (bpm) 2025|17.6767": {
      "recommendation": 1,
      "tags": []
    },
    "song:triumphal return|17.6": {
      "recommendation": 1,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:finixe(cut)|17.5": {
      "recommendation": 1,
      "tags": [
        "Speed-only",
        "Endurance",
        "Moving",
        "Explosion",
        "Effect"
      ]
    },
    "song:プラスチックマインド ~ alice in underground|17.5": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Stamina",
        "Endurance",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:緑眼のジェラシー|17.5": {
      "recommendation": 1,
      "tags": [
        "Speed-only",
        "Endurance",
        "Moving",
        "Reading"
      ]
    },
    "song:speedcore sonata|17.4": {
      "recommendation": 2,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Hold",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:quasar pulse ~iridescent ray of destruction~|17.3": {
      "recommendation": 1,
      "tags": [
        "Stamina-only",
        "Hold",
        "Endurance",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:flamewall|17.2": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Stamina",
        "Endurance",
        "Long",
        "Moving",
        "Explosion"
      ]
    },
    "song:chimera dragons|17": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Stamina",
        "Hold",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:demon's roar|17": {
      "recommendation": 2,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Moving",
        "Reading"
      ]
    },
    "song:onus rēgulus|17": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Stamina",
        "Hold",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:九皋|17": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:sincerely, maya|16.9": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:重霄 - the multitude of empyrean -|16.9": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Explosion",
        "Reading"
      ]
    },
    "song:靈|16.9": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Stamina",
        "Moving",
        "Explosion",
        "Reading",
        "Effect"
      ]
    },
    "song:fractured angel|16.8": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Stamina",
        "Hold-many",
        "Endurance",
        "Long",
        "Moving",
        "Explosion"
      ]
    },
    "song:sphere|16.8": {
      "recommendation": 2,
      "tags": [
        "Slide",
        "Speed",
        "Stamina",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:breakcore革命前夜|16.7": {
      "recommendation": 2,
      "tags": [
        "Speed",
        "Stamina",
        "Endurance",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:dynasty|16.7": {
      "recommendation": 2,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving"
      ]
    },
    "song:libraria|16.7": {
      "recommendation": 3,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Explosion"
      ]
    },
    "song:angel dust(speed part)|16.6": {
      "recommendation": 1,
      "tags": [
        "Speed-only",
        "Endurance",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:echoes of memoria|16.6": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Hold",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:end time(takehirotei \"final time\" remix)|16.6": {
      "recommendation": 2,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Hold",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading",
        "Speedbrust"
      ]
    },
    "song:desultory signals|16.5": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Hold",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion",
        "Reading",
        "Effect"
      ]
    },
    "song:go berzerk|16.5": {
      "recommendation": 5,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Explosion",
        "Speedbrust"
      ]
    },
    "song:megalovania (camellia remix)|16.5": {
      "recommendation": 4,
      "tags": [
        "Slide",
        "Speed",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:operation:zenithfall|16.5": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Hold",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading",
        "Coordinate"
      ]
    },
    "song:villain virus|16.5": {
      "recommendation": 2,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Stamina",
        "Hold-many",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:goodrage|16.4": {
      "recommendation": 0,
      "tags": [
        "Simple",
        "Stamina",
        "Endurance",
        "Moving"
      ]
    },
    "song:the witch hunt|16.4": {
      "recommendation": 4,
      "tags": [
        "Slide-only",
        "Endurance",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:through the fire and flames|16.4": {
      "recommendation": 4,
      "tags": [
        "Slide",
        "Stamina",
        "Hold",
        "Endurance",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:ピアノ練習曲第13番“幻惑”|16.4": {
      "recommendation": 1,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:at the speed of light|16.3": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Hold",
        "Endurance",
        "Long",
        "Moving"
      ]
    },
    "song:bounded quietude|16.3": {
      "recommendation": 3,
      "tags": [
        "Speed-only",
        "Moving",
        "Reading"
      ]
    },
    "song:lorelei|16.3": {
      "recommendation": 4,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Endurance",
        "Long",
        "Moving",
        "Explosion"
      ]
    },
    "song:sidestep(cut)|16.3": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Speed",
        "Stamina",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:终の舞姫|16.3": {
      "recommendation": 3,
      "tags": [
        "Slide-only",
        "Moving",
        "Reading"
      ]
    },
    "song:eviternity|16.2": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Moving",
        "Reading"
      ]
    },
    "song:extreme fantasy|16.2": {
      "recommendation": 2,
      "tags": [
        "Speed-only",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:hexalinks extreme|16.2": {
      "recommendation": 1,
      "tags": [
        "Simple",
        "Stamina",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:200%mix东方カーニバル|16.2": {
      "recommendation": 2,
      "tags": [
        "Slide",
        "Stamina",
        "Endurance",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:antineutrino witchcraft|16.1": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Hold-many",
        "Endurance",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:poppy|16.1": {
      "recommendation": 3,
      "tags": [
        "Slide",
        "Stamina",
        "Hold",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:gray heaven|16.1": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Stamina",
        "Hold-many",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:魔理沙に大変な役でハコにされました|16.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:essence|16": {
      "recommendation": 2,
      "tags": [
        "Slide",
        "Stamina",
        "Hold-many",
        "Endurance",
        "Long",
        "Reading"
      ]
    },
    "song:i(1.225x)|16": {
      "recommendation": 0,
      "tags": []
    },
    "song:ludicrous speed 1|16": {
      "recommendation": 3,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Coordinate",
        "Hand-leap"
      ]
    },
    "song:邪華|16": {
      "recommendation": 2,
      "tags": []
    },
    "song:breakcore革命前夜|15.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:everlasting happiness|15.9": {
      "recommendation": 2,
      "tags": []
    },
    "song:plastic mind -kyouki no ningyousi-|15.9": {
      "recommendation": 1,
      "tags": []
    },
    "song:aegleseeker|15.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:gregorius | symphony|15.8": {
      "recommendation": 2,
      "tags": [
        "Simple-only",
        "Hold-many",
        "Endurance",
        "Long"
      ]
    },
    "song:idol (imaginary reality remix)|15.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:cervelle connection|15.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:rose quartz(1.3×)|15.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:fight against the past|15.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:pedal to the metal|15.6": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Start",
        "Speedbrust"
      ]
    },
    "song:volcanic|15.6": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Start"
      ]
    },
    "song:everyday|15.5": {
      "recommendation": 2,
      "tags": [
        "Simple",
        "Stamina",
        "Reading"
      ]
    },
    "song:wander of thought|15.5": {
      "recommendation": 2,
      "tags": [
        "Speed-only",
        "Moving",
        "Reading",
        "Start"
      ]
    },
    "song:ピアノ練習曲第13番“幻惑’|15.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:do-or-die|15.4": {
      "recommendation": 4,
      "tags": []
    },
    "song:greeting into abysschaos|15.4": {
      "recommendation": 5,
      "tags": []
    },
    "song:化けの花|15.4": {
      "recommendation": 1,
      "tags": [
        "Slide-only",
        "mixed",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:axel f(take it to thhe floor)|15.3": {
      "recommendation": 2,
      "tags": []
    },
    "song:what's up? pop!|15.3": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion"
      ]
    },
    "song:コミュ着火fire!|15.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:octagram ~第888次魔界大戰~|15.2": {
      "recommendation": 4,
      "tags": [
        "Speed",
        "Stamina",
        "Hold-many",
        "Endurance",
        "mixed",
        "Moving",
        "Explosion"
      ]
    },
    "song:passionfruit pantheon(apotheosis mix)|15.2": {
      "recommendation": 1,
      "tags": []
    },
    "song:蜘蛛の糸|15.2": {
      "recommendation": 4,
      "tags": []
    },
    "song:bounded quietude|15.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:choke|15.1": {
      "recommendation": 4,
      "tags": []
    },
    "song:great fury of heaven|15": {
      "recommendation": 2,
      "tags": [
        "Slide-only",
        "Moving",
        "Reading"
      ]
    },
    "song:b4ck 2 the 50urce|15": {
      "recommendation": 0,
      "tags": []
    },
    "song:c.s.q.n.|15": {
      "recommendation": 5,
      "tags": [
        "Simple-only",
        "Start"
      ]
    },
    "song:哀煉獄歌|14.9": {
      "recommendation": 4,
      "tags": [
        "Speed",
        "Stamina",
        "Hold-many",
        "Endurance",
        "Long",
        "Moving",
        "Reading"
      ]
    },
    "song:disorder|14.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:angel dust|14.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:contrasty angeles|14.8": {
      "recommendation": 2,
      "tags": []
    },
    "song:chaos-rybdis|14.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:墜光の都市より|14.8": {
      "recommendation": 3,
      "tags": [
        "Slide",
        "Speed",
        "Stamina",
        "Endurance",
        "Long",
        "Moving",
        "Reading"
      ]
    },
    "song:crimson fighter|14.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:sky is the limit|14.7": {
      "recommendation": 2,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving"
      ]
    },
    "song:unleashed world|14.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:xhronoxapsulξ|14.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:invisible frenzy|14.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:amnéhilesie|14.6": {
      "recommendation": 2,
      "tags": []
    },
    "song:aquaris 1.3x|14.6": {
      "recommendation": 3,
      "tags": [
        "Simple-only",
        "Endurance",
        "Explosion"
      ]
    },
    "song:electric butterfly|14.6": {
      "recommendation": 1,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Explosion",
        "Reading"
      ]
    },
    "song:everlasting eternity|14.6": {
      "recommendation": 1,
      "tags": []
    },
    "song:lazurite|14.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:taixoon|14.6": {
      "recommendation": 3,
      "tags": [
        "Slide",
        "Speed",
        "Stamina",
        "Moving",
        "Reading"
      ]
    },
    "song:towards the 300|14.6": {
      "recommendation": 4,
      "tags": [
        "Speed-only",
        "Endurance",
        "Explosion",
        "Reading"
      ]
    },
    "song:forgotten(1.13x)|14.5": {
      "recommendation": 2,
      "tags": [
        "Simple",
        "Slide",
        "Endurance",
        "Explosion",
        "Reading",
        "Speed-slide"
      ]
    },
    "song:gravitational revert|14.5": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Moving",
        "Start"
      ]
    },
    "song:lapis|14.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:la tierra de majestad|14.5": {
      "recommendation": 2,
      "tags": []
    },
    "song:perfect neglect|14.5": {
      "recommendation": 1,
      "tags": []
    },
    "song:stellaria|14.5": {
      "recommendation": 1,
      "tags": [
        "Stamina-only",
        "Moving",
        "Reading",
        "Coordinate"
      ]
    },
    "song:青春のアーカイブ|14.5": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Moving"
      ]
    },
    "song:too much loli(cut)|14.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:celestial axes|14.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:raison d'être|14.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:shiawase(vip)|14.4": {
      "recommendation": 4,
      "tags": [
        "Speed-only",
        "Start",
        "Speedbrust"
      ]
    },
    "song:sphalerite|14.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:boundless requiem|14.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:deus judicium|14.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:ginkyo seikai|14.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:isla|14.3": {
      "recommendation": 2,
      "tags": []
    },
    "song:on and on!!|14.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:true blue|14.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:ultimate weapon|14.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:⊿el finς origin|14.3": {
      "recommendation": 5,
      "tags": []
    },
    "song:animation warrior theme|14.2": {
      "recommendation": 2,
      "tags": [
        "Slide-only",
        "Reading",
        "Speed-slide"
      ]
    },
    "song:life garden|14.2": {
      "recommendation": 5,
      "tags": []
    },
    "song:selenadia|14.2": {
      "recommendation": 1,
      "tags": []
    },
    "song:steve's lava chicken (camellia remix)|14.2": {
      "recommendation": 4,
      "tags": []
    },
    "song:strelitzia|14.2": {
      "recommendation": 2,
      "tags": []
    },
    "song:multigenre smackdown|14.1": {
      "recommendation": 4,
      "tags": []
    },
    "song:panic attack in bed|14.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:primordial complex|14.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:世界界定定点点出出奇奇迹性性能能源源源不绝绝对对策|14.1": {
      "recommendation": 4,
      "tags": []
    },
    "song:secret boss|14": {
      "recommendation": 0,
      "tags": []
    },
    "song:that girl|14": {
      "recommendation": 3,
      "tags": [
        "Speed",
        "Moving",
        "Explosion"
      ]
    },
    "song:1konos|14": {
      "recommendation": 0,
      "tags": []
    },
    "song:far in the blue sky...|13.9": {
      "recommendation": 2,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving"
      ]
    },
    "song:chronostasis|13.9": {
      "recommendation": 4,
      "tags": [
        "Speed",
        "Stamina",
        "Explosion"
      ]
    },
    "song:love is war|13.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:get dat|13.8": {
      "recommendation": 4,
      "tags": [
        "Speed-only",
        "Explosion",
        "Start",
        "Speedbrust"
      ]
    },
    "song:kegare naki bara juuji|13.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:please|13.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:sister's noise(0.88x)|13.8": {
      "recommendation": 3,
      "tags": []
    },
    "song:stεganography|13.8": {
      "recommendation": 5,
      "tags": [
        "Speed",
        "Stamina",
        "Hold-many",
        "mixed",
        "Long",
        "Moving",
        "Explosion",
        "Reading",
        "Effect",
        "Coordinate"
      ]
    },
    "song:a10a|13.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:avantgarde|13.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:apoplexy|13.7": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance"
      ]
    },
    "song:archidoxen|13.7": {
      "recommendation": 3,
      "tags": [
        "Simple-only",
        "Explosion",
        "Start"
      ]
    },
    "song:a truth seeker - communication with utopia will be lost-|13.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:cosmic diffusion (feat. srezcat & dj necojita) [felicette version]|13.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:end time|13.7": {
      "recommendation": 0,
      "tags": [
        "Simple",
        "Start",
        "Speedbrust"
      ]
    },
    "song:gratia|13.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:he he he|13.7": {
      "recommendation": 2,
      "tags": [
        "Speed-only",
        "Moving",
        "Reading"
      ]
    },
    "song:mario paint(0.84x)|13.7": {
      "recommendation": 1,
      "tags": [
        "Speed-only",
        "Endurance",
        "Moving",
        "Coordinate"
      ]
    },
    "song:ひつぎとふたご(1.21x)|13.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:鬼斬(kizan)|13.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:eternal disaster(period)(at)|13.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:extatic paranoid|13.6": {
      "recommendation": 1,
      "tags": []
    },
    "song:future dominators|13.6": {
      "recommendation": 3,
      "tags": []
    },
    "song:neuro-cloud-9|13.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:world's first 16k base rolling clear|13.6": {
      "recommendation": 2,
      "tags": [
        "Speed-only",
        "Hold-many",
        "Moving",
        "Explosion",
        "Start",
        "Speedbrust"
      ]
    },
    "song:ωωparts|13.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:astral quantization|13.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:galaxy collapse|13.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:give it to dem(1.05×)|13.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:global dj smackdown|13.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:mv 5927|13.5": {
      "recommendation": 3,
      "tags": []
    },
    "song:qyoh -nine stars-|13.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:rose quartz(1.1x)|13.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:the world of periwinkle|13.5": {
      "recommendation": 5,
      "tags": [
        "Simple",
        "Stamina",
        "Speedbrust"
      ]
    },
    "song:zenithalize|13.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:戦歌「オルグラリヤ」|13.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:cx-ronos|13.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:aeroxea|13.4": {
      "recommendation": 3,
      "tags": [
        "Simple-only",
        "Speedbrust"
      ]
    },
    "song:angel of darkness|13.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:bone born bomb|13.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:bookmaker(2d version)|13.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:indomitable spirit [hommarju remix]|13.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:qq|13.4": {
      "recommendation": 4,
      "tags": []
    },
    "song:synthesized fortress|13.4": {
      "recommendation": 2,
      "tags": []
    },
    "song:めめ(no sv)|13.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:angel dust|13.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:first:dreams|13.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:it's over. but not for me.|13.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:king atlantis|13.3": {
      "recommendation": 5,
      "tags": [
        "Slide",
        "Stamina",
        "Hold",
        "Endurance",
        "mixed",
        "Long",
        "Explosion",
        "Coordinate",
        "Speedbrust"
      ]
    },
    "song:lazurite|13.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:metro|13.3": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Endurance",
        "Moving",
        "Speedbrust"
      ]
    },
    "song:opia|13.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:the bridgeport run|13.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:tokyo takedown|13.3": {
      "recommendation": 4,
      "tags": [
        "Slide-only",
        "Explosion",
        "Reading",
        "Start",
        "Speed-slide"
      ]
    },
    "song:steve's lava chicken (camellia remix)|13.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:angelic layer|13.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:oracle|13.2": {
      "recommendation": 4,
      "tags": []
    },
    "song:プラズマ・プラス・プラチナ!|13.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:code name : gamma|13.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:healing vision ~angelic mix~(1.3x)|13.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:rules of the chaos dilemma|13.1": {
      "recommendation": 4,
      "tags": []
    },
    "song:waking shadows(feat.eili)(plain edit)|13.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:生命性シンドロウム|13.1": {
      "recommendation": 4,
      "tags": []
    },
    "song:雜踏、僕らの街|13.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:brand new day|13": {
      "recommendation": 2,
      "tags": []
    },
    "song:chain of gravity|13": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Start"
      ]
    },
    "song:edison(1.15*)|13": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Explosion"
      ]
    },
    "song:isolation|13": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Endurance",
        "Start"
      ]
    },
    "song:re:end of a dream|13": {
      "recommendation": 4,
      "tags": [
        "Stamina-only",
        "Explosion",
        "Start",
        "Speedbrust"
      ]
    },
    "song:folern|12.91": {
      "recommendation": 1,
      "tags": []
    },
    "song:liberation|12.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:knight rider|12.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:dextroy|12.9": {
      "recommendation": 2,
      "tags": []
    },
    "song:massacre || 3rc4224m|12.9": {
      "recommendation": 4,
      "tags": []
    },
    "song:c://you nex-time|12.8": {
      "recommendation": 4,
      "tags": []
    },
    "song:lazorbeamz|12.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:izumi 7983|12.8": {
      "recommendation": 4,
      "tags": []
    },
    "song:satan|12.8": {
      "recommendation": 1,
      "tags": []
    },
    "song:tell the truth|12.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:whoa zone(1.1x)|12.8": {
      "recommendation": 1,
      "tags": []
    },
    "song:就是哪吒|12.8": {
      "recommendation": 2,
      "tags": [
        "Simple",
        "Slide",
        "Reading",
        "Speed-slide"
      ]
    },
    "song:grin(1.1x)|12.7": {
      "recommendation": 4,
      "tags": []
    },
    "song:scorpion dance|12.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:∦|12.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:class memories|12.6": {
      "recommendation": 4,
      "tags": []
    },
    "song:fluctuate(2020 remaster)|12.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:mvurbd|12.6": {
      "recommendation": 4,
      "tags": []
    },
    "song:petal|12.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:sound chimera|12.6": {
      "recommendation": 1,
      "tags": [
        "Slide",
        "Stamina",
        "Hold-many",
        "Reading",
        "Effect",
        "Coordinate"
      ]
    },
    "song:vvelcome!!|12.6": {
      "recommendation": 4,
      "tags": []
    },
    "song:watagashi rush|12.6": {
      "recommendation": 2,
      "tags": []
    },
    "song:追求 ~追いつめられて|12.6": {
      "recommendation": 1,
      "tags": []
    },
    "song:eden|12.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:gray snow|12.5": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance",
        "Long",
        "Moving",
        "Start",
        "Hand-leap"
      ]
    },
    "song:antineutrino witchcraft(0.8x)|12.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:i|12.5": {
      "recommendation": 1,
      "tags": []
    },
    "song:laureate grimoire|12.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:megameteor|12.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:petales sur la brise|12.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:大女優さん|12.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:far in the blue sky...|12.4": {
      "recommendation": 5,
      "tags": []
    },
    "song:hello(bpm)2024|12.4": {
      "recommendation": 2,
      "tags": []
    },
    "song:towards the 300|12.4": {
      "recommendation": 5,
      "tags": [
        "Simple",
        "Slide",
        "Hold-many",
        "Endurance",
        "Start",
        "Speedbrust"
      ]
    },
    "song:joker|12.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:black mind|12.3": {
      "recommendation": 5,
      "tags": []
    },
    "song:drop|12.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:end time|12.3": {
      "recommendation": 2,
      "tags": []
    },
    "song:lachryma《re:queen'm》|12.3": {
      "recommendation": 1,
      "tags": [
        "Speed-only",
        "Moving",
        "Reading"
      ]
    },
    "song:zinnober|12.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:+eraby+e connec+10n|12.3": {
      "recommendation": 2,
      "tags": []
    },
    "song:ソーシャルワンダーランド|12.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:えいえんの ゆめを ください|12.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:croix|12.2": {
      "recommendation": 4,
      "tags": []
    },
    "song:trip coffee|12.2": {
      "recommendation": 4,
      "tags": []
    },
    "song:私だけの魔法。|12.2": {
      "recommendation": 4,
      "tags": []
    },
    "song:catchit|12.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:deadline chasers|12.1": {
      "recommendation": 5,
      "tags": []
    },
    "song:macro.wav|12.1": {
      "recommendation": 4,
      "tags": []
    },
    "song:rvp7vre|12.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:selene-ui|12.1": {
      "recommendation": 5,
      "tags": []
    },
    "song:ひつぎとふたご|12.1": {
      "recommendation": 2,
      "tags": []
    },
    "song:scorpion dance|12.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:星が降らない街|12": {
      "recommendation": 0,
      "tags": []
    },
    "song:sendan life|12": {
      "recommendation": 4,
      "tags": []
    },
    "song:エータ・ベータ・イータ|12": {
      "recommendation": 4,
      "tags": []
    },
    "song:turn the story|11.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:unshakeble|11.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:邪華|11.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:テトリス|11.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:テオ|11.9": {
      "recommendation": 5,
      "tags": []
    },
    "song:final moments|11.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:sakazuki|11.8": {
      "recommendation": 3,
      "tags": []
    },
    "song:thermodynamix|11.8": {
      "recommendation": 5,
      "tags": [
        "Simple",
        "Slide",
        "Endurance",
        "Moving",
        "Reading",
        "Start",
        "Hand-leap",
        "Speed-slide"
      ]
    },
    "song:truduntmundus|11.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:τεμπεστ|11.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:绯红帝国|11.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:bring me back|11.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:conflict(1.05x)|11.7": {
      "recommendation": 1,
      "tags": []
    },
    "song:echoes of memoria|11.7": {
      "recommendation": 5,
      "tags": [
        "Hold-many",
        "Endurance",
        "Long",
        "Explosion",
        "Start"
      ]
    },
    "song:grin|11.7": {
      "recommendation": 5,
      "tags": []
    },
    "song:kingworld|11.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:サクラヨゾラ|11.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:antikythera|11.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:dantalion|11.6": {
      "recommendation": 2,
      "tags": []
    },
    "song:dusk|11.6": {
      "recommendation": 2,
      "tags": []
    },
    "song:finixe(ln)|11.6": {
      "recommendation": 3,
      "tags": []
    },
    "song:xl techno -more dance remix-|11.6": {
      "recommendation": 2,
      "tags": []
    },
    "song:buzz cutz|11.5": {
      "recommendation": 5,
      "tags": []
    },
    "song:end time(1.35x)|11.5": {
      "recommendation": 1,
      "tags": []
    },
    "song:little rabbit and deliverance|11.5": {
      "recommendation": 4,
      "tags": [
        "Hold-many",
        "mixed",
        "Explosion",
        "Start"
      ]
    },
    "song:sinkhole|11.5": {
      "recommendation": 3,
      "tags": [
        "Speed-only",
        "Endurance",
        "Moving"
      ]
    },
    "song:tearjerker|11.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:twinkle winter|11.5": {
      "recommendation": 5,
      "tags": [
        "Stamina-only",
        "Reading",
        "Start"
      ]
    },
    "song:whoa zone(1.1x)|11.5": {
      "recommendation": 2,
      "tags": []
    },
    "song:超絕技巧練習曲第一番「新世界」(1.15x)|11.5": {
      "recommendation": 2,
      "tags": []
    },
    "song:galaxia|11.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:challenger|11.4": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance",
        "Moving",
        "Start",
        "Speedbrust"
      ]
    },
    "song:class memories|11.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:conflict|11.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:go escape|11.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:memoria|11.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:scorpion dance|11.4": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance",
        "Start"
      ]
    },
    "song:星の器~star of andromeda|11.4": {
      "recommendation": 2,
      "tags": []
    },
    "song:アサガオ|11.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:hayabusa|11.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:soul fire lit|11.3": {
      "recommendation": 3,
      "tags": [
        "Slide-only",
        "Moving",
        "Reading",
        "Hand-leap"
      ]
    },
    "song:air's gravity|11.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:credits|11.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:din don dan|11.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:edison(1.15*)|11.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:hyper-ultra-play!!!|11.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:kikai shoujo gensou|11.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:mantarave|11.3": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Endurance",
        "Start"
      ]
    },
    "song:silence is golden, speech is golden|11.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:supernova(1.5x)|11.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:鼓動|11.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:aaystic aaeteorite for 20mins|11.2": {
      "recommendation": 1,
      "tags": []
    },
    "song:åmara(大未来電脳)|11.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:bad apple!! feat nomico|11.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:blood intoxication|11.2": {
      "recommendation": 1,
      "tags": []
    },
    "song:last star in the universe|11.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:the island of albatross -8bit style rmx-|11.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:音速宇宙旅行|11.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:felis|11.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:heaven's fall|11.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:infinity heaven|11.1": {
      "recommendation": 4,
      "tags": []
    },
    "song:felys -final remix-|11": {
      "recommendation": 0,
      "tags": []
    },
    "song:gold town|11": {
      "recommendation": 0,
      "tags": []
    },
    "song:luminaria|11": {
      "recommendation": 0,
      "tags": []
    },
    "song:on the fm|11": {
      "recommendation": 0,
      "tags": []
    },
    "song:sakazuki|11": {
      "recommendation": 5,
      "tags": [
        "Simple-only",
        "Effect"
      ]
    },
    "song:#1f1e33(0.9x)|11": {
      "recommendation": 0,
      "tags": []
    },
    "song:殺戮の真千年女王|11": {
      "recommendation": 0,
      "tags": []
    },
    "song:零れずの願いゴト|10.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:judge up↑ down↓|10.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:daisy|10.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:icicle stinger|10.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:えれくとりっく・えんじえう|10.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:flower rocket(cut)|10.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:co5mic r4ilr0ad|10.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:eternal white|10.7": {
      "recommendation": 5,
      "tags": []
    },
    "song:re:cyanotype -until the azure blossom-|10.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:sus;apple|10.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:tactical railroad|10.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:totally tits|10.7": {
      "recommendation": 3,
      "tags": [
        "Simple",
        "Slide",
        "Endurance",
        "Start",
        "Speed-slide"
      ]
    },
    "song:v:vallenstein|10.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:bunny extiction(at)|10.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:giri the giri|10.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:lazorbeamz|10.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:ryuusei no bitforst(tv size)|10.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:vicious [anti] heroism|10.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:zenithalize|10.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:フォビどうん・ピザ!|10.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:healing vision ~angelic mix~|10.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:hiensou|10.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:micro.wav|10.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:the daybreak will never come|10.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:君をのせて(redalice remix)|10.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:伊天珀凌|10.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:black out|10.4": {
      "recommendation": 4,
      "tags": [
        "Simple-only",
        "Start"
      ]
    },
    "song:smiling-swinging!!|10.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:恋ひ恋ふ縁|10.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:キャットラビング|10.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:all☆nighter!|10.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:broken|10.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:jack out killer|10.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:恋せよ乙女!|10.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:astral ability|10.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:glorious crown|10.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:lightfall|10.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:vicious heroism|10.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:恋ひ恋う縁|10.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:everlasting message|10.1": {
      "recommendation": 2,
      "tags": []
    },
    "song:another me|10": {
      "recommendation": 2,
      "tags": []
    },
    "song:l2 -reminiscence-|10": {
      "recommendation": 0,
      "tags": []
    },
    "song:幾年月|10": {
      "recommendation": 2,
      "tags": []
    },
    "song:somniomancer [null set]|9.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:future base (assertive hardcore bootleg) (cut)|9.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:crazy|9.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:黎明スケッチブック|9.8": {
      "recommendation": 5,
      "tags": []
    },
    "song:fallen|9.7": {
      "recommendation": 4,
      "tags": []
    },
    "song:lapis|9.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:nyan-nyan naughty night|9.7": {
      "recommendation": 2,
      "tags": []
    },
    "song:stellar-dream|9.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:献花の番人|9.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:最伟大的作品|9.7": {
      "recommendation": 5,
      "tags": []
    },
    "song:g e n g a o z o|9.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:cross the finish line|9.6": {
      "recommendation": 2,
      "tags": []
    },
    "song:moments|9.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:bpm = bpm + 1(extra+)|9.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:bunny extinction(in)|9.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:gate openerz|9.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:裏表ラバ一ズ|9.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:escape a cyber city|9.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:embraced by the flame (cut)|9.3": {
      "recommendation": 4,
      "tags": []
    },
    "song:whirlwind|9.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:life is piano|9.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:nemesis|9.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:裏表ラバーズ|9.2": {
      "recommendation": 4,
      "tags": []
    },
    "song:チョコレイト・ディスコ|9.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:3rd avenue|9.1": {
      "recommendation": 5,
      "tags": []
    },
    "song:愛して愛して愛して|9.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:chrono diver -pendulums-|9": {
      "recommendation": 0,
      "tags": []
    },
    "song:cold planet|9": {
      "recommendation": 4,
      "tags": []
    },
    "song:deepsea moonlight|9": {
      "recommendation": 0,
      "tags": []
    },
    "song:fairy stage|9": {
      "recommendation": 0,
      "tags": []
    },
    "song:田中|9": {
      "recommendation": 1,
      "tags": []
    },
    "song:<3|9": {
      "recommendation": 0,
      "tags": []
    },
    "song:snow veil-少女と兽の森-|8.7": {
      "recommendation": 5,
      "tags": []
    },
    "song:keep out|8.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:エータ・ベータ・イータ|8.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:better graphic animation|8.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:blondie revenge tragedy|8.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:final phase|8.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:liftoff|8.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:memoria|8.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:nacl|8.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:nulctrl|8.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:phosphophyllite|8.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:positive dance time|8.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:sinus|8.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:星座早見表|8.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:disperagioia|8.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:hazard|8.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:rocket lanterns|8": {
      "recommendation": 0,
      "tags": []
    },
    "song:limen|8": {
      "recommendation": 4,
      "tags": [
        "Slide-only",
        "Reading",
        "Speed-slide"
      ]
    },
    "song:lost civilization|8": {
      "recommendation": 2,
      "tags": []
    },
    "song:白金ディスコ|7.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:euthanasia|7.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:croatian rhapsody|7.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:drink|7.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:valsqotch|7.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:神聖大樹|7.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:rose quartz|7.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:viyella's tears|7.7": {
      "recommendation": 0,
      "tags": []
    },
    "song:クモヒトデのうまる砂の上で|7.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:black out|7.5": {
      "recommendation": 5,
      "tags": [
        "Stamina-only",
        "Start"
      ]
    },
    "song:contrapasso -paradiso-|7.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:magenta potion|7.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:startail|7.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:tell your world|7.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:towards the 300|7.5": {
      "recommendation": 5,
      "tags": []
    },
    "song:白金ディスコ|7.5": {
      "recommendation": 3,
      "tags": []
    },
    "song:素顔でkiss me|7.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:eureka|7.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:ischezayu|7.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:bad apple!! (cut)|7.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:emptiness|7.1": {
      "recommendation": 0,
      "tags": []
    },
    "song:son of sun|6.8": {
      "recommendation": 4,
      "tags": []
    },
    "song:t氏の話を信じるな|6.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:運命論|6.8": {
      "recommendation": 2,
      "tags": []
    },
    "song:christmas slop|6.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:say bay|6.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:エンドマークに希望と涙を添えて|6.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:snow veil -少女と獣の森-|6.5": {
      "recommendation": 4,
      "tags": []
    },
    "song:愛の残滓|6.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:ニューダーリン|6.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:可愛くてごめん|6.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:rtrt|6.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:final step!|6": {
      "recommendation": 4,
      "tags": []
    },
    "song:it's snow time|6": {
      "recommendation": 0,
      "tags": []
    },
    "song:裏表ラバーズ|6": {
      "recommendation": 0,
      "tags": []
    },
    "song:epliogue|5.9": {
      "recommendation": 5,
      "tags": [
        "Slide-only",
        "Long",
        "Hand-leap",
        "Speed-slide"
      ]
    },
    "song:purity|5.8": {
      "recommendation": 0,
      "tags": []
    },
    "song:ascent(cut)|5.6": {
      "recommendation": 0,
      "tags": []
    },
    "song:妄想感傷代償連盟|5.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:fragrance|5.5": {
      "recommendation": 4,
      "tags": [
        "Start"
      ]
    },
    "song:あわ|5.4": {
      "recommendation": 0,
      "tags": []
    },
    "song:月|5.3": {
      "recommendation": 0,
      "tags": []
    },
    "song:キャットラビング(1.07x)|4.9": {
      "recommendation": 0,
      "tags": []
    },
    "song:life|4.8": {
      "recommendation": 3,
      "tags": [
        "Stamina",
        "Hold-many",
        "Reading",
        "Start"
      ]
    },
    "song:the mountain eater|4.5": {
      "recommendation": 0,
      "tags": []
    },
    "song:class memories|4.5": {
      "recommendation": 5,
      "tags": [
        "Speed",
        "Endurance",
        "Reading",
        "Start"
      ]
    },
    "song:再生|4.5": {
      "recommendation": 5,
      "tags": [
        "Slide-only",
        "Reading",
        "Start",
        "Speed-slide"
      ]
    },
    "song:マンハッタン|4.2": {
      "recommendation": 0,
      "tags": []
    },
    "song:bunny extinction(ez)|4": {
      "recommendation": 0,
      "tags": []
    },
    "song:world.execute(me);|3": {
      "recommendation": 0,
      "tags": []
    },
    "song:愛歌「ネグラドルナ」|3": {
      "recommendation": 0,
      "tags": []
    },
    "song:after pandora|1": {
      "recommendation": 4,
      "tags": [
        "Start"
      ]
    }
  },
  "segments": {
    "seg:天使尘 ζ|iblcya|19.5": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:η|iblcya|17.69": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:origin(原初)|龙龙龙龙龙龙/iblcya/team frog|16.7": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:ζ|iblcya|16.6": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:旧sample ζ|jiuwenzi|16.5": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:rm 2nd|芝羽|16.4": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample ζ|jiuwenzi|16.3": {
      "recommendation": 4,
      "tags": [
        "Segments"
      ]
    },
    "seg:challenge|iblcya|16.05": {
      "recommendation": 4,
      "tags": [
        "Segments"
      ]
    },
    "seg:花海迷途|noname|15.95": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:ε|iblcya|15.8": {
      "recommendation": 4,
      "tags": [
        "Segments"
      ]
    },
    "seg:gt extra|tec109|15.75": {
      "recommendation": 4,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample εv1.1|jiuwenzi|15.27": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:rw extra|jiuwenzi|15": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:神 zenith|tec109|14.8": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample δ|jiuwenzi|14.7": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:donk δ|jiuwenzi|14.48": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:地心游记|noname|14.45": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:ft viii|尾焰|14.3": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:δ plus|qwpp|14.05": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample δ|尾焰|14.02": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:δ|iblcya|14": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:γ|iblcya|13.61": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:test|noname|13.45": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:simple gamma|deb1run_|13.4": {
      "recommendation": 4,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample γ|jiuwenzi|13.35": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:gt regular|tec109|13.3": {
      "recommendation": 5,
      "tags": [
        "Segments"
      ]
    },
    "seg:gd|尾焰|13": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:destend ex|anxiety/jiuwenzi/nksv|12.7": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:β|iblcya|12.38": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample β|jiuwenzi|12.25": {
      "recommendation": 4,
      "tags": [
        "Segments"
      ]
    },
    "seg:rm 1st|芝羽|12.2": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:rebrith|尾焰|12": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:simple alpha|mootles|11.99": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:α v1|iblcya|11.51": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:α v1.5|iblcya|11.4": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:jumpstream 4th|js chart team|11.2": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:朝颜樱夜花火愿|anxiety|11.1": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample α|jiuwenzi|11.03": {
      "recommendation": 5,
      "tags": [
        "Segments"
      ]
    },
    "seg:destend|crcraosy/tec109/jiuwenzi/anxiety|10.68": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:sifeng|moutao|10.4": {
      "recommendation": 1,
      "tags": [
        "Segments"
      ]
    },
    "seg:yuzu|861168|10.3": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:jumpstream 3rd|js chart team|10.25": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:10|iblcya|10.05": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample 9|jiuwenzi|9.58": {
      "recommendation": 5,
      "tags": [
        "Segments"
      ]
    },
    "seg:9|iblcya|9.4": {
      "recommendation": 2,
      "tags": [
        "Segments"
      ]
    },
    "seg:jumpstream 2nd|js chart team|9.3": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample 8|jiuwenzi|8.53": {
      "recommendation": 5,
      "tags": [
        "Segments"
      ]
    },
    "seg:jumpstream 1st|js chart team|8.43": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample 7|jiuwenzi|7.35": {
      "recommendation": 5,
      "tags": [
        "Segments"
      ]
    },
    "seg:sample 5|anxiety|5.3": {
      "recommendation": 0,
      "tags": [
        "Segments"
      ]
    }
  }
};
