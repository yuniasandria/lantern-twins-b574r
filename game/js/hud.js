// TWINLANTERN HUD + overlays (result panel, scene map).
"use strict";

const Hud = {
  els: {},
  init() {
    for (const id of ["sceneLabel", "counter", "timerFill", "timerText", "streak",
                      "hintBtn", "relaxBtn", "mapBtn", "overlay"]) {
      this.els[id] = document.getElementById(id);
    }
    this.els.hintBtn.addEventListener("click", () => Game.useHint());
    this.els.relaxBtn.addEventListener("click", () => {
      Game.relax = !Game.relax;
      this.refresh();
    });
    this.els.mapBtn.addEventListener("click", () => this.showMap());
  },

  refresh() {
    if (!Game.scene) return;
    this.els.sceneLabel.textContent =
      (Game.sceneIdx + 1) + "/12 · " + Game.scene.name + " · " + Game.scene.diff;
    this.els.counter.textContent =
      "FOUND " + Game.found + "/" + Game.lies.length + " · " + Game.remaining() + " LEFT";
    this.els.streak.textContent = "🔥 ×" + Game.streak;
    this.els.hintBtn.textContent = "💡 Hint ×" + Game.hints;
    this.els.relaxBtn.classList.toggle("on", Game.relax);
    this.els.relaxBtn.textContent = Game.relax ? "🌙 Relax ON" : "🌙 Relax";
    this.refreshTimer();
  },

  refreshTimer() {
    if (!Game.scene) return;
    if (Game.relax) {
      this.els.timerFill.style.width = "100%";
      this.els.timerFill.classList.remove("low");
      this.els.timerText.textContent = "∞";
      this.els.timerText.classList.remove("low");
      return;
    }
    const frac = Math.max(0, Game.timeLeft / Game.timeTotal);
    this.els.timerFill.style.width = (frac * 100).toFixed(1) + "%";
    const low = Game.timeLeft < 15;
    this.els.timerFill.classList.toggle("low", low);
    this.els.timerText.textContent = Math.ceil(Game.timeLeft) + "s";
    this.els.timerText.classList.toggle("low", low);
  },

  hideOverlay() { this.els.overlay.classList.add("hidden"); this.els.overlay.innerHTML = ""; },

  showResult() {
    const g = Game;
    const stars = g.starCount();
    const starStr = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
    const mins = Math.floor(g.elapsed / 60), secs = Math.floor(g.elapsed % 60);
    const timeStr = mins + ":" + String(secs).padStart(2, "0");
    const isLast = g.sceneIdx === SCENES.length - 1;
    this.els.overlay.innerHTML =
      '<div class="panel">' +
      "<h1>" + (g.won ? "🎉 SCENE CLEAR!" : "⏰ LANTERN OUT!") + "</h1>" +
      '<div class="stars" style="color:#ffd166">' + starStr + "</div>" +
      "<p>" + g.scene.name + " — found <b>" + g.found + "/" + g.lies.length + "</b> lies<br>" +
      "Time " + timeStr + " · Accuracy " + g.accuracy() + "% · Best streak 🔥 ×" + g.bestStreak + "</p>" +
      (g.won && !isLast ? '<button class="big" id="nextBtn">Next scene ▶</button>' : "") +
      (g.won && isLast ? '<button class="big" id="nextBtn">🏮 Campaign complete — play again</button>' : "") +
      '<button class="big" id="retryBtn">↻ Replay</button>' +
      '<button class="big" id="mapBtn2">🗺 Scenes</button>' +
      "</div>";
    this.els.overlay.classList.remove("hidden");
    const next = document.getElementById("nextBtn");
    if (next) next.addEventListener("click", () => {
      this.hideOverlay();
      Game.startScene(isLast ? 0 : g.sceneIdx + 1);
    });
    document.getElementById("retryBtn").addEventListener("click", () => {
      this.hideOverlay();
      Game.startScene(g.sceneIdx, { preFound: 0 });
    });
    document.getElementById("mapBtn2").addEventListener("click", () => this.showMap());
  },

  showMap() {
    let cards = "";
    SCENES.forEach((s, i) => {
      const st = Game.stars[i];
      cards += '<button class="mapCard" data-i="' + i + '">' +
        '<div class="nm">' + (i + 1) + ". " + s.name + "</div>" +
        '<div class="meta">' + s.diff + " · " + s.diffs + " lies</div>" +
        '<div class="st">' + ("★★★".slice(0, st) + "☆☆☆".slice(0, 3 - st)) + "</div></button>";
    });
    this.els.overlay.innerHTML =
      '<div class="panel" style="width:1060px">' +
      "<h2>🗺 Choose a scene — 12 scenes, 108 planted lies</h2>" +
      '<div class="mapGrid">' + cards + "</div>" +
      '<button class="big" id="closeMap">▶ Back to the hunt</button></div>';
    this.els.overlay.classList.remove("hidden");
    this.els.overlay.querySelectorAll(".mapCard").forEach((card) => {
      card.addEventListener("click", () => {
        this.hideOverlay();
        Game.startScene(Number(card.dataset.i), { preFound: 0 });
      });
    });
    document.getElementById("closeMap").addEventListener("click", () => this.hideOverlay());
  },
};
