// data/data-extra.js
// 谱面附加数据：与谱面文件本身无关、但需要在网站中展示/编辑的数据。
// 当前字段：recommendation（推荐度，1~5，默认 3）。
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
      "min": 1,
      "max": 5,
      "default": 3
    }
  },
  "songs": {
    "song:deathender|19": {
      "recommendation": 1
    },
    "song:of ambrosia|19": {
      "recommendation": 2
    },
    "song:lost requiem|18.8": {
      "recommendation": 2
    },
    "song:rocky buinne|18.8": {
      "recommendation": 3
    },
    "song:cirno's perfect math class (camellia's 999 remix)|18.6": {
      "recommendation": 1
    },
    "song:stalemate|18.6": {
      "recommendation": 2
    },
    "song:izumi 7983264359275436|18.4": {
      "recommendation": 4
    },
    "song:parallel universe shifter|18.4": {
      "recommendation": 4
    },
    "song:fullest adventure from the abyss to divine|18.2": {
      "recommendation": 3
    },
    "song:fallen symphony|18.1": {
      "recommendation": 3
    },
    "song:nhelv|18": {
      "recommendation": 4
    },
    "song:lost requiem|17.9": {
      "recommendation": 4
    },
    "song:blue army|17.8": {
      "recommendation": 3
    },
    "song:illusory truth|17.7": {
      "recommendation": 4
    },
    "song:hello (bpm) 2025|17.6767": {
      "recommendation": 2
    },
    "song:triumphal return|17.6": {
      "recommendation": 1
    },
    "song:finixe(cut)|17.5": {
      "recommendation": 1
    },
    "song:プラスチックマインド ~ alice in underground|17.5": {
      "recommendation": 4
    },
    "song:緑眼のジェラシー|17.5": {
      "recommendation": 1
    },
    "song:speedcore sonata|17.4": {
      "recommendation": 2
    },
    "song:quasar pulse ~iridescent ray of destruction~|17.3": {
      "recommendation": 1
    },
    "song:flamewall|17.2": {
      "recommendation": 4
    },
    "song:chimera dragons|17": {
      "recommendation": 3
    },
    "song:demon's roar|17": {
      "recommendation": 3
    },
    "song:onus rēgulus|17": {
      "recommendation": 3
    },
    "song:九皋|17": {
      "recommendation": 3
    },
    "song:sincerely, maya|16.9": {
      "recommendation": 4
    },
    "song:重霄 - the multitude of empyrean -|16.9": {
      "recommendation": 4
    },
    "song:靈|16.9": {
      "recommendation": 3
    },
    "song:fractured angel|16.8": {
      "recommendation": 3
    },
    "song:sphere|16.8": {
      "recommendation": 2
    },
    "song:breakcore革命前夜|16.7": {
      "recommendation": 2
    },
    "song:dynasty|16.7": {
      "recommendation": 3
    },
    "song:libraria|16.7": {
      "recommendation": 3
    },
    "song:angel dust(speed part)|16.6": {
      "recommendation": 1
    },
    "song:echoes of memoria|16.6": {
      "recommendation": 3
    },
    "song:end time(takehirotei \"final time\" remix)|16.6": {
      "recommendation": 3
    },
    "song:desultory signals|16.5": {
      "recommendation": 3
    },
    "song:go berzerk|16.5": {
      "recommendation": 5
    },
    "song:megalovania (camellia remix)|16.5": {
      "recommendation": 3
    },
    "song:operation:zenithfall|16.5": {
      "recommendation": 4
    },
    "song:villain virus|16.5": {
      "recommendation": 3
    },
    "song:goodrage|16.4": {
      "recommendation": 3
    },
    "song:the witch hunt|16.4": {
      "recommendation": 4
    },
    "song:through the fire and flames|16.4": {
      "recommendation": 4
    },
    "song:ピアノ練習曲第13番“幻惑”|16.4": {
      "recommendation": 1
    },
    "song:at the speed of light|16.3": {
      "recommendation": 4
    },
    "song:bounded quietude|16.3": {
      "recommendation": 3
    },
    "song:lorelei|16.3": {
      "recommendation": 4
    },
    "song:sidestep(cut)|16.3": {
      "recommendation": 3
    },
    "song:终の舞姫|16.3": {
      "recommendation": 3
    },
    "song:eviternity|16.2": {
      "recommendation": 4
    },
    "song:extreme fantasy|16.2": {
      "recommendation": 2
    },
    "song:hexalinks extreme|16.2": {
      "recommendation": 1
    },
    "song:200%mix东方カーニバル|16.2": {
      "recommendation": 2
    },
    "song:antineutrino witchcraft|16.1": {
      "recommendation": 4
    },
    "song:poppy|16.1": {
      "recommendation": 3
    },
    "song:gray heaven|16.1": {
      "recommendation": 5
    },
    "song:魔理沙に大変な役でハコにされました|16.1": {
      "recommendation": 3
    },
    "song:essence|16": {
      "recommendation": 2
    },
    "song:i(1.225x)|16": {
      "recommendation": 3
    },
    "song:ludicrous speed 1|16": {
      "recommendation": 3
    },
    "song:邪華|16": {
      "recommendation": 2
    },
    "song:breakcore革命前夜|15.9": {
      "recommendation": 3
    },
    "song:everlasting happiness|15.9": {
      "recommendation": 2
    },
    "song:plastic mind -kyouki no ningyousi-|15.9": {
      "recommendation": 1
    },
    "song:aegleseeker|15.8": {
      "recommendation": 3
    },
    "song:gregorius | symphony|15.8": {
      "recommendation": 3
    },
    "song:idol (imaginary reality remix)|15.8": {
      "recommendation": 3
    },
    "song:cervelle connection|15.7": {
      "recommendation": 2
    },
    "song:rose quartz(1.3×)|15.7": {
      "recommendation": 2
    },
    "song:fight against the past|15.6": {
      "recommendation": 3
    },
    "song:pedal to the metal|15.6": {
      "recommendation": 4
    },
    "song:volcanic|15.6": {
      "recommendation": 4
    },
    "song:everyday|15.5": {
      "recommendation": 3
    },
    "song:wander of thought|15.5": {
      "recommendation": 2
    },
    "song:ピアノ練習曲第13番“幻惑’|15.5": {
      "recommendation": 3
    },
    "song:do-or-die|15.4": {
      "recommendation": 4
    },
    "song:greeting into abysschaos|15.4": {
      "recommendation": 5
    },
    "song:化けの花|15.4": {
      "recommendation": 1
    },
    "song:axel f(take it to thhe floor)|15.3": {
      "recommendation": 2
    },
    "song:what's up? pop!|15.3": {
      "recommendation": 4
    },
    "song:コミュ着火fire!|15.3": {
      "recommendation": 3
    },
    "song:octagram ~第888次魔界大戰~|15.2": {
      "recommendation": 4
    },
    "song:passionfruit pantheon(apotheosis mix)|15.2": {
      "recommendation": 1
    },
    "song:蜘蛛の糸|15.2": {
      "recommendation": 4
    },
    "song:bounded quietude|15.1": {
      "recommendation": 3
    },
    "song:choke|15.1": {
      "recommendation": 4
    },
    "song:great fury of heaven|15": {
      "recommendation": 2
    },
    "song:b4ck 2 the 50urce|15": {
      "recommendation": 3
    },
    "song:c.s.q.n.|15": {
      "recommendation": 5
    },
    "song:哀煉獄歌|14.9": {
      "recommendation": 4
    },
    "song:angel dust|14.8": {
      "recommendation": 3
    },
    "song:contrasty angeles|14.8": {
      "recommendation": 2
    },
    "song:chaos-rybdis|14.8": {
      "recommendation": 3
    },
    "song:墜光の都市より|14.8": {
      "recommendation": 3
    },
    "song:crimson fighter|14.7": {
      "recommendation": 2
    },
    "song:sky is the limit|14.7": {
      "recommendation": 2
    },
    "song:unleashed world|14.7": {
      "recommendation": 3
    },
    "song:xhronoxapsulξ|14.7": {
      "recommendation": 2
    },
    "song:amnéhilesie|14.6": {
      "recommendation": 2
    },
    "song:aquaris 1.3x|14.6": {
      "recommendation": 3
    },
    "song:electric butterfly|14.6": {
      "recommendation": 1
    },
    "song:everlasting eternity|14.6": {
      "recommendation": 1
    },
    "song:lazurite|14.6": {
      "recommendation": 3
    },
    "song:taixoon|14.6": {
      "recommendation": 3
    },
    "song:towards the 300|14.6": {
      "recommendation": 4
    },
    "song:forgotten(1.13x)|14.5": {
      "recommendation": 4
    },
    "song:gravitational revert|14.5": {
      "recommendation": 4
    },
    "song:lapis|14.5": {
      "recommendation": 4
    },
    "song:la tierra de majestad|14.5": {
      "recommendation": 2
    },
    "song:perfect neglect|14.5": {
      "recommendation": 1
    },
    "song:stellaria|14.5": {
      "recommendation": 2
    },
    "song:青春のアーカイブ|14.5": {
      "recommendation": 4
    },
    "song:celestial axes|14.4": {
      "recommendation": 3
    },
    "song:raison d'être|14.4": {
      "recommendation": 3
    },
    "song:shiawase(vip)|14.4": {
      "recommendation": 4
    },
    "song:sphalerite|14.4": {
      "recommendation": 3
    },
    "song:boundless requiem|14.3": {
      "recommendation": 4
    },
    "song:deus judicium|14.3": {
      "recommendation": 4
    },
    "song:ginkyo seikai|14.3": {
      "recommendation": 3
    },
    "song:isla|14.3": {
      "recommendation": 2
    },
    "song:on and on!!|14.3": {
      "recommendation": 4
    },
    "song:true blue|14.3": {
      "recommendation": 3
    },
    "song:ultimate weapon|14.3": {
      "recommendation": 3
    },
    "song:⊿el finς origin|14.3": {
      "recommendation": 5
    },
    "song:animation warrior theme|14.2": {
      "recommendation": 2
    },
    "song:life garden|14.2": {
      "recommendation": 5
    },
    "song:selenadia|14.2": {
      "recommendation": 1
    },
    "song:steve's lava chicken (camellia remix)|14.2": {
      "recommendation": 4
    },
    "song:strelitzia|14.2": {
      "recommendation": 2
    },
    "song:multigenre smackdown|14.1": {
      "recommendation": 4
    },
    "song:panic attack in bed|14.1": {
      "recommendation": 3
    },
    "song:primordial complex|14.1": {
      "recommendation": 3
    },
    "song:世界界定定点点出出奇奇迹性性能能源源源不绝绝对对策|14.1": {
      "recommendation": 4
    },
    "song:secret boss|14": {
      "recommendation": 3
    },
    "song:that girl|14": {
      "recommendation": 3
    },
    "song:1konos|14": {
      "recommendation": 3
    },
    "song:far in the blue sky...|13.9": {
      "recommendation": 2
    },
    "song:chronostasis|13.9": {
      "recommendation": 4
    },
    "song:get dat|13.8": {
      "recommendation": 4
    },
    "song:kegare naki bara juuji|13.8": {
      "recommendation": 3
    },
    "song:please|13.8": {
      "recommendation": 3
    },
    "song:sister's noise(0.88x)|13.8": {
      "recommendation": 3
    },
    "song:stεganography|13.8": {
      "recommendation": 5
    },
    "song:apoplexy|13.7": {
      "recommendation": 4
    },
    "song:archidoxen|13.7": {
      "recommendation": 3
    },
    "song:a truth seeker - communication with utopia will be lost-|13.7": {
      "recommendation": 3
    },
    "song:cosmic diffusion (feat. srezcat & dj necojita) [felicette version]|13.7": {
      "recommendation": 3
    },
    "song:end time|13.7": {
      "recommendation": 3
    },
    "song:gratia|13.7": {
      "recommendation": 3
    },
    "song:he he he|13.7": {
      "recommendation": 2
    },
    "song:mario paint(0.84x)|13.7": {
      "recommendation": 1
    },
    "song:ひつぎとふたご(1.21x)|13.7": {
      "recommendation": 3
    },
    "song:鬼斬(kizan)|13.7": {
      "recommendation": 3
    },
    "song:eternal disaster(period)(at)|13.6": {
      "recommendation": 3
    },
    "song:extatic paranoid|13.6": {
      "recommendation": 1
    },
    "song:future dominators|13.6": {
      "recommendation": 3
    },
    "song:neuro-cloud-9|13.6": {
      "recommendation": 3
    },
    "song:world's first 16k base rolling clear|13.6": {
      "recommendation": 2
    },
    "song:ωωparts|13.6": {
      "recommendation": 3
    },
    "song:give it to dem(1.05×)|13.5": {
      "recommendation": 3
    },
    "song:global dj smackdown|13.5": {
      "recommendation": 4
    },
    "song:mv 5927|13.5": {
      "recommendation": 3
    },
    "song:qyoh -nine stars-|13.5": {
      "recommendation": 3
    },
    "song:rose quartz(1.1x)|13.5": {
      "recommendation": 4
    },
    "song:the world of periwinkle|13.5": {
      "recommendation": 5
    },
    "song:zenithalize|13.5": {
      "recommendation": 3
    },
    "song:戦歌「オルグラリヤ」|13.5": {
      "recommendation": 3
    },
    "song:aeroxea|13.4": {
      "recommendation": 3
    },
    "song:angel of darkness|13.4": {
      "recommendation": 3
    },
    "song:bone born bomb|13.4": {
      "recommendation": 3
    },
    "song:bookmaker(2d version)|13.4": {
      "recommendation": 3
    },
    "song:indomitable spirit [hommarju remix]|13.4": {
      "recommendation": 3
    },
    "song:qq|13.4": {
      "recommendation": 4
    },
    "song:synthesized fortress|13.4": {
      "recommendation": 2
    },
    "song:めめ(no sv)|13.4": {
      "recommendation": 3
    },
    "song:angel dust|13.3": {
      "recommendation": 3
    },
    "song:first:dreams|13.3": {
      "recommendation": 4
    },
    "song:it's over. but not for me.|13.3": {
      "recommendation": 3
    },
    "song:king atlantis|13.3": {
      "recommendation": 5
    },
    "song:lazurite|13.3": {
      "recommendation": 4
    },
    "song:metro|13.3": {
      "recommendation": 3
    },
    "song:opia|13.3": {
      "recommendation": 3
    },
    "song:the bridgeport run|13.3": {
      "recommendation": 3
    },
    "song:tokyo takedown|13.3": {
      "recommendation": 3
    },
    "song:angelic layer|13.2": {
      "recommendation": 3
    },
    "song:oracle|13.2": {
      "recommendation": 4
    },
    "song:code name : gamma|13.1": {
      "recommendation": 3
    },
    "song:healing vision ~angelic mix~(1.3x)|13.1": {
      "recommendation": 3
    },
    "song:rules of the chaos dilemma|13.1": {
      "recommendation": 4
    },
    "song:waking shadows(feat.eili)(plain edit)|13.1": {
      "recommendation": 3
    },
    "song:生命性シンドロウム|13.1": {
      "recommendation": 4
    },
    "song:雜踏、僕らの街|13.1": {
      "recommendation": 3
    },
    "song:brand new day|13": {
      "recommendation": 2
    },
    "song:chain of gravity|13": {
      "recommendation": 4
    },
    "song:edison(1.15*)|13": {
      "recommendation": 4
    },
    "song:isolation|13": {
      "recommendation": 4
    },
    "song:re:end of a dream|13": {
      "recommendation": 4
    },
    "song:folern|12.91": {
      "recommendation": 1
    },
    "song:dextroy|12.9": {
      "recommendation": 2
    },
    "song:massacre || 3rc4224m|12.9": {
      "recommendation": 4
    },
    "song:c://you nex-time|12.8": {
      "recommendation": 4
    },
    "song:lazorbeamz|12.8": {
      "recommendation": 3
    },
    "song:izumi 7983|12.8": {
      "recommendation": 4
    },
    "song:satan|12.8": {
      "recommendation": 1
    },
    "song:tell the truth|12.8": {
      "recommendation": 3
    },
    "song:whoa zone(1.1x)|12.8": {
      "recommendation": 1
    },
    "song:就是哪吒|12.8": {
      "recommendation": 2
    },
    "song:grin(1.1x)|12.7": {
      "recommendation": 4
    },
    "song:scorpion dance|12.7": {
      "recommendation": 2
    },
    "song:∦|12.7": {
      "recommendation": 2
    },
    "song:class memories|12.6": {
      "recommendation": 4
    },
    "song:fluctuate(2020 remaster)|12.6": {
      "recommendation": 3
    },
    "song:mvurbd|12.6": {
      "recommendation": 4
    },
    "song:petal|12.6": {
      "recommendation": 3
    },
    "song:sound chimera|12.6": {
      "recommendation": 2
    },
    "song:vvelcome!!|12.6": {
      "recommendation": 4
    },
    "song:watagashi rush|12.6": {
      "recommendation": 2
    },
    "song:追求 ~追いつめられて|12.6": {
      "recommendation": 1
    },
    "song:eden|12.5": {
      "recommendation": 4
    },
    "song:gray snow|12.5": {
      "recommendation": 4
    },
    "song:antineutrino witchcraft(0.8x)|12.5": {
      "recommendation": 4
    },
    "song:i|12.5": {
      "recommendation": 1
    },
    "song:laureate grimoire|12.5": {
      "recommendation": 4
    },
    "song:megameteor|12.5": {
      "recommendation": 3
    },
    "song:petales sur la brise|12.5": {
      "recommendation": 3
    },
    "song:大女優さん|12.5": {
      "recommendation": 3
    },
    "song:far in the blue sky...|12.4": {
      "recommendation": 5
    },
    "song:hello(bpm)2024|12.4": {
      "recommendation": 2
    },
    "song:towards the 300|12.4": {
      "recommendation": 5
    },
    "song:black mind|12.3": {
      "recommendation": 5
    },
    "song:drop|12.3": {
      "recommendation": 3
    },
    "song:end time|12.3": {
      "recommendation": 2
    },
    "song:lachryma《re:queen'm》|12.3": {
      "recommendation": 1
    },
    "song:zinnober|12.3": {
      "recommendation": 3
    },
    "song:+eraby+e connec+10n|12.3": {
      "recommendation": 2
    },
    "song:ソーシャルワンダーランド|12.3": {
      "recommendation": 3
    },
    "song:えいえんの ゆめを ください|12.3": {
      "recommendation": 3
    },
    "song:croix|12.2": {
      "recommendation": 4
    },
    "song:trip coffee|12.2": {
      "recommendation": 4
    },
    "song:私だけの魔法。|12.2": {
      "recommendation": 4
    },
    "song:catchit|12.1": {
      "recommendation": 3
    },
    "song:deadline chasers|12.1": {
      "recommendation": 5
    },
    "song:macro.wav|12.1": {
      "recommendation": 4
    },
    "song:rvp7vre|12.1": {
      "recommendation": 3
    },
    "song:selene-ui|12.1": {
      "recommendation": 5
    },
    "song:ひつぎとふたご|12.1": {
      "recommendation": 2
    },
    "song:scorpion dance|12.1": {
      "recommendation": 3
    },
    "song:sendan life|12": {
      "recommendation": 4
    },
    "song:エータ・ベータ・イータ|12": {
      "recommendation": 4
    },
    "song:turn the story|11.9": {
      "recommendation": 3
    },
    "song:unshakeble|11.9": {
      "recommendation": 3
    },
    "song:邪華|11.9": {
      "recommendation": 3
    },
    "song:テトリス|11.9": {
      "recommendation": 3
    },
    "song:テオ|11.9": {
      "recommendation": 5
    },
    "song:final moments|11.8": {
      "recommendation": 3
    },
    "song:sakazuki|11.8": {
      "recommendation": 3
    },
    "song:thermodynamix|11.8": {
      "recommendation": 5
    },
    "song:bring me back|11.7": {
      "recommendation": 3
    },
    "song:conflict(1.05x)|11.7": {
      "recommendation": 1
    },
    "song:echoes of memoria|11.7": {
      "recommendation": 5
    },
    "song:grin|11.7": {
      "recommendation": 5
    },
    "song:kingworld|11.7": {
      "recommendation": 2
    },
    "song:dantalion|11.6": {
      "recommendation": 2
    },
    "song:dusk|11.6": {
      "recommendation": 2
    },
    "song:finixe(ln)|11.6": {
      "recommendation": 3
    },
    "song:xl techno -more dance remix-|11.6": {
      "recommendation": 2
    },
    "song:buzz cutz|11.5": {
      "recommendation": 5
    },
    "song:end time(1.35x)|11.5": {
      "recommendation": 1
    },
    "song:little rabbit and deliverance|11.5": {
      "recommendation": 4
    },
    "song:sinkhole|11.5": {
      "recommendation": 3
    },
    "song:tearjerker|11.5": {
      "recommendation": 3
    },
    "song:twinkle winter|11.5": {
      "recommendation": 5
    },
    "song:whoa zone(1.1x)|11.5": {
      "recommendation": 2
    },
    "song:超絕技巧練習曲第一番「新世界」(1.15x)|11.5": {
      "recommendation": 2
    },
    "song:challenger|11.4": {
      "recommendation": 4
    },
    "song:class memories|11.4": {
      "recommendation": 3
    },
    "song:conflict|11.4": {
      "recommendation": 3
    },
    "song:go escape|11.4": {
      "recommendation": 3
    },
    "song:memoria|11.4": {
      "recommendation": 3
    },
    "song:scorpion dance|11.4": {
      "recommendation": 4
    },
    "song:星の器~star of andromeda|11.4": {
      "recommendation": 2
    },
    "song:air's gravity|11.3": {
      "recommendation": 3
    },
    "song:credits|11.3": {
      "recommendation": 4
    },
    "song:din don dan|11.3": {
      "recommendation": 4
    },
    "song:edison(1.15*)|11.3": {
      "recommendation": 4
    },
    "song:hyper-ultra-play!!!|11.3": {
      "recommendation": 4
    },
    "song:kikai shoujo gensou|11.3": {
      "recommendation": 3
    },
    "song:mantarave|11.3": {
      "recommendation": 4
    },
    "song:silence is golden, speech is golden|11.3": {
      "recommendation": 3
    },
    "song:supernova(1.5x)|11.3": {
      "recommendation": 3
    },
    "song:鼓動|11.3": {
      "recommendation": 3
    },
    "song:aaystic aaeteorite for 20mins|11.2": {
      "recommendation": 1
    },
    "song:åmara(大未来電脳)|11.2": {
      "recommendation": 3
    },
    "song:bad apple!! feat nomico|11.2": {
      "recommendation": 3
    },
    "song:blood intoxication|11.2": {
      "recommendation": 1
    },
    "song:last star in the universe|11.2": {
      "recommendation": 3
    },
    "song:the island of albatross -8bit style rmx-|11.2": {
      "recommendation": 3
    },
    "song:音速宇宙旅行|11.2": {
      "recommendation": 3
    },
    "song:felis|11.1": {
      "recommendation": 3
    },
    "song:heaven's fall|11.1": {
      "recommendation": 3
    },
    "song:infinity heaven|11.1": {
      "recommendation": 4
    },
    "song:felys -final remix-|11": {
      "recommendation": 3
    },
    "song:gold town|11": {
      "recommendation": 3
    },
    "song:luminaria|11": {
      "recommendation": 3
    },
    "song:on the fm|11": {
      "recommendation": 3
    },
    "song:sakazuki|11": {
      "recommendation": 5
    },
    "song:#1f1e33(0.9x)|11": {
      "recommendation": 3
    },
    "song:殺戮の真千年女王|11": {
      "recommendation": 3
    },
    "song:judge up↑ down↓|10.9": {
      "recommendation": 3
    },
    "song:icicle stinger|10.8": {
      "recommendation": 3
    },
    "song:えれくとりっく・えんじえう|10.8": {
      "recommendation": 3
    },
    "song:co5mic r4ilr0ad|10.7": {
      "recommendation": 3
    },
    "song:eternal white|10.7": {
      "recommendation": 5
    },
    "song:re:cyanotype -until the azure blossom-|10.7": {
      "recommendation": 3
    },
    "song:sus;apple|10.7": {
      "recommendation": 3
    },
    "song:tactical railroad|10.7": {
      "recommendation": 3
    },
    "song:totally tits|10.7": {
      "recommendation": 3
    },
    "song:v:vallenstein|10.7": {
      "recommendation": 3
    },
    "song:bunny extiction(at)|10.6": {
      "recommendation": 3
    },
    "song:giri the giri|10.6": {
      "recommendation": 3
    },
    "song:lazorbeamz|10.6": {
      "recommendation": 3
    },
    "song:ryuusei no bitforst(tv size)|10.6": {
      "recommendation": 3
    },
    "song:vicious [anti] heroism|10.6": {
      "recommendation": 3
    },
    "song:zenithalize|10.6": {
      "recommendation": 3
    },
    "song:フォビどうん・ピザ!|10.6": {
      "recommendation": 3
    },
    "song:healing vision ~angelic mix~|10.5": {
      "recommendation": 3
    },
    "song:hiensou|10.5": {
      "recommendation": 3
    },
    "song:micro.wav|10.5": {
      "recommendation": 3
    },
    "song:the daybreak will never come|10.5": {
      "recommendation": 4
    },
    "song:君をのせて(redalice remix)|10.5": {
      "recommendation": 3
    },
    "song:伊天珀凌|10.5": {
      "recommendation": 3
    },
    "song:black out|10.4": {
      "recommendation": 4
    },
    "song:smiling-swinging!!|10.4": {
      "recommendation": 3
    },
    "song:all☆nighter!|10.3": {
      "recommendation": 3
    },
    "song:broken|10.3": {
      "recommendation": 3
    },
    "song:jack out killer|10.3": {
      "recommendation": 3
    },
    "song:恋せよ乙女!|10.3": {
      "recommendation": 3
    },
    "song:astral ability|10.2": {
      "recommendation": 3
    },
    "song:glorious crown|10.2": {
      "recommendation": 3
    },
    "song:lightfall|10.2": {
      "recommendation": 3
    },
    "song:vicious heroism|10.2": {
      "recommendation": 3
    },
    "song:恋ひ恋う縁|10.2": {
      "recommendation": 3
    },
    "song:everlasting message|10.1": {
      "recommendation": 2
    },
    "song:another me|10": {
      "recommendation": 2
    },
    "song:l2 -reminiscence-|10": {
      "recommendation": 3
    },
    "song:幾年月|10": {
      "recommendation": 2
    },
    "song:crazy|9.8": {
      "recommendation": 3
    },
    "song:黎明スケッチブック|9.8": {
      "recommendation": 5
    },
    "song:fallen|9.7": {
      "recommendation": 4
    },
    "song:lapis|9.7": {
      "recommendation": 3
    },
    "song:nyan-nyan naughty night|9.7": {
      "recommendation": 2
    },
    "song:stellar-dream|9.7": {
      "recommendation": 3
    },
    "song:献花の番人|9.7": {
      "recommendation": 3
    },
    "song:最伟大的作品|9.7": {
      "recommendation": 5
    },
    "song:cross the finish line|9.6": {
      "recommendation": 2
    },
    "song:bpm = bpm + 1(extra+)|9.5": {
      "recommendation": 3
    },
    "song:bunny extinction(in)|9.5": {
      "recommendation": 3
    },
    "song:gate openerz|9.5": {
      "recommendation": 3
    },
    "song:裏表ラバ一ズ|9.5": {
      "recommendation": 3
    },
    "song:escape a cyber city|9.4": {
      "recommendation": 3
    },
    "song:embraced by the flame (cut)|9.3": {
      "recommendation": 4
    },
    "song:nemesis|9.2": {
      "recommendation": 3
    },
    "song:裏表ラバーズ|9.2": {
      "recommendation": 4
    },
    "song:3rd avenue|9.1": {
      "recommendation": 5
    },
    "song:愛して愛して愛して|9.1": {
      "recommendation": 3
    },
    "song:chrono diver -pendulums-|9": {
      "recommendation": 3
    },
    "song:cold planet|9": {
      "recommendation": 4
    },
    "song:deepsea moonlight|9": {
      "recommendation": 3
    },
    "song:fairy stage|9": {
      "recommendation": 3
    },
    "song:田中|9": {
      "recommendation": 1
    },
    "song:<3|9": {
      "recommendation": 3
    },
    "song:snow veil-少女と兽の森-|8.7": {
      "recommendation": 5
    },
    "song:エータ・ベータ・イータ|8.6": {
      "recommendation": 3
    },
    "song:better graphic animation|8.5": {
      "recommendation": 3
    },
    "song:blondie revenge tragedy|8.5": {
      "recommendation": 3
    },
    "song:final phase|8.5": {
      "recommendation": 3
    },
    "song:liftoff|8.5": {
      "recommendation": 4
    },
    "song:memoria|8.5": {
      "recommendation": 3
    },
    "song:nacl|8.5": {
      "recommendation": 3
    },
    "song:nulctrl|8.5": {
      "recommendation": 3
    },
    "song:phosphophyllite|8.5": {
      "recommendation": 4
    },
    "song:positive dance time|8.5": {
      "recommendation": 3
    },
    "song:disperagioia|8.3": {
      "recommendation": 3
    },
    "song:hazard|8.2": {
      "recommendation": 3
    },
    "song:limen|8": {
      "recommendation": 4
    },
    "song:lost civilization|8": {
      "recommendation": 2
    },
    "song:croatian rhapsody|7.9": {
      "recommendation": 3
    },
    "song:drink|7.9": {
      "recommendation": 3
    },
    "song:valsqotch|7.8": {
      "recommendation": 3
    },
    "song:viyella's tears|7.7": {
      "recommendation": 3
    },
    "song:クモヒトデのうまる砂の上で|7.6": {
      "recommendation": 3
    },
    "song:black out|7.5": {
      "recommendation": 5
    },
    "song:contrapasso -paradiso-|7.5": {
      "recommendation": 3
    },
    "song:magenta potion|7.5": {
      "recommendation": 4
    },
    "song:startail|7.5": {
      "recommendation": 3
    },
    "song:tell your world|7.5": {
      "recommendation": 3
    },
    "song:towards the 300|7.5": {
      "recommendation": 5
    },
    "song:白金ディスコ|7.5": {
      "recommendation": 3
    },
    "song:素顔でkiss me|7.5": {
      "recommendation": 3
    },
    "song:eureka|7.2": {
      "recommendation": 3
    },
    "song:ischezayu|7.2": {
      "recommendation": 3
    },
    "song:bad apple!! (cut)|7.1": {
      "recommendation": 3
    },
    "song:emptiness|7.1": {
      "recommendation": 3
    },
    "song:son of sun|6.8": {
      "recommendation": 4
    },
    "song:t氏の話を信じるな|6.8": {
      "recommendation": 3
    },
    "song:運命論|6.8": {
      "recommendation": 2
    },
    "song:christmas slop|6.6": {
      "recommendation": 3
    },
    "song:say bay|6.6": {
      "recommendation": 3
    },
    "song:エンドマークに希望と涙を添えて|6.5": {
      "recommendation": 3
    },
    "song:snow veil -少女と獣の森-|6.5": {
      "recommendation": 4
    },
    "song:愛の残滓|6.5": {
      "recommendation": 3
    },
    "song:ニューダーリン|6.5": {
      "recommendation": 3
    },
    "song:可愛くてごめん|6.4": {
      "recommendation": 3
    },
    "song:rtrt|6.4": {
      "recommendation": 3
    },
    "song:final step!|6": {
      "recommendation": 4
    },
    "song:it's snow time|6": {
      "recommendation": 3
    },
    "song:裏表ラバーズ|6": {
      "recommendation": 3
    },
    "song:epliogue|5.9": {
      "recommendation": 3
    },
    "song:fragrance|5.5": {
      "recommendation": 4
    },
    "song:life|4.8": {
      "recommendation": 3
    },
    "song:class memories|4.5": {
      "recommendation": 5
    },
    "song:再生|4.5": {
      "recommendation": 5
    },
    "song:bunny extinction(ez)|4": {
      "recommendation": 3
    },
    "song:愛歌「ネグラドルナ」|3": {
      "recommendation": 3
    },
    "song:after pandora|1": {
      "recommendation": 4
    }
  },
  "segments": {
    "seg:天使尘 ζ|iblcya|19.5": {
      "recommendation": 1
    },
    "seg:η|iblcya|17.69": {
      "recommendation": 1
    },
    "seg:origin(原初)|龙龙龙龙龙龙/iblcya/team frog|16.7": {
      "recommendation": 1
    },
    "seg:ζ|iblcya|16.6": {
      "recommendation": 3
    },
    "seg:旧sample ζ|jiuwenzi|16.5": {
      "recommendation": 2
    },
    "seg:rm 2nd|芝羽|16.4": {
      "recommendation": 3
    },
    "seg:sample ζ|jiuwenzi|16.3": {
      "recommendation": 4
    },
    "seg:challenge|iblcya|16.05": {
      "recommendation": 4
    },
    "seg:花海迷途|noname|15.95": {
      "recommendation": 3
    },
    "seg:ε|iblcya|15.8": {
      "recommendation": 4
    },
    "seg:gt extra|tec109|15.75": {
      "recommendation": 4
    },
    "seg:sample εv1.1|jiuwenzi|15.27": {
      "recommendation": 3
    },
    "seg:rw extra|jiuwenzi|15": {
      "recommendation": 3
    },
    "seg:神 zenith|tec109|14.8": {
      "recommendation": 1
    },
    "seg:sample δ|jiuwenzi|14.7": {
      "recommendation": 3
    },
    "seg:donk δ|jiuwenzi|14.48": {
      "recommendation": 3
    },
    "seg:地心游记|noname|14.45": {
      "recommendation": 3
    },
    "seg:ft viii|尾焰|14.3": {
      "recommendation": 3
    },
    "seg:δ plus|qwpp|14.05": {
      "recommendation": 3
    },
    "seg:sample δ|尾焰|14.02": {
      "recommendation": 3
    },
    "seg:δ|iblcya|14": {
      "recommendation": 2
    },
    "seg:γ|iblcya|13.61": {
      "recommendation": 2
    },
    "seg:test|noname|13.45": {
      "recommendation": 2
    },
    "seg:simple gamma|deb1run_|13.4": {
      "recommendation": 4
    },
    "seg:sample γ|jiuwenzi|13.35": {
      "recommendation": 3
    },
    "seg:gt regular|tec109|13.3": {
      "recommendation": 5
    },
    "seg:gd|尾焰|13": {
      "recommendation": 2
    },
    "seg:destend ex|anxiety/jiuwenzi/nksv|12.7": {
      "recommendation": 2
    },
    "seg:β|iblcya|12.38": {
      "recommendation": 1
    },
    "seg:sample β|jiuwenzi|12.25": {
      "recommendation": 4
    },
    "seg:rm 1st|芝羽|12.2": {
      "recommendation": 1
    },
    "seg:rebrith|尾焰|12": {
      "recommendation": 3
    },
    "seg:simple alpha|mootles|11.99": {
      "recommendation": 3
    },
    "seg:α v1|iblcya|11.51": {
      "recommendation": 1
    },
    "seg:α v1.5|iblcya|11.4": {
      "recommendation": 2
    },
    "seg:jumpstream 4th|js chart team|11.2": {
      "recommendation": 3
    },
    "seg:朝颜樱夜花火愿|anxiety|11.1": {
      "recommendation": 3
    },
    "seg:sample α|jiuwenzi|11.03": {
      "recommendation": 5
    },
    "seg:destend|crcraosy/tec109/jiuwenzi/anxiety|10.68": {
      "recommendation": 3
    },
    "seg:sifeng|moutao|10.4": {
      "recommendation": 1
    },
    "seg:yuzu|861168|10.3": {
      "recommendation": 3
    },
    "seg:jumpstream 3rd|js chart team|10.25": {
      "recommendation": 3
    },
    "seg:10|iblcya|10.05": {
      "recommendation": 2
    },
    "seg:sample 9|jiuwenzi|9.58": {
      "recommendation": 5
    },
    "seg:9|iblcya|9.4": {
      "recommendation": 2
    },
    "seg:jumpstream 2nd|js chart team|9.3": {
      "recommendation": 3
    },
    "seg:sample 8|jiuwenzi|8.53": {
      "recommendation": 5
    },
    "seg:jumpstream 1st|js chart team|8.43": {
      "recommendation": 3
    },
    "seg:sample 7|jiuwenzi|7.35": {
      "recommendation": 5
    },
    "seg:sample 5|anxiety|5.3": {
      "recommendation": 3
    }
  }
};
