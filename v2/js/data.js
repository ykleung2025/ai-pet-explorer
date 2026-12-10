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
      id: 'rule-glass',
      speaker: '🐾 四位課室小動物歡迎你：',
      question:
        '「歡迎嚟到課室！準備好觀察我哋未呀？先學守則 1 —— 睇我哋嗰陣，可唔可以拍打玻璃？」',
      fishIdle: 'curious',
      mickeyIdle: 'curious',
      coryIdle: 'curious',
      geckoIdle: 'curious',
      options: [
        {
          id: 'no-knock',
          icon: '🙌',
          label: '1. 唔拍打玻璃',
          correct: true,
          fishReact: 'happy',
          mickeyReact: 'happy',
          coryReact: 'happy',
          geckoReact: 'happy',
          feedback: '🎉 答啱晒！唔拍打玻璃，我哋就唔會嚇親啦！'
        },
        {
          id: 'knock',
          icon: '👊',
          label: '大力拍打玻璃',
          correct: false,
          fishReact: 'shock',
          mickeyReact: 'fire',
          coryReact: 'angry',
          geckoReact: 'angry',
          feedback: '😱 拍玻璃好大聲會嚇親我哋㗎！揀另一個啦～'
        }
      ]
    },
    {
      id: 'rule-quiet',
      speaker: '🐾 仲有守則 2 就出發啦！',
      question: '「觀察我哋小動物嗰陣，應該點樣做先最乖呀？」',
      fishIdle: 'hi',
      mickeyIdle: 'hi',
      coryIdle: 'hi',
      geckoIdle: 'peek',
      options: [
        {
          id: 'loud',
          icon: '📢',
          label: '大聲嗌周圍跑',
          correct: false,
          fishReact: 'sad',
          mickeyReact: 'sad',
          coryReact: 'sad',
          geckoReact: 'sad',
          feedback: '🙈 太大聲我哋會驚到匿埋㗎！揀安靜啲嗰個啦～'
        },
        {
          id: 'quiet',
          icon: '🤫',
          label: '2. 靜靜觀察',
          correct: true,
          fishReact: 'cool',
          mickeyReact: 'cool',
          coryReact: 'cool',
          geckoReact: 'cool',
          feedback: '🌟 好叻呀！靜靜觀察，我哋即刻出嚟同你打招呼！'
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
        '課室魚缸入面住咗藍間條同螢光色（綠、黃、紅）斑馬魚、尾巴有黑色米奇圖案嘅米奇魚，同埋喺缸底執食碎嘅鼠魚！',
      defaultSticker: 'hi',
      observeStampId: 'fish-observe',
      feedStampId: 'fish-feed',
      observeStampTitle: '獲得「魚魚觀察印仔」！',
      observeStampDesc: '你雙眼好精靈呀！已經係專業嘅魚魚小小紀錄員喇！',
      observeStampSticker: 'cool',
      feedStampTitle: '獲得「魚魚餵食印仔」！',
      feedStampDesc: '魚魚小隊食到飽飽好開心！多謝你呢位滿分小飼養員！',
      feedStampSticker: 'happy',
      welcomeChooseFish: '你喺魚缸見到邊種魚呀？揀 1 種就得！',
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
          clue: '藍間條・螢光綠黃紅',
          showColorDots: true,
          speakerName: '🐟 我係斑馬魚！',
          observeWelcome: '我係斑馬魚！除咗藍間條，仲有螢光綠、黃、紅色㗎！你見到我點樣呀？',
          observeGuide: '你見到【斑馬魚】點樣？（揀 1 張圖）',
          observeOptions: [
            {
              id: 'zf-stripe',
              title: '藍白間條',
              sticker: 'front',
              bubble: '身上嘅藍白間條好似小斑馬！',
              fact: '經典斑馬魚身上有深藍同銀白間條，好似小斑馬咁！'
            },
            {
              id: 'zf-glow',
              title: '螢光綠黃紅',
              sticker: 'glow-trio',
              bubble: '嘩！你見到我哋螢光綠、黃、紅色好朋友啦！',
              fact: '螢光斑馬魚帶住來自水母或珊瑚嘅螢光基因，閃亮又安全無害！'
            },
            {
              id: 'zf-fast',
              title: '游得好快',
              sticker: 'fast',
              bubble: '咻咻咻～我游水好似小賽車咁快！',
              fact: '斑馬魚鍾意成群快速游水，仲上過太空做實驗！'
            },
            {
              id: 'zf-hide',
              title: '匿喺水草',
              sticker: 'hide',
              bubble: '嘻嘻，水草係我嘅秘密基地！',
              fact: '水草既可以遮陰玩捉迷藏，仲會放出氧氣！'
            }
          ]
        },

        mickey: {
          id: 'mickey',
          name: '米奇魚',
          emoji: '🐠',
          stickerGroup: 'mickey',
          clue: '尾巴米奇頭',
          speakerName: '🐠 我係米奇魚！',
          observeWelcome: '我係米奇魚！望下我條尾同我做緊咩？',
          observeGuide: '你見到【米奇魚】點樣？（揀 1 張圖）',
          observeOptions: [
            {
              id: 'mk-tail',
              title: '尾有米奇頭',
              sticker: 'tail',
              bubble: '你搵到我尾巴上面個米奇老鼠頭啦！',
              fact: '尾鰭三個黑色圓點拼成米奇頭，所以叫米奇魚！'
            },
            {
              id: 'mk-color',
              title: '橙紅好鮮豔',
              sticker: 'cheer',
              bubble: '我著住橙紅色靚衫好搶眼呀！',
              fact: '米奇魚性格溫馴友善，鮮豔橙色好易認！'
            },
            {
              id: 'mk-plant',
              title: '匿喺水草',
              sticker: 'plant',
              bubble: '我鍾意喺水草葉中間穿來穿去！',
              fact: '米奇魚仲會幫手輕輕啄食水草上面嘅小青苔！'
            },
            {
              id: 'mk-glass',
              title: '靠埋玻璃睇',
              sticker: 'glass',
              bubble: '見你無拍玻璃，我游過嚟 say hi！',
              fact: '米奇魚好奇心好強，靜靜睇佢會游埋玻璃邊！'
            }
          ]
        },

        cory: {
          id: 'cory',
          name: '鼠魚',
          emoji: '🧹',
          stickerGroup: 'cory',
          clue: '缸底小鬍鬚',
          speakerName: '🧹 我係鼠魚！',
          observeWelcome: '我係鼠魚！望下魚缸底我做緊咩呀？',
          observeGuide: '你見到【鼠魚】點樣？（揀 1 張圖）',
          observeOptions: [
            {
              id: 'cr-whiskers',
              title: '可愛小鬍鬚',
              sticker: 'front',
              bubble: '我對小鬍鬚好似雷達咁搵到嘢食！',
              fact: '鼠魚嘴邊嘅觸鬚可以感應藏喺沙石入面嘅食碎！'
            },
            {
              id: 'cr-dig',
              title: '缸底執食碎',
              sticker: 'dig',
              bubble: '沙沙沙～我係魚缸小小吸塵機！',
              fact: '鼠魚專門喺魚缸最底層清理沉落底嘅糧食碎！'
            },
            {
              id: 'cr-cave',
              title: '匿喺山洞',
              sticker: 'cave',
              bubble: '喺石頭山洞下面唞涼最舒服！',
              fact: '鼠魚鍾意喺暗暗哋嘅石頭同裝飾下面休息！'
            },
            {
              id: 'cr-dash',
              title: '衝上去抖氣',
              sticker: 'jump',
              bubble: '咻！我衝上水面吸一啖空氣再潛落底！',
              fact: '鼠魚間中會衝上水面吸啖新鮮空氣，係獨門絕技！'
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
            '好易分㗎！「斑馬魚」有藍白間條，仲有好搶眼嘅螢光綠、黃、紅色，游得超快；「米奇魚」橙橙紅紅，條尾有個黑色米奇頭；「鼠魚」有小鬍鬚，鍾意留喺魚缸底做吸塵機！'
        },
        {
          id: 'glow-color',
          icon: '✨',
          question: '點解斑馬魚有螢光綠、黃、紅色？',
          stickerGroup: 'fish',
          sticker: 'glow-trio',
          speakerName: '✨ 我係螢光斑馬魚！',
          answer:
            '好神奇㗎！科學家喺水母同珊瑚度搵到天然發光基因用嚟做研究，所以我哋家族除咗藍白間條，仲有螢光綠、黃、紅色，對我哋完全安全無害！'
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
      welcomeObserve: '我係豹紋守宮！望下生態箱，我做緊咩呀？',
      welcomeFeed:
        '我個肚仔咕咕叫喇！快啲喺下面揀啱我食嘅健康大餐，餵啱 2 次就蓋「守宮餵食印仔」畀你喔！',
      welcomeChat:
        '小朋友對我有無好奇嘅問題呀？點一下下面嘅大按鈕，等我親口話你知我嘅秘密！',
      observeGuide: '你見到守宮點樣？（揀 1 張圖）',

      observeOptions: [
        {
          id: 'gecko-cave',
          title: '匿喺山洞',
          sticker: 'cave',
          bubble: '畀你喺山洞口發現咗我啦！',
          fact: '豹紋守宮日頭鍾意匿喺山洞休息，夜晚最精神！'
        },
        {
          id: 'gecko-tail',
          title: '肥嘟嘟尾巴',
          sticker: 'tail',
          bubble: '我條肥尾巴裝滿晒營養㗎！',
          fact: '肥嘟嘟嘅尾巴就好似小飯盒，代表佢食得好健康！'
        },
        {
          id: 'gecko-sleep',
          title: '合埋眼瞓覺',
          sticker: 'sleep',
          bubble: '呼～暖笠笠瞓晏覺好舒服呀！',
          fact: '豹紋守宮有真眼皮，可以好似小朋友咁合埋眼瞓！'
        },
        {
          id: 'gecko-walk',
          title: '爬出嚟散步',
          sticker: 'climb',
          bubble: '見你靜靜觀察，我出嚟笑住 say hi！',
          fact: '豹紋守宮嘴角天生向上彎，成日好似笑咪咪咁！'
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
      if (/螢光|發光|綠|黃|紅|色/.test(q)) {
        return {
          stickerGroup: 'fish',
          sticker: 'glow-trio',
          speakerName: '✨ 我係螢光斑馬魚！',
          text: '我哋斑馬魚家族好繽紛㗎！除咗經典藍白間條，仲有螢光綠、黃、紅色，係來自水母或珊瑚嘅安全天然螢光基因！'
        };
      }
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
      return { sticker: 'love', text: '我性格好溫馴，成日笑咪咪㗎！只要唔拍打玻璃、靜靜觀察我，我就好開心啦！' };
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
