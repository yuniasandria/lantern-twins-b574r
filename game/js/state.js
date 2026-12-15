// TWINLANTERN hunt state: scene, lies, timer, hints, streak, stars.
"use strict";

const Game = {
  sceneIdx: 0,
  scene: null,
  left: [], right: [], lies: [],
  found: 0, hints: 3, streak: 0, bestStreak: 0,
  clicks: 0, misses: 0,
  timeLeft: 0, timeTotal: 0, elapsed: 0,
  relax: false, over: false, won: false,
  hintLie: null, hintT: 0,
  shakeT: 0, flashT: 0, flashText: "",
  lens: { x: 306, y: 287, on: false },
  stars: new Array(12).fill(0),
  lastTickSec: -1,

  startScene(idx, opts) {
    opts = opts || {};
    this.sceneIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
    this.scene = SCENES[this.sceneIdx];
    const twins = buildTwins(this.scene);
    this.left = twins.left; this.right = twins.right; this.lies = twins.lies;
    this.found = 0; this.hints = 3; this.streak = 0; this.bestStreak = 0;
    this.clicks = 0; this.misses = 0;
    this.timeTotal = 55 + this.scene.diffs * 9;
    this.timeLeft = this.timeTotal; this.elapsed = 0;
    this.over = false; this.won = false;
    this.hintLie = null; this.hintT = 0; this.shakeT = 0; this.flashT = 0;
    this.lastTickSec = -1;
    // Tutorial visual: the first scene opens mid-hunt with 4 lies already
    // ringed, so the mechanic reads instantly (cover state).
    const pre = opts.preFound !== undefined ? opts.preFound
      : (this.sceneIdx === 0 ? 4 : 0);
    for (let i = 0; i < Math.min(pre, this.lies.length); i++) {
      this.lies[i].found = true; this.lies[i].ringT = 1; this.found++;
    }
    if (opts.timeFrac !== undefined) this.timeLeft = this.timeTotal * opts.timeFrac;
    if (opts.streak) { this.streak = opts.streak; this.bestStreak = opts.streak; }
    if (opts.hints !== undefined) this.hints = opts.hints;
    Hud.refresh();
  },

  remaining() { return this.lies.length - this.found; },

  // Mark a point (panel-local coords). Returns "found" | "miss" | "done".
  mark(px, py) {
    if (this.over) return "done";
    this.clicks++;
    let best = null, bestD = 46;
    for (const lie of this.lies) {
      if (lie.found) continue;
      const d = Math.hypot(lie.x - px, lie.y - py);
      if (d < bestD) { bestD = d; best = lie; }
    }
    if (best) {
      best.found = true; best.ringT = 0;
      this.found++; this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      if (this.hintLie === best) { this.hintLie = null; this.hintT = 0; }
      Snd.found(this.streak);
      this.flash(this.remaining() === 0 ? "ALL LIES RINGED!" :
        ["GOT IT!", "RINGED!", "SPOTTED!", "TWIN LIE!"][this.found % 4] +
        "  " + this.remaining() + " LEFT");
      if (this.remaining() === 0) this.finish(true);
      Hud.refresh();
      return "found";
    }
    this.misses++; this.streak = 0; this.shakeT = 0.45;
    if (!this.relax) this.timeLeft = Math.max(0, this.timeLeft - 5);
    Snd.miss();
    this.flash(this.relax ? "NOT A LIE" : "MISCICK −5s".replace("MISCICK", "MISCLICK"));
    Hud.refresh();
    return "miss";
  },

  useHint() {
    if (this.over || this.hints <= 0) return false;
    const open = this.lies.filter((l) => !l.found);
    if (!open.length) return false;
    this.hints--;
    this.hintLie = open[Math.floor(Math.random() * open.length)];
    this.hintT = 3.2;
    Snd.hint();
    Hud.refresh();
    return true;
  },

  flash(text) { this.flashText = text; this.flashT = 1.15; },

  accuracy() {
    return this.clicks === 0 ? 100 : Math.round((this.found / this.clicks) * 100);
  },

  starCount() {
    if (!this.won) return 0;
    let s = 1;
    if (this.accuracy() >= 70) s++;
    if (this.relax || this.timeLeft >= this.timeTotal * 0.25) s++;
    return s;
  },

  finish(won) {
    this.over = true; this.won = won;
    if (won) {
      const s = this.starCount();
      if (s > this.stars[this.sceneIdx]) this.stars[this.sceneIdx] = s;
      Snd.win();
    } else {
      Snd.lose();
    }
    Hud.showResult();
    Hud.refresh();
  },

  update(dt) {
    for (const lie of this.lies) if (lie.found && lie.ringT < 1) lie.ringT = Math.min(1, lie.ringT + dt * 2.6);
    if (this.hintT > 0) { this.hintT -= dt; if (this.hintT <= 0) this.hintLie = null; }
    if (this.shakeT > 0) this.shakeT -= dt;
    if (this.flashT > 0) this.flashT -= dt;
    if (this.over) return;
    this.elapsed += dt;
    if (!this.relax) {
      this.timeLeft -= dt;
      const sec = Math.ceil(this.timeLeft);
      if (sec <= 10 && sec >= 1 && sec !== this.lastTickSec) { this.lastTickSec = sec; Snd.tick(); }
      if (this.timeLeft <= 0) { this.timeLeft = 0; this.finish(false); }
    }
    Hud.refreshTimer();
  },
};
