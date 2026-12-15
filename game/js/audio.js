// TWINLANTERN sound: tiny WebAudio synth, no audio files.
"use strict";

const Snd = (() => {
  let ctx = null;
  function ensure() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; }
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, gain, when) {
    const ac = ensure(); if (!ac) return;
    const t0 = ac.currentTime + (when || 0);
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(gain || 0.16, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(g); g.connect(ac.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }
  return {
    found(streak) { // rising chime, brighter with the streak
      const base = 660 + Math.min(streak, 8) * 55;
      tone(base, 0.16, "sine", 0.18);
      tone(base * 1.5, 0.22, "sine", 0.14, 0.07);
    },
    miss() { tone(150, 0.22, "square", 0.07); tone(110, 0.26, "square", 0.06, 0.05); },
    hint() { tone(1180, 0.3, "triangle", 0.12); tone(1560, 0.34, "triangle", 0.09, 0.1); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.34, "triangle", 0.16, i * 0.12)); },
    lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.36, "triangle", 0.14, i * 0.16)); },
    tick() { tone(980, 0.06, "sine", 0.05); },
  };
})();
