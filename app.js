/* =========================================================
   樂天小小AI科技館 —— AI 萌寵探險站
   Pure Frontend Interactive App (K1–K3, zh-HK Voice + SFX)
   ========================================================= */

(() => {
  'use strict';

  /* ==================== INLINE SVG FALLBACK AVATARS ==================== */
  const SVG_AVATARS = {
    zebrafish: `
      <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="avFishBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9ce8ff"/>
            <stop offset="100%" stop-color="#48b7f5"/>
          </linearGradient>
        </defs>
        <rect width="220" height="220" fill="url(#avFishBg)"/>
        <circle cx="48" cy="52" r="10" fill="#ffffff" opacity="0.45"/>
        <circle cx="176" cy="44" r="7" fill="#ffffff" opacity="0.5"/>
        <circle cx="162" cy="70" r="5" fill="#ffffff" opacity="0.4"/>
        <path d="M0,185 Q55,168 110,185 T220,180 L220,220 L0,220 Z" fill="#ffe6a7"/>
        <path d="M36,192 Q24,158 42,132" fill="none" stroke="#38d39f" stroke-width="10" stroke-linecap="round"/>
        <path d="M184,192 Q196,156 178,130" fill="none" stroke="#38d39f" stroke-width="10" stroke-linecap="round"/>
        <g transform="translate(115, 112)">
          <path d="M-46,0 L-78,-26 Q-66,0 -78,26 Z" fill="#e6f9ff" stroke="#1e3a5f" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-12,-28 Q8,-48 24,-25 Z" fill="#c7f0ff" stroke="#1e3a5f" stroke-width="3.5"/>
          <path d="M-10,25 Q8,42 22,23 Z" fill="#c7f0ff" stroke="#1e3a5f" stroke-width="3.5"/>
          <ellipse cx="0" cy="0" rx="54" ry="29" fill="#ffffff" stroke="#1e3a5f" stroke-width="4"/>
          <path d="M-38,-11 Q0,-16 32,-9" fill="none" stroke="#1f3557" stroke-width="6" stroke-linecap="round"/>
          <path d="M-44,0 Q0,-3 36,0" fill="none" stroke="#1f3557" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M-36,11 Q0,15 30,9" fill="none" stroke="#1f3557" stroke-width="6" stroke-linecap="round"/>
          <circle cx="31" cy="-7" r="7.5" fill="#1b2a4a"/>
          <circle cx="33.5" cy="-9.5" r="2.8" fill="#ffffff"/>
          <circle cx="27" cy="6" r="5" fill="#ff9ebb" opacity="0.78"/>
          <path d="M39,6 Q45,11 49,4" fill="none" stroke="#1b2a4a" stroke-width="3" stroke-linecap="round"/>
        </g>
        <text x="110" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#ffffff" opacity="0.9">🚀 太空斑馬魚</text>
      </svg>
    `,
    gecko: `
      <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="avGeckoBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff4cc"/>
            <stop offset="100%" stop-color="#ffd08a"/>
          </linearGradient>
        </defs>
        <rect width="220" height="220" fill="url(#avGeckoBg)"/>
        <circle cx="176" cy="46" r="22" fill="#ffe066" opacity="0.9"/>
        <path d="M0,178 Q110,155 220,178 L220,220 L0,220 Z" fill="#f0ad62"/>
        <g transform="translate(110, 126)">
          <path d="M-42,16 C-76,22 -88,-6 -68,-16 C-52,-24 -42,0 -28,4" fill="#ffd166" stroke="#7f4f24" stroke-width="4"/>
          <ellipse cx="-8" cy="22" rx="46" ry="28" fill="#ffd966" stroke="#7f4f24" stroke-width="4"/>
          <circle cx="-26" cy="14" r="6" fill="#a45d23" opacity="0.8"/>
          <circle cx="-6" cy="10" r="5" fill="#a45d23" opacity="0.8"/>
          <circle cx="-18" cy="28" r="4.5" fill="#a45d23" opacity="0.75"/>
          <ellipse cx="16" cy="-16" rx="46" ry="38" fill="#ffd966" stroke="#7f4f24" stroke-width="4"/>
          <circle cx="0" cy="-38" r="5.5" fill="#a45d23" opacity="0.8"/>
          <circle cx="18" cy="-42" r="4.5" fill="#a45d23" opacity="0.8"/>
          <circle cx="-2" cy="-18" r="9.5" fill="#2b2118"/>
          <circle cx="1" cy="-21" r="3.5" fill="#ffffff"/>
          <circle cx="34" cy="-18" r="9.5" fill="#2b2118"/>
          <circle cx="37" cy="-21" r="3.5" fill="#ffffff"/>
          <ellipse cx="-12" cy="-2" rx="8" ry="5" fill="#ff9ebb" opacity="0.75"/>
          <ellipse cx="44" cy="-2" rx="8" ry="5" fill="#ff9ebb" opacity="0.75"/>
          <path d="M-4,2 Q16,18 38,2" fill="none" stroke="#6b3e1e" stroke-width="4" stroke-linecap="round"/>
        </g>
        <text x="110" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#a45d23">☀️ 微笑守宮</text>
      </svg>
    `,
    tortoise: `
      <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="avTortBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c2f5ff"/>
            <stop offset="65%" stop-color="#d8fce2"/>
            <stop offset="100%" stop-color="#7ce098"/>
          </linearGradient>
        </defs>
        <rect width="220" height="220" fill="url(#avTortBg)"/>
        <circle cx="178" cy="42" r="20" fill="#ffe066"/>
        <path d="M0,164 Q110,146 220,164 L220,220 L0,220 Z" fill="#68d388"/>
        <g transform="translate(96, 132)">
          <rect x="-48" y="12" width="22" height="28" rx="9" fill="#e6be8a" stroke="#7f5539" stroke-width="3.5"/>
          <rect x="20" y="12" width="22" height="28" rx="9" fill="#e6be8a" stroke="#7f5539" stroke-width="3.5"/>
          <path d="M-62,14 C-60,-46 56,-46 58,14 Z" fill="#d4a373" stroke="#6f4e37" stroke-width="4"/>
          <polygon points="-24,-20 0,-34 24,-20 18,2 -18,2" fill="#c28d59" stroke="#6f4e37" stroke-width="2.5"/>
          <rect x="-66" y="8" width="128" height="14" rx="7" fill="#e0b07e" stroke="#6f4e37" stroke-width="3.5"/>
          <g transform="translate(68, -4)">
            <ellipse cx="6" cy="0" rx="26" ry="22" fill="#ecc796" stroke="#7f5539" stroke-width="3.5"/>
            <circle cx="14" cy="-6" r="5.5" fill="#2b2118"/>
            <circle cx="16" cy="-8" r="2" fill="#ffffff"/>
            <ellipse cx="14" cy="5" rx="6" ry="3.8" fill="#ff9ebb" opacity="0.72"/>
            <path d="M16,9 Q24,14 30,7" fill="none" stroke="#6f4e37" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
        <text x="110" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#2b7a4b">🥬 蘇卡達象龜</text>
      </svg>
    `,
    schoolGround: `
      <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="220" height="220" fill="#fff3cc"/>
        <path d="M0,175 L220,175 L220,220 L0,220 Z" fill="#8ce99a"/>
        <rect x="44" y="68" width="132" height="108" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="4"/>
        <polygon points="32,74 110,28 188,74" fill="#ff8fa3" stroke="#c93b50" stroke-width="4" stroke-linejoin="round"/>
        <rect x="64" y="88" width="26" height="24" rx="5" fill="#90e0ef" stroke="#2589f5" stroke-width="2.5"/>
        <rect x="130" y="88" width="26" height="24" rx="5" fill="#90e0ef" stroke="#2589f5" stroke-width="2.5"/>
        <rect x="90" y="122" width="40" height="54" rx="8" fill="#ffd15c" stroke="#b85300" stroke-width="3.5"/>
        <circle cx="122" cy="150" r="3.5" fill="#b85300"/>
        <rect x="52" y="182" width="116" height="28" rx="14" fill="#ff9f1c"/>
        <text x="110" y="201" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">⬇ 學校地下</text>
      </svg>
    `,
    spaceship: `
      <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="220" height="220" fill="#2b246e"/>
        <circle cx="44" cy="48" r="4" fill="#fff275"/>
        <circle cx="172" cy="60" r="5" fill="#9bf6ff"/>
        <circle cx="164" cy="164" r="4" fill="#fff275"/>
        <circle cx="52" cy="154" r="3.5" fill="#ffadad"/>
        <g transform="translate(110, 110) rotate(-18)">
          <path d="M-16,42 Q0,84 16,42 Z" fill="#ff9f1c"/>
          <path d="M-28,16 L-48,44 L-24,42 Z" fill="#ff6b6b" stroke="#ffffff" stroke-width="3"/>
          <path d="M28,16 L48,44 L24,42 Z" fill="#ff6b6b" stroke="#ffffff" stroke-width="3"/>
          <path d="M0,-66 C26,-42 32,-6 28,42 L-28,42 C-32,-6 -26,-42 0,-66 Z" fill="#ffffff"/>
          <path d="M0,-66 C14,-52 21,-36 23,-20 L-23,-20 C-21,-36 -14,-52 0,-66 Z" fill="#ff6b6b"/>
          <circle cx="0" cy="6" r="18" fill="#72efdd" stroke="#4361ee" stroke-width="5"/>
        </g>
      </svg>
    `,
    ocean: `
      <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="220" height="220" fill="#a8e6ff"/>
        <circle cx="166" cy="48" r="22" fill="#ffe066"/>
        <path d="M0,122 Q36,96 74,122 T148,122 T220,122 L220,220 L0,220 Z" fill="#48bfe3"/>
        <path d="M0,152 Q40,128 80,152 T160,152 T220,152 L220,220 L0,220 Z" fill="#2b86d6"/>
        <circle cx="62" cy="176" r="9" fill="#ffffff" opacity="0.5"/>
        <circle cx="144" cy="184" r="7" fill="#ffffff" opacity="0.5"/>
      </svg>
    `
  };

  /* ==================== PHOTO SLOT FALLBACK HELPER ==================== */
  function hydratePhotoSlot(slot) {
    if (!slot) return;
    const animalKey = slot.dataset.animal;
    const fallbackBox = slot.querySelector('.svg-fallback');
    if (fallbackBox && animalKey && SVG_AVATARS[animalKey]) {
      fallbackBox.innerHTML = SVG_AVATARS[animalKey];
    }

    const img = slot.querySelector('img.pet-photo');
    if (!img) {
      slot.classList.add('is-fallback');
      return;
    }

    const activateFallback = () => {
      slot.classList.add('is-fallback');
    };

    const handleLoad = () => {
      // Treat missing, broken, or tiny 1x1/2x2 placeholder JPGs as fallback
      if (img.naturalWidth <= 2 || img.naturalHeight <= 2) {
        activateFallback();
      } else {
        slot.classList.remove('is-fallback');
      }
    };

    img.addEventListener('error', activateFallback);
    img.addEventListener('load', handleLoad);

    if (img.complete) {
      if (img.naturalWidth <= 2 || img.naturalHeight <= 2) {
        activateFallback();
      } else {
        slot.classList.remove('is-fallback');
      }
    }
  }

  function hydrateAllPhotoSlots(root = document) {
    root.querySelectorAll('.photo-slot').forEach(hydratePhotoSlot);
  }

  /* ==================== APP STATE ==================== */
  const state = {
    currentScreen: 'home',
    isMuted: false,
    sunLampOn: false,
    geckoTapCount: 0,
    tortoiseFeeding: false,
    rocketLaunching: false,
    quizIndex: 0,
    quizLocked: false
  };

  /* ==================== WEB AUDIO API SFX ENGINE ==================== */
  const AudioEngine = (() => {
    let ctx = null;

    function getContext() {
      if (state.isMuted) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) {
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function unlock() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!ctx) {
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    }

    function tone({ freq = 520, endFreq = null, duration = 0.12, type = 'sine', volume = 0.16, delay = 0 }) {
      const c = getContext();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    return {
      unlock,
      click() {
        tone({ freq: 560, endFreq: 740, duration: 0.09, type: 'triangle', volume: 0.14 });
      },
      splash() {
        tone({ freq: 380, endFreq: 680, duration: 0.11, type: 'sine', volume: 0.15, delay: 0 });
        tone({ freq: 520, endFreq: 880, duration: 0.12, type: 'sine', volume: 0.13, delay: 0.07 });
        tone({ freq: 660, endFreq: 1020, duration: 0.1, type: 'sine', volume: 0.1, delay: 0.14 });
      },
      rocket() {
        tone({ freq: 180, endFreq: 680, duration: 0.55, type: 'sawtooth', volume: 0.07, delay: 0 });
        tone({ freq: 523.25, duration: 0.12, type: 'triangle', volume: 0.14, delay: 0.12 });
        tone({ freq: 659.25, duration: 0.12, type: 'triangle', volume: 0.14, delay: 0.24 });
        tone({ freq: 783.99, duration: 0.14, type: 'triangle', volume: 0.14, delay: 0.36 });
        tone({ freq: 1046.5, duration: 0.26, type: 'sine', volume: 0.16, delay: 0.48 });
      },
      boop() {
        tone({ freq: 440, endFreq: 660, duration: 0.11, type: 'sine', volume: 0.15, delay: 0 });
        tone({ freq: 660, endFreq: 880, duration: 0.12, type: 'triangle', volume: 0.12, delay: 0.08 });
      },
      warmChime() {
        tone({ freq: 440, duration: 0.2, type: 'sine', volume: 0.13, delay: 0 });
        tone({ freq: 554.37, duration: 0.22, type: 'sine', volume: 0.13, delay: 0.08 });
        tone({ freq: 659.25, duration: 0.3, type: 'sine', volume: 0.14, delay: 0.16 });
      },
      munch() {
        tone({ freq: 320, endFreq: 210, duration: 0.08, type: 'triangle', volume: 0.16, delay: 0 });
        tone({ freq: 360, endFreq: 240, duration: 0.08, type: 'triangle', volume: 0.16, delay: 0.16 });
        tone({ freq: 523.25, endFreq: 783.99, duration: 0.16, type: 'sine', volume: 0.14, delay: 0.34 });
      },
      correct() {
        tone({ freq: 523.25, duration: 0.13, type: 'triangle', volume: 0.16, delay: 0 });
        tone({ freq: 659.25, duration: 0.13, type: 'triangle', volume: 0.16, delay: 0.1 });
        tone({ freq: 783.99, duration: 0.14, type: 'triangle', volume: 0.16, delay: 0.2 });
        tone({ freq: 1046.5, duration: 0.28, type: 'sine', volume: 0.18, delay: 0.3 });
      },
      retry() {
        tone({ freq: 360, endFreq: 290, duration: 0.14, type: 'sine', volume: 0.12, delay: 0 });
        tone({ freq: 310, endFreq: 260, duration: 0.16, type: 'sine', volume: 0.11, delay: 0.12 });
      },
      fanfare() {
        const notes = [
          { f: 523.25, d: 0.13, t: 0.0 },
          { f: 659.25, d: 0.13, t: 0.12 },
          { f: 783.99, d: 0.13, t: 0.24 },
          { f: 1046.5, d: 0.22, t: 0.36 },
          { f: 783.99, d: 0.12, t: 0.56 },
          { f: 1046.5, d: 0.45, t: 0.68 }
        ];
        notes.forEach((n) => {
          tone({ freq: n.f, duration: n.d, type: 'triangle', volume: 0.18, delay: n.t });
          tone({ freq: n.f * 1.5, duration: n.d * 0.85, type: 'sine', volume: 0.07, delay: n.t + 0.02 });
        });
      }
    };
  })();

  /* ==================== CANTONESE WEB SPEECH ENGINE ==================== */
  const VoiceEngine = (() => {
    let cachedVoices = [];
    let activeSpeakerBtn = null;

    function loadVoices() {
      if (!('speechSynthesis' in window)) return [];
      cachedVoices = window.speechSynthesis.getVoices() || [];
      return cachedVoices;
    }

    if ('speechSynthesis' in window) {
      loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }

    function pickBestVoice() {
      const voices = cachedVoices.length ? cachedVoices : loadVoices();
      if (!voices.length) return null;

      const byLang = (prefix) =>
        voices.filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith(prefix));

      // Priority 1: Cantonese zh-HK
      const hk = byLang('zh-hk');
      if (hk.length) {
        const preferred = hk.find((v) => /sinji|hiugaai|hiumaan|wanlung|cantonese|google/i.test(v.name));
        return preferred || hk[0];
      }

      // Priority 2: Traditional Chinese zh-TW
      const tw = byLang('zh-tw');
      if (tw.length) return tw[0];

      // Priority 3: Simplified Chinese zh-CN or any zh
      const cn = byLang('zh-cn');
      if (cn.length) return cn[0];

      const anyZh = byLang('zh');
      return anyZh[0] || null;
    }

    function clearSpeakingIndicator() {
      if (activeSpeakerBtn) {
        activeSpeakerBtn.classList.remove('is-speaking');
        activeSpeakerBtn = null;
      }
    }

    function stop() {
      clearSpeakingIndicator();
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }
    }

    function speak(text, triggerBtn = null) {
      if (state.isMuted || !text || !('speechSynthesis' in window)) return;
      stop();

      try {
        const utter = new SpeechSynthesisUtterance(text);
        const voice = pickBestVoice();
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang || 'zh-HK';
        } else {
          utter.lang = 'zh-HK';
        }
        utter.rate = 0.94;
        utter.pitch = 1.08;
        utter.volume = 1;

        if (triggerBtn) {
          activeSpeakerBtn = triggerBtn;
          activeSpeakerBtn.classList.add('is-speaking');
        }

        utter.onend = clearSpeakingIndicator;
        utter.onerror = clearSpeakingIndicator;

        window.speechSynthesis.speak(utter);
      } catch (_) {
        clearSpeakingIndicator();
      }
    }

    return { speak, stop };
  })();

  /* ==================== CANTONESE COPY SCRIPT ==================== */
  const VOICE_COPY = {
    home: '歡迎嚟到樂天小小AI科技館嘅AI萌寵探險站！點一點斑馬魚、守宮或者蘇卡達象龜，一齊去探險啦！',
    zebrafish:
      '哈囉！我係太空小勇士斑馬魚！我身上有好似斑馬嘅黑白間條。好犀利㗎，我哋曾經化身太空魚，乘搭太空船上太空做科學實驗！你可以點一下魚缸撒魚糧，或者按迷你小火箭睇我飛上太空喔！',
    zebrafishFeed: '哇，好香魚糧呀！游過嚟食飯先，多謝你！',
    zebrafishFishTap: '你好呀小朋友！我係斑馬魚，我身上有黑白間條㗎！',
    zebrafishRocket: '三、二、一，發射！斑馬魚坐住太空船上太空做科學實驗喇！',
    gecko:
      '哈囉！我係微笑小精靈守宮！睇吓我嘴角彎彎，係咪好似成日笑咪咪呢？我性格好溫馴，最鍾意暖笠笠嘅地方，係科學室可愛嘅小夥伴！摸摸我或者開太陽燈同我玩啦！',
    geckoPet: [
      '嘻嘻，好痕呀！睇我眨眨眼同你打招呼！',
      '喵唔係呀，我伸吓粉紅小舌仔錫錫你！',
      '我好開心呀，搖搖尾巴多謝你摸我！'
    ],
    geckoLampOn: '嘩！開咗太陽燈，暖笠笠好舒服呀！我最鍾意溫暖嘅地方！',
    geckoLampOff: '好啦，熄咗太陽燈唞吓先！',
    tortoise:
      '哈囉！我係大力士散步王蘇卡達象龜！我背住一個堅硬嘅大龜殼，最鍾意曬太陽同食新鮮菜葉！按餵菜葉，睇我慢慢爬過嚟食菜啦！',
    tortoiseFeed: '嘩，新鮮青菜葉呀！等我慢慢行過嚟食先！',
    tortoiseHappy: '咬咬咬，好好味呀！多謝你餵我食菜葉！',
    tortoiseRoadSign: '想親眼見見蘇卡達象龜真身？等陣記得去學校地下觀看牠喔！',
    quizComplete:
      '恭喜你！全部答啱晒！你而家係樂天小小AI科技館，AI萌寵探險站小小探險家！快啲叫爸爸媽媽幫你影相留念啦！'
  };

  /* ==================== ROOM METADATA & NAVIGATION ==================== */
  const ROOM_META = {
    home: { badge: '' },
    zebrafish: { badge: '🚀 太空小勇士：斑馬魚' },
    gecko: { badge: '😊 微笑小精靈：守宮' },
    tortoise: { badge: '🌿 大力士散步王：蘇卡達象龜' },
    quiz: { badge: '🏆 AI 萌寵探險家' }
  };

  const btnHome = document.getElementById('btn-home');
  const homeChip = document.getElementById('home-chip');
  const topRoomBadge = document.getElementById('top-room-badge');
  const btnMute = document.getElementById('btn-mute');
  const muteIcon = document.getElementById('mute-icon');
  const muteLabel = document.getElementById('mute-label');

  function showScreen(target) {
    VoiceEngine.stop();
    stopConfetti();
    state.currentScreen = target;

    document.querySelectorAll('.screen').forEach((el) => {
      el.classList.toggle('active', el.id === `screen-${target}`);
    });

    const isHome = target === 'home';
    btnHome.classList.toggle('hidden', isHome);
    homeChip.classList.toggle('hidden', !isHome);
    topRoomBadge.classList.toggle('hidden', isHome);
    topRoomBadge.textContent = ROOM_META[target]?.badge || '';

    if (target === 'quiz') {
      startQuiz();
    } else if (target === 'zebrafish') {
      VoiceEngine.speak(VOICE_COPY.zebrafish);
    } else if (target === 'gecko') {
      VoiceEngine.speak(VOICE_COPY.gecko);
    } else if (target === 'tortoise') {
      resetTortoisePosition();
      VoiceEngine.speak(VOICE_COPY.tortoise);
    }
  }

  /* ==================== MUTE TOGGLE ==================== */
  function setMuted(muted) {
    state.isMuted = muted;
    btnMute.classList.toggle('is-muted', muted);
    btnMute.setAttribute('aria-pressed', String(muted));
    muteIcon.textContent = muted ? '🔇' : '🔊';
    muteLabel.textContent = muted ? '靜音' : '有聲';
    if (muted) {
      VoiceEngine.stop();
    } else {
      AudioEngine.unlock();
      AudioEngine.click();
    }
  }

  btnMute.addEventListener('click', () => {
    setMuted(!state.isMuted);
  });

  /* ==================== GLOBAL UNLOCK & ANTI-ZOOM ==================== */
  function handleFirstGesture() {
    AudioEngine.unlock();
  }
  window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
  window.addEventListener('touchstart', handleFirstGesture, { passive: true });

  // Prevent iPad Safari pinch-zoom gestures
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
    document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
  });

  // Prevent accidental double-tap zoom
  let lastTouchEnd = 0;
  document.addEventListener(
    'touchend',
    (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 280) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    },
    { passive: false }
  );

  /* ==================== FLOATING SVG EMOJI HELPER ==================== */
  function spawnSvgPop(layerEl, x, y, symbol) {
    if (!layerEl) return;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', String(x));
    text.setAttribute('y', String(y));
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-size', '28');
    text.setAttribute('class', 'svg-pop-fx');
    text.textContent = symbol;
    layerEl.appendChild(text);
    setTimeout(() => text.remove(), 1250);
  }

  /* ==================== 1. ZEBRAFISH AQUARIUM ==================== */
  const svgAquarium = document.getElementById('svg-aquarium');
  const fishFoodLayer = document.getElementById('fish-food-layer');
  const fishFxLayer = document.getElementById('fish-fx-layer');
  const spaceOverlay = document.getElementById('aquarium-space-layer');
  const miniRocket = document.getElementById('mini-rocket');
  const btnFeedFish = document.getElementById('btn-feed-fish');
  const btnLaunchRocket = document.getElementById('btn-launch-rocket');

  const fishState = [
    { id: 0, el: document.getElementById('zfish-0'), x: 170, y: 175, vx: 1.05, vy: 0.22, scale: 1.0, facing: 1, targetX: 460, targetY: 165 },
    { id: 1, el: document.getElementById('zfish-1'), x: 430, y: 138, vx: -0.95, vy: 0.18, scale: 0.9, facing: -1, targetX: 160, targetY: 195 },
    { id: 2, el: document.getElementById('zfish-2'), x: 300, y: 258, vx: 0.85, vy: -0.2, scale: 0.84, facing: 1, targetX: 500, targetY: 240 }
  ];

  const foodFlakes = [];

  function dropFishFood(originX = null) {
    AudioEngine.splash();
    const centerX = originX !== null ? Math.max(95, Math.min(545, originX)) : 160 + Math.random() * 320;
    const count = 6;
    for (let i = 0; i < count; i++) {
      const fx = centerX + (Math.random() - 0.5) * 90;
      const fy = 48 + Math.random() * 34;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', String(fx));
      circle.setAttribute('cy', String(fy));
      circle.setAttribute('r', String(5 + Math.random() * 2.5));
      circle.setAttribute('fill', i % 2 === 0 ? '#ffd166' : '#ff9f1c');
      circle.setAttribute('stroke', '#b5651d');
      circle.setAttribute('stroke-width', '1.5');
      fishFoodLayer.appendChild(circle);
      foodFlakes.push({
        el: circle,
        x: fx,
        y: fy,
        vy: 0.42 + Math.random() * 0.25,
        wobble: Math.random() * Math.PI * 2
      });
    }
    spawnSvgPop(fishFxLayer, centerX, 82, '🫧');
    VoiceEngine.speak(VOICE_COPY.zebrafishFeed);
  }

  function updateAquariumLoop() {
    if (state.currentScreen === 'zebrafish') {
      // Update falling food flakes
      for (let i = foodFlakes.length - 1; i >= 0; i--) {
        const flake = foodFlakes[i];
        flake.wobble += 0.06;
        flake.y += flake.vy;
        flake.x += Math.sin(flake.wobble) * 0.35;
        flake.el.setAttribute('cx', flake.x.toFixed(1));
        flake.el.setAttribute('cy', flake.y.toFixed(1));
        if (flake.y > 350) {
          flake.el.remove();
          foodFlakes.splice(i, 1);
        }
      }

      // Move each zebrafish toward nearest food or wander calmly
      fishState.forEach((f) => {
        if (!f.el) return;
        let goalX = f.targetX;
        let goalY = f.targetY;
        let chasingFood = false;

        if (foodFlakes.length > 0) {
          let nearest = foodFlakes[0];
          let minD = Infinity;
          for (const flake of foodFlakes) {
            const d = Math.hypot(flake.x - f.x, flake.y - f.y);
            if (d < minD) {
              minD = d;
              nearest = flake;
            }
          }
          goalX = nearest.x;
          goalY = nearest.y;
          chasingFood = true;

          // Eat food if close
          if (minD < 34) {
            const idx = foodFlakes.indexOf(nearest);
            if (idx !== -1) {
              nearest.el.remove();
              foodFlakes.splice(idx, 1);
              spawnSvgPop(fishFxLayer, f.x, f.y - 18, '✨');
              f.el.classList.remove('is-happy');
              void f.el.offsetWidth;
              f.el.classList.add('is-happy');
            }
          }
        } else {
          const dist = Math.hypot(f.targetX - f.x, f.targetY - f.y);
          if (dist < 28) {
            f.targetX = 95 + Math.random() * 450;
            f.targetY = 95 + Math.random() * 210;
          }
        }

        const dx = goalX - f.x;
        const dy = goalY - f.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const speed = chasingFood ? 2.55 : 1.05;

        f.vx += ((dx / dist) * speed - f.vx) * 0.06;
        f.vy += ((dy / dist) * speed - f.vy) * 0.06;

        f.x = Math.max(70, Math.min(570, f.x + f.vx));
        f.y = Math.max(78, Math.min(315, f.y + f.vy));

        if (Math.abs(f.vx) > 0.15) {
          f.facing = f.vx >= 0 ? 1 : -1;
        }

        const flipGroup = f.el.querySelector('.zfish-flip');
        f.el.setAttribute('transform', `translate(${f.x.toFixed(1)}, ${f.y.toFixed(1)}) scale(${f.scale})`);
        if (flipGroup) {
          flipGroup.setAttribute('transform', `scale(${f.facing}, 1)`);
        }
      });
    }
    requestAnimationFrame(updateAquariumLoop);
  }
  requestAnimationFrame(updateAquariumLoop);

  // Tap individual zebrafish
  fishState.forEach((f) => {
    if (!f.el) return;
    f.el.addEventListener('click', (e) => {
      e.stopPropagation();
      AudioEngine.boop();
      f.el.classList.remove('is-happy');
      void f.el.offsetWidth;
      f.el.classList.add('is-happy');
      spawnSvgPop(fishFxLayer, f.x, f.y - 24, '💙');
      VoiceEngine.speak(VOICE_COPY.zebrafishFishTap);
    });
  });

  // Tap aquarium water to drop fish food at tap X
  svgAquarium.addEventListener('click', (e) => {
    const rect = svgAquarium.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 640;
    dropFishFood(relX);
  });

  btnFeedFish.addEventListener('click', () => {
    dropFishFood();
  });

  // Launch Mini Space Rocket animation
  btnLaunchRocket.addEventListener('click', () => {
    if (state.rocketLaunching) return;
    state.rocketLaunching = true;
    AudioEngine.rocket();
    VoiceEngine.speak(VOICE_COPY.zebrafishRocket);

    spaceOverlay.classList.add('is-active');
    miniRocket.classList.remove('is-launching');
    void miniRocket.offsetWidth;
    miniRocket.classList.add('is-launching');

    spawnSvgPop(fishFxLayer, 200, 140, '⭐');
    spawnSvgPop(fishFxLayer, 440, 120, '🌟');

    setTimeout(() => {
      spaceOverlay.classList.remove('is-active');
      miniRocket.classList.remove('is-launching');
      state.rocketLaunching = false;
    }, 3600);
  });

  /* ==================== 2. GECKO TERRARIUM ==================== */
  const geckoCharacter = document.getElementById('gecko-character');
  const geckoFxLayer = document.getElementById('gecko-fx-layer');
  const lampGlowLayer = document.getElementById('lamp-glow-layer');
  const thermoText = document.getElementById('thermo-text');
  const btnPetGecko = document.getElementById('btn-pet-gecko');
  const btnSunLamp = document.getElementById('btn-sun-lamp');
  const sunLampLabel = document.getElementById('sun-lamp-label');

  let geckoReactionTimer = null;

  function triggerGeckoReaction() {
    AudioEngine.boop();
    clearTimeout(geckoReactionTimer);
    geckoCharacter.classList.remove('do-blink', 'do-tongue', 'do-wag');
    void geckoCharacter.offsetWidth;

    const step = state.geckoTapCount % 3;
    state.geckoTapCount += 1;

    // Always lively: combine blink + tongue + wag across taps
    if (step === 0) {
      geckoCharacter.classList.add('do-blink', 'do-wag');
      spawnSvgPop(geckoFxLayer, 370, 215, '😊');
    } else if (step === 1) {
      geckoCharacter.classList.add('do-tongue', 'do-wag');
      spawnSvgPop(geckoFxLayer, 415, 225, '💕');
    } else {
      geckoCharacter.classList.add('do-blink', 'do-tongue', 'do-wag');
      spawnSvgPop(geckoFxLayer, 240, 225, '✨');
      spawnSvgPop(geckoFxLayer, 385, 210, '💛');
    }

    VoiceEngine.speak(VOICE_COPY.geckoPet[step]);

    geckoReactionTimer = setTimeout(() => {
      geckoCharacter.classList.remove('do-blink', 'do-tongue', 'do-wag');
    }, 1500);
  }

  geckoCharacter.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerGeckoReaction();
  });

  document.getElementById('svg-terrarium').addEventListener('click', () => {
    triggerGeckoReaction();
  });

  btnPetGecko.addEventListener('click', () => {
    triggerGeckoReaction();
  });

  btnSunLamp.addEventListener('click', () => {
    state.sunLampOn = !state.sunLampOn;
    lampGlowLayer.classList.toggle('is-on', state.sunLampOn);
    btnSunLamp.classList.toggle('is-on', state.sunLampOn);
    btnSunLamp.setAttribute('aria-pressed', String(state.sunLampOn));
    sunLampLabel.textContent = state.sunLampOn ? '關太陽燈' : '開太陽燈';
    thermoText.textContent = state.sunLampOn ? '☀️ 暖笠笠' : '🌤️ 舒適';

    if (state.sunLampOn) {
      AudioEngine.warmChime();
      geckoCharacter.classList.add('is-cozy', 'do-wag');
      spawnSvgPop(geckoFxLayer, 320, 175, '☀️');
      spawnSvgPop(geckoFxLayer, 380, 210, '🧡');
      VoiceEngine.speak(VOICE_COPY.geckoLampOn);
      setTimeout(() => {
        geckoCharacter.classList.remove('is-cozy', 'do-wag');
      }, 1700);
    } else {
      AudioEngine.click();
      geckoCharacter.classList.remove('is-cozy');
      VoiceEngine.speak(VOICE_COPY.geckoLampOff);
    }
  });

  /* ==================== 3. TORTOISE MEADOW ==================== */
  const tortoiseCharacter = document.getElementById('tortoise-character');
  const tortoiseLettuce = document.getElementById('tortoise-lettuce');
  const tortoiseFxLayer = document.getElementById('tortoise-fx-layer');
  const btnFeedTortoise = document.getElementById('btn-feed-tortoise');
  const btnRoadSign = document.getElementById('btn-road-sign');

  let tortoiseX = 185;
  let tortoiseAnimId = null;

  function setTortoiseX(x) {
    tortoiseX = x;
    tortoiseCharacter.setAttribute('transform', `translate(${x.toFixed(1)}, 266)`);
  }

  function resetTortoisePosition() {
    if (tortoiseAnimId) cancelAnimationFrame(tortoiseAnimId);
    state.tortoiseFeeding = false;
    tortoiseCharacter.classList.remove('is-walking', 'is-nodding');
    tortoiseLettuce.classList.remove('is-visible', 'is-eaten');
    setTortoiseX(185);
  }

  function animateTortoiseTo(targetX, durationMs, onDone) {
    const startX = tortoiseX;
    const startTime = performance.now();
    tortoiseCharacter.classList.add('is-walking');

    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setTortoiseX(startX + (targetX - startX) * eased);
      if (t < 1) {
        tortoiseAnimId = requestAnimationFrame(step);
      } else {
        tortoiseCharacter.classList.remove('is-walking');
        if (onDone) onDone();
      }
    }

    tortoiseAnimId = requestAnimationFrame(step);
  }

  function feedTortoise() {
    if (state.tortoiseFeeding) return;
    state.tortoiseFeeding = true;
    AudioEngine.boop();

    // Show fresh lettuce on the grass
    tortoiseLettuce.classList.remove('is-eaten');
    tortoiseLettuce.classList.add('is-visible');
    spawnSvgPop(tortoiseFxLayer, 465, 255, '🥬');
    VoiceEngine.speak(VOICE_COPY.tortoiseFeed);

    // Crawl slowly over to the lettuce
    animateTortoiseTo(336, 2200, () => {
      // Eat lettuce & nod happily
      AudioEngine.munch();
      tortoiseLettuce.classList.add('is-eaten');
      tortoiseCharacter.classList.add('is-nodding');
      spawnSvgPop(tortoiseFxLayer, 455, 235, '💚');
      spawnSvgPop(tortoiseFxLayer, 415, 215, '😊');
      VoiceEngine.speak(VOICE_COPY.tortoiseHappy);

      setTimeout(() => {
        tortoiseCharacter.classList.remove('is-nodding');
        tortoiseLettuce.classList.remove('is-visible', 'is-eaten');
        // Gently stroll back to starting spot for next child
        animateTortoiseTo(185, 1600, () => {
          state.tortoiseFeeding = false;
        });
      }, 1700);
    });
  }

  btnFeedTortoise.addEventListener('click', feedTortoise);
  document.getElementById('svg-meadow').addEventListener('click', feedTortoise);

  btnRoadSign.addEventListener('click', () => {
    AudioEngine.warmChime();
    VoiceEngine.speak(VOICE_COPY.tortoiseRoadSign, btnRoadSign);
  });

  /* ==================== 4. QUIZ「AI 萌寵探險家」 ==================== */
  const QUIZ_QUESTIONS = [
    {
      question: '邊位好朋友曾經上過太空做實驗？',
      voice: '第一題！邊位好朋友曾經上過太空做實驗？',
      answer: 'zebrafish',
      options: [
        { id: 'gecko', label: '守宮', animal: 'gecko', photo: './gecko.jpg' },
        { id: 'zebrafish', label: '斑馬魚', animal: 'zebrafish', photo: './zebrafish.jpg' },
        { id: 'tortoise', label: '蘇卡達象龜', animal: 'tortoise', photo: './tortoise.jpg' }
      ]
    },
    {
      question: '邊位好朋友鍾意暖笠笠、成日笑咪咪？',
      voice: '第二題！邊位好朋友鍾意暖笠笠、成日笑咪咪？',
      answer: 'gecko',
      options: [
        { id: 'zebrafish', label: '斑馬魚', animal: 'zebrafish', photo: './zebrafish.jpg' },
        { id: 'tortoise', label: '蘇卡達象龜', animal: 'tortoise', photo: './tortoise.jpg' },
        { id: 'gecko', label: '守宮', animal: 'gecko', photo: './gecko.jpg' }
      ]
    },
    {
      question: '我哋要去邊度親眼觀看蘇卡達象龜？',
      voice: '第三題！我哋要去邊度親眼觀看蘇卡達象龜？',
      answer: 'schoolGround',
      options: [
        { id: 'schoolGround', label: '學校地下', svgKey: 'schoolGround' },
        { id: 'spaceship', label: '太空船', svgKey: 'spaceship' },
        { id: 'ocean', label: '大海入面', svgKey: 'ocean' }
      ]
    }
  ];

  const quizPlayView = document.getElementById('quiz-play-view');
  const quizBadgeView = document.getElementById('quiz-badge-view');
  const quizProgressEl = document.getElementById('quiz-progress');
  const quizStepLabel = document.getElementById('quiz-step-label');
  const quizQuestionText = document.getElementById('quiz-question-text');
  const quizOptionsEl = document.getElementById('quiz-options');
  const quizFeedbackBar = document.getElementById('quiz-feedback-bar');
  const quizFeedbackText = document.getElementById('quiz-feedback-text');
  const btnQuizReplay = document.getElementById('btn-quiz-replay');
  const btnQuizRestart = document.getElementById('btn-quiz-restart');

  function startQuiz() {
    state.quizIndex = 0;
    state.quizLocked = false;
    stopConfetti();
    quizBadgeView.classList.add('hidden');
    quizPlayView.classList.remove('hidden');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = QUIZ_QUESTIONS[state.quizIndex];
    state.quizLocked = false;

    // Progress stars
    const stars = quizProgressEl.querySelectorAll('.progress-star');
    stars.forEach((star, idx) => {
      star.classList.toggle('is-done', idx < state.quizIndex);
      star.classList.toggle('is-current', idx === state.quizIndex);
    });

    quizStepLabel.textContent = `第 ${state.quizIndex + 1} / ${QUIZ_QUESTIONS.length} 題`;
    quizQuestionText.textContent = q.question;
    quizFeedbackBar.className = 'quiz-feedback-bar';
    quizFeedbackText.textContent = '👆 點一點圖案揀答案，會讀出佢嘅名喔！';

    quizOptionsEl.innerHTML = '';

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.dataset.optId = opt.id;

      // Option avatar (photo + SVG fallback for animals; cute SVG for locations)
      const avatarHtml = opt.photo
        ? `<div class="photo-slot" data-animal="${opt.animal}">
             <img class="pet-photo" src="${opt.photo}" alt="${opt.label}" draggable="false" />
             <div class="svg-fallback" aria-hidden="true"></div>
           </div>`
        : `<div class="photo-slot is-fallback">
             <div class="svg-fallback" aria-hidden="true">${SVG_AVATARS[opt.svgKey] || ''}</div>
           </div>`;

      btn.innerHTML = `
        <span class="option-voice-tag" role="button" aria-label="聽選項名稱：${opt.label}">🔊</span>
        <div class="quiz-option-avatar">${avatarHtml}</div>
        <div class="quiz-option-label">${opt.label}</div>
      `;

      // Mini speaker icon previews option name without choosing
      const voiceTag = btn.querySelector('.option-voice-tag');
      voiceTag.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.click();
        VoiceEngine.speak(opt.label);
      });

      // Tapping the option reads its name AND checks answer (NO pre-highlighting!)
      btn.addEventListener('click', () => handleQuizChoice(btn, opt, q));

      quizOptionsEl.appendChild(btn);
    });

    hydrateAllPhotoSlots(quizOptionsEl);
    VoiceEngine.speak(q.voice);
  }

  function handleQuizChoice(btn, opt, q) {
    if (state.quizLocked) return;

    if (opt.id === q.answer) {
      state.quizLocked = true;
      AudioEngine.correct();
      btn.classList.add('is-correct');
      quizFeedbackBar.className = 'quiz-feedback-bar is-success';
      quizFeedbackText.textContent = `🎉 答啱喇！係「${opt.label}」，你好叻呀！`;
      VoiceEngine.speak(`${opt.label}！答啱喇，你好叻呀！`);

      setTimeout(() => {
        if (state.currentScreen !== 'quiz') return;
        if (state.quizIndex + 1 < QUIZ_QUESTIONS.length) {
          state.quizIndex += 1;
          renderQuizQuestion();
        } else {
          showQuizBadge();
        }
      }, 1750);
    } else {
      AudioEngine.retry();
      btn.classList.remove('is-wrong');
      void btn.offsetWidth;
      btn.classList.add('is-wrong');
      quizFeedbackBar.className = 'quiz-feedback-bar is-retry';
      quizFeedbackText.textContent = `😊 呢個係「${opt.label}」，再試吓揀另一個啦！`;
      VoiceEngine.speak(`${opt.label}！唔係呢個喎，再試多次啦！`);
    }
  }

  btnQuizReplay.addEventListener('click', () => {
    const q = QUIZ_QUESTIONS[state.quizIndex];
    if (!q) return;
    AudioEngine.click();
    VoiceEngine.speak(q.voice, btnQuizReplay);
  });

  btnQuizRestart.addEventListener('click', () => {
    AudioEngine.click();
    startQuiz();
  });

  function showQuizBadge() {
    quizPlayView.classList.add('hidden');
    quizBadgeView.classList.remove('hidden');
    AudioEngine.fanfare();
    VoiceEngine.speak(VOICE_COPY.quizComplete);
    startConfetti();
  }

  /* ==================== CONFETTI & RIBBONS CELEBRATION ==================== */
  const confettiCanvas = document.getElementById('confetti-canvas');
  let confettiRaf = null;
  let confettiPieces = [];

  function startConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    };
    resize();

    const colors = ['#ff6b8b', '#ffd166', '#4cc9f0', '#53d69a', '#b49cff', '#ff9f1c'];
    confettiPieces = Array.from({ length: 95 }, () => ({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * -confettiCanvas.height,
      w: 8 + Math.random() * 10,
      h: 12 + Math.random() * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 3.4,
      vx: (Math.random() - 0.5) * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
      ribbon: Math.random() > 0.55
    }));

    function draw() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiPieces.forEach((p) => {
        p.x += p.vx + Math.sin(p.y * 0.02) * 0.8;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > confettiCanvas.height + 24) {
          p.y = -24;
          p.x = Math.random() * confettiCanvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.ribbon && typeof ctx.roundRect === 'function') {
          ctx.beginPath();
          ctx.roundRect(-p.w / 2, -p.h / 2, p.w * 0.55, p.h * 1.35, 3);
          ctx.fill();
        } else if (p.ribbon) {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w * 0.55, p.h * 1.35);
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * 0.65);
        }
        ctx.restore();
      });
      confettiRaf = requestAnimationFrame(draw);
    }

    stopConfetti();
    confettiRaf = requestAnimationFrame(draw);
  }

  function stopConfetti() {
    if (confettiRaf) {
      cancelAnimationFrame(confettiRaf);
      confettiRaf = null;
    }
    if (confettiCanvas) {
      const ctx = confettiCanvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* ==================== BUTTON WIRING ==================== */
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      AudioEngine.click();
      showScreen(btn.dataset.nav);
    });
  });

  btnHome.addEventListener('click', () => {
    AudioEngine.click();
    showScreen('home');
  });

  document.getElementById('btn-home-speak').addEventListener('click', (e) => {
    AudioEngine.click();
    VoiceEngine.speak(VOICE_COPY.home, e.currentTarget);
  });

  document.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.speak;
      AudioEngine.click();
      if (VOICE_COPY[key]) {
        VoiceEngine.speak(VOICE_COPY[key], btn);
      }
    });
  });

  /* ==================== INIT ==================== */
  hydrateAllPhotoSlots(document);
})();
