/* =========================================================
   AI 萌寵探險站 v2 —— 主互動邏輯引擎
   流程：入場守則(2題) → 偵探證 → 探索地圖 → 雙站(觀察/餵食/傾計) → 4印仔證書
   ========================================================= */

(() => {
  'use strict';

  const { STICKER_PATH, INTRO_QUESTIONS, STATIONS, getOfflineSmartReply } = window.PET_DATA;
  const Audio = window.PetAudio;

  const STORAGE_KEY = 'ai_pet_explorer_v2_state';
  const AI_CFG_KEY = 'ai_pet_explorer_v2_ai_cfg';

  /* ==================== APP STATE ==================== */
  function createFreshState() {
    return {
      screen: 'intro', // intro | pass | map | station | certificate
      introIndex: 0,
      passUnlocked: false,
      activePet: 'fish',
      activeMode: 'observe', // observe | feed | chat
      stamps: {
        'fish-observe': false,
        'fish-feed': false,
        'gecko-observe': false,
        'gecko-feed': false
      },
      recordedObservations: {
        fish: [],
        gecko: []
      },
      fedCorrect: {
        fish: [],
        gecko: []
      },
      certCelebrated: false
    };
  }

  function loadState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return createFreshState();
      const parsed = JSON.parse(raw);
      return Object.assign(createFreshState(), parsed);
    } catch (_) {
      return createFreshState();
    }
  }

  let state = loadState();
  let introLocked = false;
  let feedAnimating = false;
  let pendingAfterStamp = null;

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getEarnedStampCount() {
    return Object.values(state.stamps).filter(Boolean).length;
  }

  /* ==================== DOM REFERENCES ==================== */
  const btnBackMap = document.getElementById('btn-back-map');
  const brandBadge = document.getElementById('brand-badge');
  const stampBar = document.getElementById('stamp-bar');
  const btnMute = document.getElementById('btn-mute');
  const muteIcon = document.getElementById('mute-icon');
  const muteLabel = document.getElementById('mute-label');

  // Intro
  const introProgress = document.getElementById('intro-progress');
  const introFishImg = document.getElementById('intro-fish-img');
  const introGeckoImg = document.getElementById('intro-gecko-img');
  const introSpeakerTag = document.getElementById('intro-speaker-tag');
  const introQuestionText = document.getElementById('intro-question-text');
  const introOptionsEl = document.getElementById('intro-options');
  const introFeedbackEl = document.getElementById('intro-feedback');

  // Pass & Map
  const btnEnterMap = document.getElementById('btn-enter-map');
  const mapGuideSticker = document.getElementById('map-guide-sticker');
  const mapGreetingText = document.getElementById('map-greeting-text');
  const mapFishCount = document.getElementById('map-fish-count');
  const mapGeckoCount = document.getElementById('map-gecko-count');
  const miniFishObserve = document.getElementById('mini-fish-observe');
  const miniFishFeed = document.getElementById('mini-fish-feed');
  const miniGeckoObserve = document.getElementById('mini-gecko-observe');
  const miniGeckoFeed = document.getElementById('mini-gecko-feed');
  const mapCertBanner = document.getElementById('map-cert-banner');
  const btnOpenCert = document.getElementById('btn-open-cert');

  // Station
  const screenStation = document.getElementById('screen-station');
  const stationPetSticker = document.getElementById('station-pet-sticker');
  const petCharacterStage = document.getElementById('pet-character-stage');
  const petFxBurst = document.getElementById('pet-fx-burst');
  const stationSpeakerName = document.getElementById('station-speaker-name');
  const stationModeHint = document.getElementById('station-mode-hint');
  const stationBubbleText = document.getElementById('station-bubble-text');
  const tabBadgeObserve = document.getElementById('tab-badge-observe');
  const tabBadgeFeed = document.getElementById('tab-badge-feed');
  const observeGuideText = document.getElementById('observe-guide-text');
  const observeOptionsGrid = document.getElementById('observe-options-grid');
  const observeFactBox = document.getElementById('observe-fact-box');
  const observeFactText = document.getElementById('observe-fact-text');
  const feedHeartsProgress = document.getElementById('feed-hearts-progress');
  const feedCountText = document.getElementById('feed-count-text');
  const feedOptionsGrid = document.getElementById('feed-options-grid');
  const chatQuestionsGrid = document.getElementById('chat-questions-grid');
  const chatCustomForm = document.getElementById('chat-custom-form');
  const chatCustomInput = document.getElementById('chat-custom-input');
  const flyingFoodLayer = document.getElementById('flying-food-layer');

  // Stamp Overlay & Modals
  const stampOverlay = document.getElementById('stamp-overlay');
  const stampOverlayImg = document.getElementById('stamp-overlay-img');
  const stampOverlayTitle = document.getElementById('stamp-overlay-title');
  const stampOverlayDesc = document.getElementById('stamp-overlay-desc');
  const btnStampContinue = document.getElementById('btn-stamp-continue');

  const btnViewRealPhoto = document.getElementById('btn-view-real-photo');
  const photoModal = document.getElementById('photo-modal');
  const photoModalTitle = document.getElementById('photo-modal-title');
  const photoModalSlot = document.getElementById('photo-modal-slot');
  const photoModalImg = document.getElementById('photo-modal-img');
  const photoModalFallback = document.getElementById('photo-modal-fallback');
  const photoModalCaption = document.getElementById('photo-modal-caption');

  const btnHelperReset = document.getElementById('btn-helper-reset');
  const resetModal = document.getElementById('reset-modal');
  const btnConfirmReset = document.getElementById('btn-confirm-reset');

  const btnAiSettings = document.getElementById('btn-ai-settings');
  const aiModal = document.getElementById('ai-modal');
  const aiEndpointInput = document.getElementById('ai-endpoint-input');
  const aiKeyInput = document.getElementById('ai-key-input');
  const aiModelInput = document.getElementById('ai-model-input');
  const btnSaveAi = document.getElementById('btn-save-ai');

  const btnCertMap = document.getElementById('btn-cert-map');
  const btnCertNext = document.getElementById('btn-cert-next');
  const confettiCanvas = document.getElementById('confetti-canvas');

  /* ==================== PHOTO SLOT FALLBACK HELPER ==================== */
  function hydratePhotoSlot(slot) {
    if (!slot) return;
    const img = slot.querySelector('img.real-photo');
    if (!img) {
      slot.classList.add('is-fallback');
      return;
    }
    const useFallback = () => slot.classList.add('is-fallback');
    const checkLoaded = () => {
      if (img.naturalWidth <= 2 || img.naturalHeight <= 2) {
        useFallback();
      } else {
        slot.classList.remove('is-fallback');
      }
    };
    img.onload = checkLoaded;
    img.onerror = useFallback;
    if (img.complete) {
      checkLoaded();
    }
  }

  function hydrateAllPhotoSlots() {
    document.querySelectorAll('.photo-slot').forEach(hydratePhotoSlot);
  }

  /* ==================== TOP BAR & STAMP UI SYNC ==================== */
  function syncTopBarAndStamps() {
    const showBack = state.screen === 'station' || state.screen === 'certificate';
    btnBackMap.classList.toggle('hidden', !showBack);
    brandBadge.classList.toggle('hidden', showBack);
    stampBar.classList.toggle('hidden', !state.passUnlocked);

    document.querySelectorAll('[data-stamp-slot]').forEach((slotEl) => {
      const id = slotEl.dataset.stampSlot;
      slotEl.classList.toggle('is-earned', Boolean(state.stamps[id]));
    });
  }

  /* ==================== SCREEN NAVIGATION ==================== */
  function showScreen(screenName) {
    state.screen = screenName;
    saveState();

    if (screenName !== 'certificate') {
      stopConfetti();
    }

    document.querySelectorAll('.screen').forEach((el) => {
      el.classList.toggle('active', el.id === `screen-${screenName}`);
    });

    syncTopBarAndStamps();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (screenName === 'intro') {
      renderIntroQuestion();
    } else if (screenName === 'map') {
      renderMap();
    } else if (screenName === 'station') {
      renderStation();
    } else if (screenName === 'certificate') {
      startConfetti();
      Audio.fanfare();
    }
  }

  /* ==================== 1. INTRO: ETIQUETTE WARM-UP ==================== */
  function animateHost(el, animClass) {
    el.classList.remove('is-happy-pop', 'is-shake');
    void el.offsetWidth;
    el.classList.add(animClass);
  }

  function renderIntroQuestion() {
    introLocked = false;
    const q = INTRO_QUESTIONS[state.introIndex] || INTRO_QUESTIONS[0];
    introProgress.textContent = `守則 ${state.introIndex + 1} / ${INTRO_QUESTIONS.length}`;
    introSpeakerTag.textContent = q.speaker;
    introQuestionText.textContent = q.question;
    introFishImg.src = STICKER_PATH.fish(q.fishIdle);
    introGeckoImg.src = STICKER_PATH.gecko(q.geckoIdle);
    introFishImg.classList.remove('is-happy-pop', 'is-shake');
    introGeckoImg.classList.remove('is-happy-pop', 'is-shake');

    introFeedbackEl.className = 'feedback-banner hidden';
    introFeedbackEl.textContent = '';

    introOptionsEl.innerHTML = '';
    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'intro-opt-btn';
      btn.innerHTML = `
        <span class="intro-opt-icon" aria-hidden="true">${opt.icon}</span>
        <span class="intro-opt-label">${opt.label}</span>
      `;
      btn.addEventListener('click', () => handleIntroChoice(btn, opt));
      introOptionsEl.appendChild(btn);
    });
  }

  function handleIntroChoice(btn, opt) {
    if (introLocked) return;

    introFishImg.src = STICKER_PATH.fish(opt.fishReact);
    introGeckoImg.src = STICKER_PATH.gecko(opt.geckoReact);

    if (opt.correct) {
      introLocked = true;
      Audio.correct();
      btn.classList.add('is-correct');
      animateHost(introFishImg, 'is-happy-pop');
      animateHost(introGeckoImg, 'is-happy-pop');
      introFeedbackEl.className = 'feedback-banner is-success';
      introFeedbackEl.textContent = opt.feedback;

      setTimeout(() => {
        if (state.screen !== 'intro') return;
        if (state.introIndex + 1 < INTRO_QUESTIONS.length) {
          state.introIndex += 1;
          saveState();
          renderIntroQuestion();
        } else {
          state.passUnlocked = true;
          saveState();
          Audio.badgeUnlock();
          showScreen('pass');
        }
      }, 1500);
    } else {
      Audio.wrong();
      btn.classList.remove('is-wrong');
      void btn.offsetWidth;
      btn.classList.add('is-wrong');
      animateHost(introFishImg, 'is-shake');
      animateHost(introGeckoImg, 'is-shake');
      introFeedbackEl.className = 'feedback-banner is-warn';
      introFeedbackEl.textContent = opt.feedback;
    }
  }

  btnEnterMap.addEventListener('click', () => {
    Audio.pop();
    showScreen('map');
  });

  /* ==================== 2. MAIN EXPLORER MAP ==================== */
  function renderMap() {
    const fishCount =
      (state.stamps['fish-observe'] ? 1 : 0) + (state.stamps['fish-feed'] ? 1 : 0);
    const geckoCount =
      (state.stamps['gecko-observe'] ? 1 : 0) + (state.stamps['gecko-feed'] ? 1 : 0);
    const total = fishCount + geckoCount;

    mapFishCount.textContent = `${fishCount} / 2 印仔`;
    mapFishCount.classList.toggle('is-done', fishCount === 2);

    mapGeckoCount.textContent = `${geckoCount} / 2 印仔`;
    mapGeckoCount.classList.toggle('is-done', geckoCount === 2);

    miniFishObserve.classList.toggle('is-done', state.stamps['fish-observe']);
    miniFishObserve.textContent = state.stamps['fish-observe'] ? '✓ 實物尋寶' : '🔍 實物尋寶';

    miniFishFeed.classList.toggle('is-done', state.stamps['fish-feed']);
    miniFishFeed.textContent = state.stamps['fish-feed'] ? '✓ 餵食挑戰' : '🍽️ 餵食挑戰';

    miniGeckoObserve.classList.toggle('is-done', state.stamps['gecko-observe']);
    miniGeckoObserve.textContent = state.stamps['gecko-observe'] ? '✓ 實物尋寶' : '🔍 實物尋寶';

    miniGeckoFeed.classList.toggle('is-done', state.stamps['gecko-feed']);
    miniGeckoFeed.textContent = state.stamps['gecko-feed'] ? '✓ 餵食挑戰' : '🍽️ 餵食挑戰';

    if (total === 0) {
      mapGuideSticker.src = STICKER_PATH.gecko('wave');
      mapGreetingText.textContent =
        '哈囉小偵探！揀一個探索站，觀察課室真動物同餵我哋食嘢，集齊 4 個電子印仔換實體貼紙啦！';
    } else if (total < 4) {
      mapGuideSticker.src = STICKER_PATH.fish('happy');
      mapGreetingText.textContent = `你好叻呀！已經儲咗 ${total} / 4 個電子印仔，仲差 ${4 - total} 個就可以拎「小小動物守護員證書」喇！`;
    } else {
      mapGuideSticker.src = STICKER_PATH.gecko('love');
      mapGreetingText.textContent =
        '🎉 嘩！全部 4 個電子印仔集齊晒啦！快啲按下面打開「小小動物守護員證書」換實體貼紙！';
    }

    mapCertBanner.classList.toggle('hidden', total < 4);
    hydrateAllPhotoSlots();
  }

  document.querySelectorAll('[data-open-station]').forEach((btn) => {
    btn.addEventListener('click', () => {
      Audio.click();
      state.activePet = btn.dataset.openStation;
      // Default to whichever level isn't finished yet
      const st = STATIONS[state.activePet];
      if (!state.stamps[st.observeStampId]) {
        state.activeMode = 'observe';
      } else if (!state.stamps[st.feedStampId]) {
        state.activeMode = 'feed';
      } else {
        state.activeMode = 'chat';
      }
      showScreen('station');
    });
  });

  btnOpenCert.addEventListener('click', () => {
    Audio.pop();
    showScreen('certificate');
  });

  // Clicking top stamp bar when 4/4 complete opens certificate
  stampBar.addEventListener('click', () => {
    if (getEarnedStampCount() === 4 && state.screen !== 'certificate') {
      Audio.pop();
      showScreen('certificate');
    } else {
      Audio.click();
    }
  });

  /* ==================== 3. ANIMAL STATION ==================== */
  function setStationPetExpression(stickerName, anim = null) {
    const pet = state.activePet;
    stationPetSticker.src = STICKER_PATH[pet](stickerName);
    stationPetSticker.classList.remove('is-happy-pop', 'is-shake');
    if (anim) {
      void stationPetSticker.offsetWidth;
      stationPetSticker.classList.add(anim);
    }
  }

  function spawnPetFx(emojis = ['❤️', '✨']) {
    emojis.forEach((em, idx) => {
      const span = document.createElement('span');
      span.className = 'fx-float-emoji';
      span.textContent = em;
      span.style.left = `${28 + Math.random() * 44}%`;
      span.style.top = `${30 + Math.random() * 32}%`;
      span.style.animationDelay = `${idx * 90}ms`;
      petFxBurst.appendChild(span);
      setTimeout(() => span.remove(), 1250);
    });
  }

  function renderStation() {
    const st = STATIONS[state.activePet];
    screenStation.classList.toggle('theme-fish', state.activePet === 'fish');
    screenStation.classList.toggle('theme-gecko', state.activePet === 'gecko');

    stationSpeakerName.textContent = st.speakerName;
    tabBadgeObserve.classList.toggle('hidden', !state.stamps[st.observeStampId]);
    tabBadgeFeed.classList.toggle('hidden', !state.stamps[st.feedStampId]);

    // Sync active tab + panels
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.mode === state.activeMode);
    });
    document.querySelectorAll('.mode-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${state.activeMode}`);
    });

    if (state.activeMode === 'observe') {
      stationModeHint.textContent = '🔍 關卡 A｜小小紀錄員';
      setStationPetExpression(st.defaultSticker);
      stationBubbleText.textContent = st.welcomeObserve;
      renderObservePanel(st);
    } else if (state.activeMode === 'feed') {
      stationModeHint.textContent = '🍽️ 關卡 B｜小飼養員';
      setStationPetExpression(st.defaultSticker);
      stationBubbleText.textContent = st.welcomeFeed;
      renderFeedPanel(st);
    } else {
      stationModeHint.textContent = '💬 同寵物傾計';
      setStationPetExpression('curious');
      stationBubbleText.textContent = st.welcomeChat;
      renderChatPanel(st);
    }
  }

  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      Audio.click();
      state.activeMode = tab.dataset.mode;
      saveState();
      renderStation();
    });
  });

  /* ---------- MODE A: REAL-WORLD OBSERVATION TREASURE HUNT ---------- */
  function renderObservePanel(st) {
    observeGuideText.textContent = st.observeGuide;
    observeFactBox.classList.add('hidden');
    observeOptionsGrid.innerHTML = '';

    const recorded = state.recordedObservations[st.id] || [];

    st.observeOptions.forEach((opt) => {
      const isDone = recorded.includes(opt.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `observe-card-btn${isDone ? ' is-recorded' : ''}`;
      btn.innerHTML = `
        ${isDone ? '<span class="observe-recorded-tag">⭐ 已紀錄</span>' : ''}
        <img class="observe-card-thumb" src="${STICKER_PATH[st.id](opt.sticker)}" alt="" draggable="false" />
        <div class="observe-card-text">
          <span class="observe-card-title">${opt.title}</span>
          <span class="observe-card-sub">${opt.sub}</span>
        </div>
      `;
      btn.addEventListener('click', () => handleObservePick(st, opt, btn));
      observeOptionsGrid.appendChild(btn);
    });
  }

  function handleObservePick(st, opt, btn) {
    Audio.correct();
    setStationPetExpression(opt.sticker, 'is-happy-pop');
    spawnPetFx(['⭐', '✨', '💡']);

    stationBubbleText.textContent = opt.bubble;
    observeFactText.textContent = opt.fact;
    observeFactBox.classList.remove('hidden');

    if (!state.recordedObservations[st.id].includes(opt.id)) {
      state.recordedObservations[st.id].push(opt.id);
    }
    btn.classList.add('is-recorded');
    if (!btn.querySelector('.observe-recorded-tag')) {
      const tag = document.createElement('span');
      tag.className = 'observe-recorded-tag';
      tag.textContent = '⭐ 已紀錄';
      btn.prepend(tag);
    }

    // Award Observe Stamp on first observation in this station!
    if (!state.stamps[st.observeStampId]) {
      awardStamp(
        st.observeStampId,
        STICKER_PATH[st.id](st.observeStampSticker),
        st.observeStampTitle,
        st.observeStampDesc
      );
    } else {
      saveState();
    }
  }

  /* ---------- MODE B: FEEDING CHALLENGE (2 CORRECT TO PASS) ---------- */
  function syncFeedProgressUI(st) {
    const fedList = state.fedCorrect[st.id] || [];
    const count = Math.min(2, fedList.length);
    const hearts = feedHeartsProgress.querySelectorAll('.feed-heart');
    hearts.forEach((h, i) => {
      const filled = i < count;
      h.textContent = filled ? '❤️' : '🤍';
      h.classList.toggle('is-filled', filled);
    });
    feedCountText.textContent = `${count} / 2`;
  }

  function renderFeedPanel(st) {
    syncFeedProgressUI(st);
    feedOptionsGrid.innerHTML = '';
    const fedList = state.fedCorrect[st.id] || [];

    st.foods.forEach((food) => {
      const alreadyFed = fedList.includes(food.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `food-btn${alreadyFed ? ' is-fed' : ''}`;
      btn.innerHTML = `
        <span class="food-emoji" aria-hidden="true">${food.emoji}</span>
        <span class="food-name">${food.name}${alreadyFed ? ' ✓' : ''}</span>
      `;
      btn.addEventListener('click', () => handleFoodTap(st, food, btn));
      feedOptionsGrid.appendChild(btn);
    });
  }

  function launchFlyingFood(fromEl, emoji, isCorrect, onArrive) {
    const startRect = fromEl.getBoundingClientRect();
    const targetRect = petCharacterStage.getBoundingClientRect();

    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;

    const el = document.createElement('div');
    el.className = 'flying-food-item';
    el.textContent = emoji;
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    flyingFoodLayer.appendChild(el);

    const duration = 520;
    const startTime = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const arcHeight = -110 * Math.sin(Math.PI * t);
      const x = startX + (endX - startX) * ease;
      const y = startY + (endY - startY) * ease + arcHeight;
      const scale = isCorrect ? 1.15 - 0.5 * t : 1.05;
      const rot = (isCorrect ? 360 : -220) * t;

      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`;

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        if (!isCorrect) {
          // Bounce away playfully
          el.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
          el.style.transform = 'translate(-50%, -50%) translate(70px, 60px) rotate(140deg) scale(0.5)';
          el.style.opacity = '0';
          setTimeout(() => el.remove(), 360);
        } else {
          el.remove();
        }
        onArrive();
      }
    }

    requestAnimationFrame(frame);
  }

  function handleFoodTap(st, food, btn) {
    if (feedAnimating) return;
    feedAnimating = true;
    Audio.pop();

    launchFlyingFood(btn, food.emoji, food.correct, () => {
      if (food.correct) {
        Audio.munch();
        setStationPetExpression(food.sticker, 'is-happy-pop');
        spawnPetFx(['❤️', '💖', '✨']);
        stationBubbleText.textContent = food.reply;

        const fedList = state.fedCorrect[st.id];
        if (!fedList.includes(food.id)) {
          fedList.push(food.id);
        }
        btn.classList.add('is-fed');
        btn.querySelector('.food-name').textContent = `${food.name} ✓`;
        syncFeedProgressUI(st);
        saveState();

        // Transition from eating face to big joyful hearts face
        setTimeout(() => {
          if (state.screen === 'station' && state.activePet === st.id && state.activeMode === 'feed') {
            setStationPetExpression(food.happySticker || 'happy');
          }
          feedAnimating = false;

          if (fedList.length >= 2 && !state.stamps[st.feedStampId]) {
            awardStamp(
              st.feedStampId,
              STICKER_PATH[st.id](st.feedStampSticker),
              st.feedStampTitle,
              st.feedStampDesc
            );
          }
        }, 680);
      } else {
        Audio.wrong();
        setStationPetExpression(food.sticker, 'is-shake');
        spawnPetFx(['💦', '❗']);
        stationBubbleText.textContent = food.reply;
        btn.classList.remove('is-wrong-flash');
        void btn.offsetWidth;
        btn.classList.add('is-wrong-flash');
        setTimeout(() => {
          feedAnimating = false;
        }, 480);
      }
    });
  }

  /* ---------- MODE C: CHAT WITH PET (OFFLINE + OPTIONAL AI) ---------- */
  function renderChatPanel(st) {
    chatQuestionsGrid.innerHTML = '';
    st.chatPresets.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-q-btn';
      btn.innerHTML = `
        <span class="chat-q-icon" aria-hidden="true">${item.icon}</span>
        <span>${item.question}</span>
      `;
      btn.addEventListener('click', () => {
        Audio.pop();
        chatQuestionsGrid.querySelectorAll('.chat-q-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        setStationPetExpression(item.sticker, 'is-happy-pop');
        spawnPetFx(['💬', '✨']);
        stationBubbleText.textContent = item.answer;
      });
      chatQuestionsGrid.appendChild(btn);
    });
  }

  function loadAiConfig() {
    try {
      return JSON.parse(localStorage.getItem(AI_CFG_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  async function askCustomQuestion(question) {
    const st = STATIONS[state.activePet];
    const cfg = loadAiConfig();

    setStationPetExpression('curious', 'is-happy-pop');
    stationBubbleText.textContent = `嗯...等我諗一諗你問嘅「${question}」先～`;

    // If teacher configured optional OpenAI-compatible endpoint & key, try it first
    if (cfg.endpoint && cfg.apiKey) {
      try {
        const res = await fetch(cfg.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.apiKey}`
          },
          body: JSON.stringify({
            model: cfg.model || 'gpt-4o-mini',
            max_tokens: 140,
            messages: [
              {
                role: 'system',
                content:
                  `你係幼稚園開放日科學室嘅可愛${st.name}（${st.speciesLine}），請用親切生動嘅香港廣東話口語、以第一身「我」回覆 3 至 6 歲小朋友嘅問題，限制喺 60 字以內，語氣溫暖有趣，方便現場學生助手朗讀。`
              },
              { role: 'user', content: question }
            ]
          })
        });
        if (res.ok) {
          const data = await res.json();
          const reply = data?.choices?.[0]?.message?.content?.trim();
          if (reply) {
            Audio.correct();
            setStationPetExpression('happy', 'is-happy-pop');
            spawnPetFx(['✨', '💛']);
            stationBubbleText.textContent = reply;
            return;
          }
        }
      } catch (_) {
        // Silently fall back to reliable offline Cantonese response
      }
    }

    // 100% reliable built-in offline cute Cantonese response
    setTimeout(() => {
      const offline = getOfflineSmartReply(state.activePet, question);
      Audio.correct();
      setStationPetExpression(offline.sticker, 'is-happy-pop');
      spawnPetFx(['✨', '💛']);
      stationBubbleText.textContent = offline.text;
    }, 320);
  }

  chatCustomForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = chatCustomInput.value.trim();
    if (!q) return;
    Audio.click();
    chatCustomInput.value = '';
    askCustomQuestion(q);
  });

  /* ==================== STAMP AWARD OVERLAY ==================== */
  function awardStamp(stampId, stickerSrc, title, desc) {
    state.stamps[stampId] = true;
    saveState();
    syncTopBarAndStamps();

    // Update station tab checkmarks immediately
    const st = STATIONS[state.activePet];
    if (st) {
      tabBadgeObserve.classList.toggle('hidden', !state.stamps[st.observeStampId]);
      tabBadgeFeed.classList.toggle('hidden', !state.stamps[st.feedStampId]);
    }

    const total = getEarnedStampCount();
    Audio.stamp();

    stampOverlayImg.src = stickerSrc;
    stampOverlayTitle.textContent = title;
    if (total === 4) {
      stampOverlayDesc.textContent = `${desc} 嘩！4 個電子印仔已經全部集齊啦，快啲領取「小小動物守護員證書」！`;
      btnStampContinue.textContent = '🏅 打開守護員證書！';
      pendingAfterStamp = () => {
        state.certCelebrated = true;
        saveState();
        showScreen('certificate');
      };
    } else {
      stampOverlayDesc.textContent = `${desc}（已收集 ${total} / 4 個印仔）`;
      btnStampContinue.textContent = '太好啦！繼續探險 ✨';
      pendingAfterStamp = null;
    }

    stampOverlay.classList.remove('hidden');
  }

  btnStampContinue.addEventListener('click', () => {
    Audio.pop();
    stampOverlay.classList.add('hidden');
    if (typeof pendingAfterStamp === 'function') {
      const fn = pendingAfterStamp;
      pendingAfterStamp = null;
      fn();
    }
  });

  /* ==================== REAL PHOTO MODAL ==================== */
  btnViewRealPhoto.addEventListener('click', () => {
    Audio.click();
    const st = STATIONS[state.activePet];
    photoModalTitle.textContent = `📸 課室真身：${st.name}`;
    photoModalSlot.dataset.pet = st.id;
    photoModalSlot.querySelector('.photo-fallback').className = `photo-fallback fallback-${st.id}`;
    photoModalImg.src = st.realPhoto;
    photoModalFallback.src = STICKER_PATH[st.id](st.defaultSticker);
    photoModalCaption.textContent = st.realPhotoCaption;
    hydratePhotoSlot(photoModalSlot);
    photoModal.classList.remove('hidden');
  });

  /* ==================== OPTIONAL AI SETTINGS MODAL ==================== */
  btnAiSettings.addEventListener('click', () => {
    Audio.click();
    const cfg = loadAiConfig();
    aiEndpointInput.value = cfg.endpoint || '';
    aiKeyInput.value = cfg.apiKey || '';
    aiModelInput.value = cfg.model || '';
    aiModal.classList.remove('hidden');
  });

  btnSaveAi.addEventListener('click', () => {
    Audio.correct();
    const cfg = {
      endpoint: aiEndpointInput.value.trim(),
      apiKey: aiKeyInput.value.trim(),
      model: aiModelInput.value.trim()
    };
    try {
      localStorage.setItem(AI_CFG_KEY, JSON.stringify(cfg));
    } catch (_) {}
    aiModal.classList.add('hidden');
  });

  /* ==================== STUDENT HELPER QUICK RESET ==================== */
  function performFullReset() {
    Audio.click();
    stopConfetti();
    state = createFreshState();
    saveState();
    resetModal.classList.add('hidden');
    stampOverlay.classList.add('hidden');
    showScreen('intro');
  }

  // Supports BOTH: quick tap -> safe confirmation modal, OR 2-second long-press -> direct reset
  let holdTimer = null;
  let didLongPressReset = false;

  function startHoldReset() {
    didLongPressReset = false;
    btnHelperReset.classList.add('is-holding');
    holdTimer = setTimeout(() => {
      didLongPressReset = true;
      btnHelperReset.classList.remove('is-holding');
      performFullReset();
    }, 2000);
  }

  function cancelHoldReset() {
    clearTimeout(holdTimer);
    holdTimer = null;
    btnHelperReset.classList.remove('is-holding');
  }

  btnHelperReset.addEventListener('pointerdown', startHoldReset);
  btnHelperReset.addEventListener('pointerup', cancelHoldReset);
  btnHelperReset.addEventListener('pointerleave', cancelHoldReset);
  btnHelperReset.addEventListener('pointercancel', cancelHoldReset);

  btnHelperReset.addEventListener('click', () => {
    if (didLongPressReset) {
      didLongPressReset = false;
      return;
    }
    Audio.click();
    resetModal.classList.remove('hidden');
  });

  btnConfirmReset.addEventListener('click', performFullReset);

  btnCertNext.addEventListener('click', () => {
    Audio.click();
    resetModal.classList.remove('hidden');
  });

  btnCertMap.addEventListener('click', () => {
    Audio.click();
    showScreen('map');
  });

  btnBackMap.addEventListener('click', () => {
    Audio.click();
    showScreen('map');
  });

  // Generic modal close buttons
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      Audio.click();
      const target = document.getElementById(el.dataset.closeModal);
      if (target) target.classList.add('hidden');
    });
  });

  /* ==================== MUTE TOGGLE & GESTURE UNLOCK ==================== */
  btnMute.addEventListener('click', () => {
    const nextMuted = !Audio.isMuted();
    Audio.setMuted(nextMuted);
    btnMute.classList.toggle('is-muted', nextMuted);
    btnMute.setAttribute('aria-pressed', String(nextMuted));
    muteIcon.textContent = nextMuted ? '🔇' : '🔊';
    muteLabel.textContent = nextMuted ? '靜音' : '有聲';
    if (!nextMuted) {
      Audio.unlock();
      Audio.click();
    }
  });

  window.addEventListener('pointerdown', () => Audio.unlock(), { passive: true });
  window.addEventListener('touchstart', () => Audio.unlock(), { passive: true });

  /* ==================== FULLSCREEN CONFETTI CELEBRATION ==================== */
  let confettiRaf = null;
  let confettiPieces = [];

  function startConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext('2d');
    if (!ctx) return;

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ['#fb7185', '#fbbf24', '#38bdf8', '#34d399', '#a78bfa', '#fb923c'];
    confettiPieces = Array.from({ length: 110 }, () => ({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * -confettiCanvas.height,
      w: 8 + Math.random() * 10,
      h: 12 + Math.random() * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2.2 + Math.random() * 3.4,
      vx: (Math.random() - 0.5) * 2.2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16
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
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * 0.65);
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

  /* ==================== INIT ==================== */
  hydrateAllPhotoSlots();
  showScreen(state.screen || 'intro');
})();
