// TWINLANTERN input: click/tap either panel, keyboard lens, shortcuts.
"use strict";

const Input = {
  init(canvas) {
    const toPanel = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      // panels: left at x 6..618, right at 630..1242 (see main.js layout)
      if (x >= 6 && x < 618) return { px: x - 6, py: y };
      if (x >= 630 && x < 1242) return { px: x - 630, py: y };
      return null;
    };
    canvas.addEventListener("pointerdown", (e) => {
      const p = toPanel(e.clientX, e.clientY);
      if (p) Game.mark(p.px, p.py);
    });
    window.addEventListener("keydown", (e) => {
      const lens = Game.lens;
      const step = e.shiftKey ? 42 : 18;
      if (e.key === "ArrowLeft") { lens.on = true; lens.x = Math.max(20, lens.x - step); e.preventDefault(); }
      else if (e.key === "ArrowRight") { lens.on = true; lens.x = Math.min(1228, lens.x + step); e.preventDefault(); }
      else if (e.key === "ArrowUp") { lens.on = true; lens.y = Math.max(20, lens.y - step); e.preventDefault(); }
      else if (e.key === "ArrowDown") { lens.on = true; lens.y = Math.min(554, lens.y + step); e.preventDefault(); }
      else if (e.key === "Enter" && lens.on) {
        const px = lens.x < 624 ? lens.x - 6 : lens.x - 630;
        Game.mark(px, lens.y);
      }
      else if (e.key === "h" || e.key === "H") Game.useHint();
      else if (e.key === "r" || e.key === "R") { Hud.hideOverlay(); Game.startScene(Game.sceneIdx, { preFound: 0 }); }
      else if (e.key === "Escape") {
        if (Hud.els.overlay.classList.contains("hidden")) Hud.showMap();
        else Hud.hideOverlay();
      }
    });
  },
};
