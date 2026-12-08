/* =========================================================
   Web Audio API Procedural SFX Engine (No TTS)
   Synthesizes kid-friendly clicks, chimes, boings, stamps & fanfare
   ========================================================= */

window.PetAudio = (() => {
  'use strict';

  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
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

  function tone({
    freq = 520,
    endFreq = null,
    duration = 0.12,
    type = 'sine',
    volume = 0.15,
    delay = 0
  }) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  return {
    unlock,
    setMuted(val) {
      muted = Boolean(val);
    },
    isMuted() {
      return muted;
    },

    click() {
      tone({ freq: 580, endFreq: 760, duration: 0.08, type: 'triangle', volume: 0.13 });
    },

    pop() {
      tone({ freq: 420, endFreq: 840, duration: 0.11, type: 'sine', volume: 0.15 });
    },

    correct() {
      tone({ freq: 523.25, duration: 0.12, type: 'triangle', volume: 0.16, delay: 0 });
      tone({ freq: 659.25, duration: 0.12, type: 'triangle', volume: 0.16, delay: 0.09 });
      tone({ freq: 783.99, duration: 0.14, type: 'triangle', volume: 0.16, delay: 0.18 });
      tone({ freq: 1046.5, duration: 0.28, type: 'sine', volume: 0.17, delay: 0.27 });
    },

    wrong() {
      // Gentle playful cartoon wobble (never harsh)
      tone({ freq: 340, endFreq: 240, duration: 0.14, type: 'sine', volume: 0.14, delay: 0 });
      tone({ freq: 270, endFreq: 190, duration: 0.18, type: 'triangle', volume: 0.13, delay: 0.13 });
    },

    munch() {
      tone({ freq: 380, endFreq: 260, duration: 0.07, type: 'triangle', volume: 0.15, delay: 0 });
      tone({ freq: 440, endFreq: 310, duration: 0.07, type: 'triangle', volume: 0.15, delay: 0.11 });
      tone({ freq: 659.25, endFreq: 987.77, duration: 0.18, type: 'sine', volume: 0.15, delay: 0.22 });
    },

    stamp() {
      // Satisfying soft stamp thud + sparkling bell
      tone({ freq: 165, endFreq: 70, duration: 0.13, type: 'triangle', volume: 0.22, delay: 0 });
      tone({ freq: 587.33, duration: 0.12, type: 'sine', volume: 0.15, delay: 0.1 });
      tone({ freq: 880, duration: 0.14, type: 'sine', volume: 0.15, delay: 0.19 });
      tone({ freq: 1174.66, duration: 0.3, type: 'triangle', volume: 0.16, delay: 0.28 });
    },

    badgeUnlock() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        tone({ freq: f, duration: i === 3 ? 0.35 : 0.13, type: 'triangle', volume: 0.16, delay: i * 0.1 });
      });
    },

    fanfare() {
      const melody = [
        { f: 523.25, d: 0.13, t: 0.0 },
        { f: 659.25, d: 0.13, t: 0.11 },
        { f: 783.99, d: 0.13, t: 0.22 },
        { f: 1046.5, d: 0.22, t: 0.33 },
        { f: 783.99, d: 0.11, t: 0.54 },
        { f: 1046.5, d: 0.45, t: 0.65 }
      ];
      melody.forEach((n) => {
        tone({ freq: n.f, duration: n.d, type: 'triangle', volume: 0.18, delay: n.t });
        tone({ freq: n.f * 1.5, duration: n.d * 0.85, type: 'sine', volume: 0.07, delay: n.t + 0.02 });
      });
    }
  };
})();
