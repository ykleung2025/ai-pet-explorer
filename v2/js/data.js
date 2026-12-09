/* =========================================================
   AI 萌寵探險站 v2 —— 廣東話第一身互動內容與題庫
   實物動物：1. 魚魚（斑馬魚、米奇魚、鼠魚）  2. 豹紋守宮
   ========================================================= */

window.PET_DATA = (() => {
  'use strict';

  const STICKER_PATH = {
    fish: (name) => `./assets/stickers/fish/${name}.png`,
    zebrafish: (name) => `./assets/stickers/fish/${name}.png`,
    mickey: (name) => `./assets/stickers/mickey/${name}.png`,
    cory: (name) => `./assets/stickers/cory/${name}.png`,
    gecko: (name) => `./assets/stickers/gecko/${name}.png`
  };

  const FISH_EXPR_MAP = {
    shock: 'fire',
    hide: 'cave',
    sing: 'happy',
    castle: 'cave'
  };

  const ZEBRA_EXPR_MAP = {
    cave: 'hide',
    fire: 'angry',
    warm: 'happy',
    hug: 'love',
    glass: 'front',
    tail: 'fast',
    dig: 'sleep',
    cheer: 'happy',
    sparkle: 'happy'
  };

  function getStickerSrc(group, expr) {
    const g = group || 'fish';
    const e = expr || 'hi';
    if (g === 'mickey' || g === 'cory') {
      const mapped = FISH_EXPR_MAP[e] || e;
      return STICKER_PATH[g](mapped);
    }
    if (g === 'fish' || g === 'zebrafish') {
      const mapped = ZEBRA_EXPR_MAP[e] || e;
      return STICKER_PATH.fish(mapped);
    }
    return STICKER_PATH.gecko(e);
  }

  /* -------------------- 1. 課室熱身：愛護動物小守則 -------------------- */
  const INTRO_QUESTIONS = [
    {
      id: 'rule-quiet',
      speaker: '🐠 魚魚 & 🦎 守宮歡迎你嚟到課室：',
      question:
        '「歡迎嚟到課室！小朋友準備好觀察我哋小動物未呀？開始之前要學一啲禮儀先——近距離睇我哋嗰陣，點做先最乖呀？」',
      fishIdle: 'curious',
      geckoIdle: 'curious',
      options: [
        {
          id: 'quiet',
          icon: '🤫',
          label: '輕聲講嘢、用眼睇，唔拍打玻璃',
          correct: true,
          fishReact: 'happy',
          geckoReact: 'happy',
          feedback: '🎉 答啱晒！你咁溫柔唔拍玻璃，我哋就唔會嚇親，仲會游過嚟同你打招呼添！'
        },
        {
          id: 'knock',
          icon: '👊',
          label: '大聲叫佢哋、大力拍打玻璃箱',
          correct: false,
          fishReact: 'shock',
          geckoReact: 'angry',
          feedback: '😱 哎呀！拍玻璃會好大聲嚇親魚魚同守宮㗎！試下揀另一個溫柔啲嘅方法啦～'
        }
      ]
    },
    {
      id: 'rule-flash',
      speaker: '🦎 豹紋守宮眨眨眼問你：',
      question: '「如果想同我哋影靚相留念，相機可唔可以開好光嘅『閃光燈』呀？」',
      fishIdle: 'hi',
      geckoIdle: 'peek',
      options: [
        {
          id: 'flash-on',
          icon: '⚡',
          label: '開最大嘅閃光燈照住佢哋影相',
          correct: false,
          fishReact: 'sad',
          geckoReact: 'fire',
          feedback: '🙈 閃光燈太刺眼啦！會令我哋隻眼好唔舒服㗎～快啲再試下揀另一個答案！'
        },
        {
          id: 'flash-off',
          icon: '📷',
          label: '熄咗閃光燈，輕輕影靚相',
          correct: true,
          fishReact: 'cool',
          geckoReact: 'cool',
          feedback: '🌟 好叻呀！熄咗閃光燈我哋隻眼最舒服，即刻擺個最型甫士畀你影相！'
        }
      ]
    }
  ];

  /* -------------------- 2. 兩大動物探索站 -------------------- */
  const STATIONS = {
    fish: {
      id: 'fish',
      name: '魚魚探索站',
      speciesLine: '斑馬魚・米奇魚・鼠魚',
      speakerName: '🐠 課室魚魚小隊！',
      realPhoto: './assets/fish.jpg',
      realPhotoCaption:
        '課室魚缸入面住咗活潑嘅斑馬魚、尾巴有黑色米奇圖案嘅米奇魚，同埋喺缸底執食碎嘅鼠魚！',
      defaultSticker: 'hi',
      observeStampId: 'fish-observe',
      feedStampId: 'fish-feed',
      observeStampTitle: '獲得「魚魚觀察印仔」！',
      observeStampDesc: '你雙眼好精靈呀！已經係專業嘅魚魚小小紀錄員喇！',
      observeStampSticker: 'cool',
      feedStampTitle: '獲得「魚魚餵食印仔」！',
      feedStampDesc: '魚魚小隊食到飽飽好開心！多謝你呢位滿分小飼養員！',
      feedStampSticker: 'happy',
      welcomeChooseFish:
        '哈囉小偵探！課室魚缸住咗斑馬魚、米奇魚同鼠魚！快啲望下真魚缸，你最先見到邊一種魚呀？揀一種嚟觀察就得㗎啦！',
      welcomeFeed:
        '游水游到好肚餓呀！快啲喺下面揀啱我哋食嘅食物餵我，餵啱 2 次就送你「魚魚餵食印仔」喔！',
      welcomeChat:
        '你想知多啲我哋斑馬魚、米奇魚同鼠魚嘅小秘密嗎？點下面嘅問題掣，我就即刻答你！',

      speciesOrder: ['zebrafish', 'mickey', 'cory'],
      species: {
        zebrafish: {
          id: 'zebrafish',
          name: '斑馬魚',
          emoji: '🐟',
          stickerGroup: 'fish',
          clue: '身上有一條條藍白間條，游得好快',
          speakerName: '🐟 我係斑馬魚！',
          observeWelcome:
            '哈囉！你搵到我「斑馬魚」啦！快啲望下真魚缸，話我知我哋做緊咩或者身上有咩特別呀？',
          observeGuide:
            '你揀咗觀察【斑馬魚】！點一下你喺魚缸見到嘅畫面（揀 1 個就拎到印仔，全部都啱㗎～）',
          observeOptions: [
            {
              id: 'zf-fast',
              title: '游得好快、一齊追來追去！',
              sub: '成群結隊好有活力',
              sticker: 'fast',
              bubble: '咻咻咻～係我呀！我游水真係好似小賽車咁快㗎！',
              fact: '【斑馬魚冷知識】斑馬魚天生鍾意成群結隊快速游水，佢哋仲曾經乘搭太空船上太空站做科學實驗添！'
            },
            {
              id: 'zf-stripe',
              title: '身上有藍白色間條！',
              sub: '好似小斑馬嘅花紋',
              sticker: 'front',
              bubble: '係咪好似馬路斑馬線呢？呢啲藍白間條就係我個名嘅由來啦！',
              fact: '【斑馬魚冷知識】斑馬魚由頭到尾都有清晰嘅深藍色同銀白色間條，遠睇好似草地上嘅小斑馬，所以叫「斑馬魚」！'
            },
            {
              id: 'zf-top',
              title: '喺水上面／中間游嚟游去！',
              sub: '周圍巡邏搵嘢食',
              sticker: 'jump',
              bubble: '我最鍾意喺魚缸中上層游嚟游去，睇下邊個小朋友咁乖望緊我！',
              fact: '【斑馬魚冷知識】斑馬魚好活潑好奇，平時大多數喺水中層同上層游動，一見到有魚糧飄落嚟就會第一時間衝上去食！'
            },
            {
              id: 'zf-hide',
              title: '匿喺水草或者城堡裝飾附近！',
              sub: '同我哋玩緊捉迷藏',
              sticker: 'hide',
              bubble: '嘻嘻，估唔到咁都被你搵到！水草同城堡係我哋嘅秘密基地嚟㗎！',
              fact: '【斑馬魚冷知識】水草唔單止可以幫魚魚遮陰同玩捉迷藏，仲可以喺有光嘅時候放出氧氣，令魚缸嘅水更清新舒服！'
            }
          ]
        },

        mickey: {
          id: 'mickey',
          name: '米奇魚',
          emoji: '🐠',
          stickerGroup: 'mickey',
          clue: '橙紅色，尾巴有黑色「米奇頭」',
          speakerName: '🐠 我係米奇魚！',
          observeWelcome:
            '哈囉！你搵到我「米奇魚」啦！快啲望真啲我條尾同我做緊咩，搵唔搵到我嘅秘密圖案呀？',
          observeGuide:
            '你揀咗觀察【米奇魚】！點一下你喺魚缸見到嘅畫面（揀 1 個就拎到印仔，全部都啱㗎～）',
          observeOptions: [
            {
              id: 'mk-tail',
              title: '搵到尾巴上面嘅黑色「米奇頭」！',
              sub: '三個圓點砌成卡通米奇',
              sticker: 'tail',
              bubble: '哇～你真係好眼力！我條尾上面天生印住個可愛嘅「米奇老鼠頭」㗎！',
              fact: '【米奇魚冷知識】米奇魚嘅尾鰭前面有三個黑色圓斑，一大兩細剛好拼成好似卡通米奇老鼠頭嘅形狀，所以大家都叫佢「米奇魚」！'
            },
            {
              id: 'mk-color',
              title: '橙橙紅紅好鮮豔，游得好優雅！',
              sub: '好似小太陽咁搶眼',
              sticker: 'cheer',
              bubble: '多謝讚我靚呀！我著住橙紅色靚衫喺魚缸散步，係咪好易搵到我呢？',
              fact: '【米奇魚冷知識】米奇魚性格非常溫馴友善，鮮豔嘅橙紅色身體令佢哋喺綠色水草入面特別搶眼，好適合做小朋友嘅好朋友！'
            },
            {
              id: 'mk-plant',
              title: '匿喺水草後面玩捉迷藏！',
              sub: '喺綠葉中間穿來穿去',
              sticker: 'plant',
              bubble: '嘿嘿～我好鍾意喺水草中間穿來穿去，有時仲會咬下水草上面嘅小青苔！',
              fact: '【米奇魚冷知識】米奇魚除咗食魚糧，仲會幫手啄食水草葉上面嘅微小藻類，係魚缸入面嘅溫柔小園丁！'
            },
            {
              id: 'mk-glass',
              title: '游埋玻璃旁邊望住我哋！',
              sub: '好似好奇咁打招呼',
              sticker: 'glass',
              bubble: '哈囉小偵探！因為你無拍玻璃好溫柔，我特登游埋玻璃邊同你 say hi 呀！',
              fact: '【米奇魚冷知識】米奇魚天生好奇心好強，只要現場安靜唔拍玻璃，佢哋經常會游近魚缸正面望住小朋友！'
            }
          ]
        },

        cory: {
          id: 'cory',
          name: '鼠魚',
          emoji: '🧹',
          stickerGroup: 'cory',
          clue: '嘴邊有小鬍鬚，鍾意喺缸底游',
          speakerName: '🧹 我係鼠魚！',
          observeWelcome:
            '哈囉！你喺魚缸最下面搵到我「鼠魚」啦！快啲留意下我個嘴仔同我喺缸底做緊咩呀？',
          observeGuide:
            '你揀咗觀察【鼠魚】！點一下你喺魚缸底見到嘅畫面（揀 1 個就拎到印仔，全部都啱㗎～）',
          observeOptions: [
            {
              id: 'cr-whiskers',
              title: '嘴邊有可愛嘅小小「鬍鬚」！',
              sub: '好似小貓鬚咁郁下郁下',
              sticker: 'front',
              bubble: '嘻嘻，呢對係我嘅「探測雷達小鬍鬚」，幫我喺沙石度搵好味嘅食物碎！',
              fact: '【鼠魚冷知識】鼠魚嘴邊生有靈敏嘅「觸鬚」，就好似戴咗感應器一樣，就算食物跌落沙石縫入面都搵到！'
            },
            {
              id: 'cr-dig',
              title: '貼住魚缸底喺沙石度執食碎！',
              sub: '最勤力嘅魚缸小吸塵機',
              sticker: 'dig',
              bubble: '沙沙沙～我每日都會喺缸底勤力幫大家執返沉落嚟嘅食物，令魚缸乾乾淨淨！',
              fact: '【鼠魚冷知識】鼠魚長期喺魚缸最底層活動，專門清理其他魚魚食剩沉落底嘅糧食碎，係魚缸最勤力嘅「小小吸塵機」喔！'
            },
            {
              id: 'cr-cave',
              title: '匿喺山洞／石頭下面唞涼！',
              sub: '靜靜地休息發下呆',
              sticker: 'cave',
              bubble: '呼～做完清潔小幫手，喺石頭山洞下面休息一陣最舒服呀！',
              fact: '【鼠魚冷知識】鼠魚鍾意三五成群排埋一齊喺遮陰嘅石頭或裝飾旁邊休息，見到佢哋齊齊企喺度好似開緊秘密會議咁可愛！'
            },
            {
              id: 'cr-dash',
              title: '突然衝上水面再游返落底！',
              sub: '咻一聲上去抖啖氣',
              sticker: 'jump',
              bubble: '咻！被你見到我嘅「秘密絕招」添！我有時會衝上去吸一啖新鮮空氣再潛返落底！',
              fact: '【鼠魚冷知識】鼠魚除咗用魚鰓呼吸，間中仲會好似小火箭咁衝上水面吸一啖空氣，呢個係鼠魚家族獨有嘅特別本領！'
            }
          ]
        }
      },

      foods: [
        {
          id: 'flakes',
          emoji: '🥣',
          name: '魚糧薄片',
          correct: true,
          sticker: 'eat',
          happySticker: 'happy',
          reply: '嘩～香噴噴嘅魚糧薄片呀！我同斑馬魚、米奇魚即刻游上水面食飯，好好味呀，多謝你！'
        },
        {
          id: 'shrimp',
          emoji: '🦐',
          name: '豐年蝦／紅蟲',
          correct: true,
          sticker: 'eat',
          happySticker: 'love',
          reply: '哇！係營養豐富嘅豐年蝦呀！食完我哋成隊魚魚都精神爽利，游得仲快！'
        },
        {
          id: 'wafer',
          emoji: '🌿',
          name: '沉底飼料',
          correct: true,
          sticker: 'plant',
          happySticker: 'happy',
          reply: '你好細心呀！沉底飼料慢慢跌落魚缸底，啱晒鼠魚好朋友喺下面慢慢歎！'
        },
        {
          id: 'chocolate',
          emoji: '🍫',
          name: '朱古力',
          correct: false,
          sticker: 'shock',
          reply: '哎呀唔得呀！朱古力又甜又會溶喺水度整污糟魚缸，我哋魚魚食咗會肚痛㗎！'
        },
        {
          id: 'chips',
          emoji: '🍟',
          name: '香脆薯片',
          correct: false,
          sticker: 'sad',
          reply: '嗚嗚～薯片又油又鹹，落咗水會令我哋呼吸唔到㗎！薯片留返畀人類食啦～'
        },
        {
          id: 'icecream',
          emoji: '🍦',
          name: '凍冰冰雪糕',
          correct: false,
          sticker: 'angry',
          reply: '好凍呀打冷震！雪糕有奶又有糖，仲會整凍魚缸水，我哋食唔到雪糕㗎！'
        }
      ],

      chatPresets: [
        {
          id: 'diff',
          icon: '🌈',
          question: '斑馬魚、米奇魚同鼠魚點分呀？',
          sticker: 'front',
          answer:
            '好易分㗎！「斑馬魚」身上有一條條藍白間條游得超快；「米奇魚」橙橙紅紅，條尾有個黑色米奇頭；「鼠魚」有小鬍鬚，鍾意留喺魚缸底做吸塵機！'
        },
        {
          id: 'mickey-name',
          icon: '🎀',
          question: '點解米奇魚叫「米奇魚」呀？',
          stickerGroup: 'mickey',
          sticker: 'tail',
          speakerName: '🐠 我係米奇魚！',
          answer:
            '你睇清楚我條尾巴吖！我尾鰭前面有三個黑色圓點，一大兩細刚好拼成好似卡通「米奇老鼠頭」咁嘅圖案，係咪好得意呢？'
        },
        {
          id: 'space',
          icon: '🚀',
          question: '聽講斑馬魚真係上過太空？',
          stickerGroup: 'fish',
          sticker: 'cool',
          speakerName: '🐟 我係斑馬魚！',
          answer:
            '係真㗎！型唔型先？因為我哋細細條又好健康，科學家叔叔阿姨曾經帶我哋坐太空船上太空站做科學實驗，我係太空小勇士嚟㗎！'
        },
        {
          id: 'cory',
          icon: '🧹',
          question: '點解鼠魚成日留喺缸底仲有鬍鬚？',
          stickerGroup: 'cory',
          sticker: 'dig',
          speakerName: '🧹 我係鼠魚！',
          answer:
            '因為我係魚缸嘅清潔小幫手！我嘴邊嘅小鬍鬚就好似探測器，專門喺沙石度搵返沉落底嘅魚糧，唔會浪費食物！'
        },
        {
          id: 'sleep',
          icon: '😴',
          question: '魚魚夜晚點樣瞓覺㗎？',
          sticker: 'sleep',
          answer:
            '我哋魚魚係無眼皮㗎，所以瞓覺嗰陣隻眼仲係擘大㗎！不過我哋會停喺水草或者石頭附近唔點郁，靜靜地發甜夢～'
        }
      ]
    },

    gecko: {
      id: 'gecko',
      name: '守宮探索站',
      speciesLine: '微笑小精靈・豹紋守宮',
      speakerName: '🦎 我係微笑小精靈豹紋守宮！',
      realPhoto: './assets/gecko.jpg',
      realPhotoCaption: '課室暖暖生態箱入面住住性格溫馴、嘴角成日笑咪咪嘅豹紋守宮！',
      defaultSticker: 'hi',
      observeStampId: 'gecko-observe',
      feedStampId: 'gecko-feed',
      observeStampTitle: '獲得「守宮觀察印仔」！',
      observeStampDesc: '你觀察得超細心呀！已經解鎖守宮嘅小秘密喇！',
      observeStampSticker: 'cool',
      feedStampTitle: '獲得「守宮餵食印仔」！',
      feedStampDesc: '咬咬咬～我食到肥嘟嘟好滿足呀！你係最棒嘅小飼養員！',
      feedStampSticker: 'happy',
      welcomeObserve:
        '哈囉小偵探！我係成日笑咪咪嘅豹紋守宮！快啲輕輕望下課室個生態箱，你搵唔搵到我喺邊度、條尾係點樣㗎？',
      welcomeFeed:
        '我個肚仔咕咕叫喇！快啲喺下面揀啱我食嘅健康大餐，餵啱 2 次就蓋「守宮餵食印仔」畀你喔！',
      welcomeChat:
        '小朋友對我有無好奇嘅問題呀？點一下下面嘅大按鈕，等我親口話你知我嘅秘密！',
      observeGuide: '快啲輕輕望下課室真實守宮箱，點一下你觀察到嘅畫面！（全部答案都會獲讚賞㗎～）',

      observeOptions: [
        {
          id: 'gecko-cave',
          title: '匿喺山洞／屋仔入面！',
          sub: '靜靜地喺裡面唞緊涼',
          sticker: 'cave',
          bubble: '嘿嘿，畀你喺山洞口發現咗我！裡面暗暗哋好有安全感呀～',
          fact: '【守宮冷知識】豹紋守宮係黃昏同夜晚先最精神嘅小精靈，日頭好鍾意躲喺山洞屋仔入面休息，保護自己唔會曬親！'
        },
        {
          id: 'gecko-tail',
          title: '見到肥嘟嘟嘅波點尾巴！',
          sub: '一條脹卜卜、有花紋嘅大尾',
          sticker: 'tail',
          bubble: '你留意到我條靚靚大尾巴呀？呢條係我最自豪嘅「秘密法寶」嚟㗎！',
          fact: '【守宮冷知識】豹紋守宮條肥嘟嘟嘅尾巴裝滿咗營養同脂肪，好似隨身背囊「小飯盒」，代表佢食得好健康好飽足喔！'
        },
        {
          id: 'gecko-sleep',
          title: '合埋眼暖笠笠瞓緊覺！',
          sub: '趴喺度好舒服咁休息',
          sticker: 'sleep',
          bubble: '呼～暖笠笠好舒服呀！唔好意思呀，我啱啱喺度瞓緊美容覺～',
          fact: '【守宮冷知識】大多數壁虎都無眼皮，但豹紋守宮好特別——佢哋有真正嘅眼皮，可以好似小朋友咁合埋眼瞓覺同眨眼睛㗎！'
        },
        {
          id: 'gecko-walk',
          title: '行出嚟爬石頭／望住我哋！',
          sub: '笑咪咪周圍散步探險',
          sticker: 'climb',
          bubble: '哈囉！我聽到你遵守守則輕聲講嘢，所以特登行出嚟同你 say hi 呀！',
          fact: '【守宮冷知識】豹紋守宮嘅嘴角天生微微向上彎，所以無論幾時望住佢，都好似成日對住你笑咪咪咁，性格非常溫馴！'
        }
      ],

      foods: [
        {
          id: 'mealworm',
          emoji: '🪱',
          name: '肥美麵包蟲',
          correct: true,
          sticker: 'eat',
          happySticker: 'happy',
          reply: '哇！係我最愛嘅麵包蟲呀！睇我伸出粉紅小舌仔一啖咬住，脆卜卜超好味！'
        },
        {
          id: 'cricket',
          emoji: '🦗',
          name: '活力小蟋蟀',
          correct: true,
          sticker: 'eat',
          happySticker: 'love',
          reply: '太正啦！小蟋蟀有好多蛋白質，幫我長大仲令我條尾巴保持肥嘟嘟！'
        },
        {
          id: 'water',
          emoji: '💧',
          name: '乾淨清水',
          correct: true,
          sticker: 'warm',
          happySticker: 'happy',
          reply: '舔舔舔～飲啖乾淨清水最解渴！保持水份充足，我蛻皮嗰陣都會更順利！'
        },
        {
          id: 'chocolate',
          emoji: '🍫',
          name: '朱古力',
          correct: false,
          sticker: 'sad',
          reply: '嗚嗚唔好呀！我係食昆蟲嘅守宮，朱古力太甜啦，我個細肚仔消化唔到㗎！'
        },
        {
          id: 'chips',
          emoji: '🍟',
          name: '香脆薯片',
          correct: false,
          sticker: 'fire',
          reply: '好鹹好熱氣呀！食咗人類嘅零食薯片，我會口渴到好似想噴火咁㗎！'
        },
        {
          id: 'icecream',
          emoji: '🍦',
          name: '凍冰冰雪糕',
          correct: false,
          sticker: 'angry',
          reply: '唔得唔得！我係鍾意暖笠笠嘅小精靈，食凍冰冰嘅雪糕我會凍親肚痛㗎！'
        }
      ],

      chatPresets: [
        {
          id: 'tail',
          icon: '💛',
          question: '點解你條尾咁肥嘟嘟呀？',
          sticker: 'tail',
          answer: '哈哈！因為我將平時食落肚嘅營養都儲晒喺尾巴入面！條尾越肥嘟嘟，就代表我越健康、平時食得越飽喔！'
        },
        {
          id: 'smile',
          icon: '😊',
          question: '你係咪成日都笑咪咪？',
          sticker: 'hi',
          answer: '係呀！我天生嘴角向上彎，無論開心定發緊呆都好似笑緊咁！見到小朋友咁有禮貌，我仲開心到笑得更大力！'
        },
        {
          id: 'warm',
          icon: '☀️',
          question: '你最鍾意住喺幾暖嘅地方？',
          sticker: 'warm',
          answer: '我原本嘅老家喺暖笠笠嘅乾燥草地同沙漠邊緣，所以我最鍾意生態箱暖暖哋，趴喺暖墊上面曬太陽最舒服！'
        },
        {
          id: 'blink',
          icon: '👀',
          question: '你識唔識得眨眼㗎？',
          sticker: 'peek',
          answer: '我識㗎！其他爬牆壁虎要用條脷舔眼珠清潔，但我係豹紋守宮，我有真眼皮，可以眨眨眼賣萌同閉眼瞓覺！'
        },
        {
          id: 'touch',
          icon: '👋',
          question: '我可唔可以摸下你呀？',
          sticker: 'love',
          answer: '多謝你咁錫我呀！不過開放日好多小朋友嚟探我，為咗唔好嚇親我或者整傷我條尾巴，今日用眼仔溫柔睇我同我傾計就最乖啦！'
        }
      ]
    }
  };

  /* -------------------- 3. 離線自訂發問智能廣東話回應 -------------------- */
  function getOfflineSmartReply(petId, rawQuestion) {
    const q = (rawQuestion || '').trim();
    if (!q) {
      return { sticker: 'curious', text: '你想問我咩呀？可以再講多次畀我聽喔！' };
    }

    if (petId === 'fish') {
      if (/米奇|尾|橙|圖案/.test(q)) {
        return {
          stickerGroup: 'mickey',
          sticker: 'tail',
          text: '我係米奇魚！我條橙色尾巴上面有三個黑色圓點，拼埋一齊就好似可愛嘅米奇老鼠頭圖案咁㗎！'
        };
      }
      if (/鼠魚|鬚|底|吸塵/.test(q)) {
        return {
          stickerGroup: 'cory',
          sticker: 'dig',
          text: '我係鼠魚！嘴邊嘅小鬍鬚可以幫我感應沙石入面嘅食物碎，係魚缸底最勤力嘅小小吸塵機！'
        };
      }
      if (/食|肚餓|糧|蟲/.test(q)) {
        return {
          sticker: 'eat',
          text: '我最鍾意食魚糧薄片同豐年蝦，鼠魚就鍾意食沉底飼料！記住唔好餵朱古力或薯片呀～'
        };
      }
      if (/瞓|覺|夜|眼/.test(q)) {
        return {
          sticker: 'sleep',
          text: '我哋魚魚無眼皮，瞓覺嗰陣隻眼係擘大㗎，會靜靜地浮喺水草附近休息！'
        };
      }
      if (/名|歲|大|長|幾|斑馬/.test(q)) {
        return {
          stickerGroup: 'fish',
          sticker: 'hi',
          text: '我哋魚缸住咗斑馬魚、米奇魚同鼠魚三個好朋友家族，大家都係細細條好精靈嘅科學室小明星！'
        };
      }
      if (/太空|火箭|實驗/.test(q)) {
        return {
          stickerGroup: 'fish',
          sticker: 'cool',
          text: '講起我就威啦！我哋斑馬魚曾經乘搭太空船去過太空站做科學實驗，係真正嘅太空小勇士！'
        };
      }
      return {
        sticker: 'happy',
        text: `「${q}」呢個問題問得好叻呀！我哋魚魚喺水入面最開心就係見到你咁愛護小動物，記得多啲抬頭睇下課室真魚缸觀察我哋喔！`
      };
    }

    // Gecko smart offline replies
    if (/食|肚餓|蟲|蟋蟀|水/.test(q)) {
      return { sticker: 'eat', text: '我最鍾意食肥美麵包蟲同小蟋蟀，仲會飲乾淨清水！人類嘅雪糕同薯片我唔食得㗎～' };
    }
    if (/尾|肥|斷/.test(q)) {
      return { sticker: 'tail', text: '我條肥嘟嘟嘅尾巴裝滿晒營養同能量！記得唔好拉我條尾呀，保護好佢我就最健康！' };
    }
    if (/瞓|覺|眼|眨/.test(q)) {
      return { sticker: 'sleep', text: '我有真眼皮㗎，日頭鍾意匿喺山洞合埋眼瞓晏覺，到咗黃昏同夜晚就最精神！' };
    }
    if (/咬|痛|惡|溫馴|摸/.test(q)) {
      return { sticker: 'love', text: '我性格好溫馴，成日笑咪咪㗎！只要唔拍玻璃、唔開閃光燈，靜靜地睇我我就好開心！' };
    }
    if (/暖|凍|燈|熱/.test(q)) {
      return { sticker: 'warm', text: '我最鍾意暖笠笠嘅環境，趴喺暖墊上面好似曬緊日光浴咁舒服呀！' };
    }
    return {
      sticker: 'wave',
      text: `「${q}」你問得真係好有趣呀！我係微笑小精靈豹紋守宮，好高興同你做朋友，記得搵埋我個秘密山洞同肥尾巴喔！`
    };
  }

  return {
    STICKER_PATH,
    getStickerSrc,
    INTRO_QUESTIONS,
    STATIONS,
    getOfflineSmartReply
  };
})();
