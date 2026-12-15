// TWINLANTERN bootstrap + render loop: two twin panels, rings on both,
// hint pulse, misclick shake, keyboard lens, flash messages.
"use strict";

const canvas = document.getElementById("cv");
const ctx = canvas.getContext("2d");
const LEFT_X = 6, RIGHT_X = 630, PANEL_Y = 0;

function drawRing(x, y, t, scale) {
  const r = 34 * scale * (1 + Math.sin(t * 4) * 0.05);
  ctx.save();
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 6;
  ctx.shadowColor = "rgba(255,209,102,.9)"; ctx.shadowBlur = 12;
  circ(ctx, x, y, r); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#d90429"; ctx.lineWidth = 3;
  circ(ctx, x, y, r + 6); ctx.stroke();
  // check badge
  ctx.fillStyle = "#06d6a0";
  circ(ctx, x + r * 0.72, y - r * 0.72, 11); ctx.fill();
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + r * 0.72 - 5, y - r * 0.72);
  ctx.lineTo(x + r * 0.72 - 1.5, y - r * 0.72 + 4);
  ctx.lineTo(x + r * 0.72 + 5.5, y - r * 0.72 - 4.5);
  ctx.stroke();
  ctx.restore();
}

function drawPanel(objects, ox, t) {
  ctx.save();
  ctx.beginPath(); ctx.rect(ox, PANEL_Y, PANEL_W, PANEL_H); ctx.clip();
  ctx.translate(ox, PANEL_Y);
  drawBackdrop(ctx, Game.scene, PANEL_W, PANEL_H, t);
  for (const o of objects) drawObject(ctx, o);
  // found rings + hint pulse, identical on both twins
  for (const lie of Game.lies) {
    if (lie.found) {
      const ease = 1 - Math.pow(1 - lie.ringT, 3);
      drawRing(lie.x, lie.y, t, 0.4 + 0.6 * ease);
    }
  }
  if (Game.hintLie && Game.hintT > 0) {
    const p = (t * 1.4) % 1;
    ctx.save();
    ctx.fillStyle = "rgba(76,201,240,.22)";
    circ(ctx, Game.hintLie.x, Game.hintLie.y, 38 + Math.sin(t * 6) * 5); ctx.fill();
    ctx.strokeStyle = "rgba(76,201,240," + (0.35 + 0.65 * (1 - p)) + ")";
    ctx.lineWidth = 6;
    circ(ctx, Game.hintLie.x, Game.hintLie.y, 24 + p * 44); ctx.stroke();
    ctx.strokeStyle = "#4cc9f0"; ctx.lineWidth = 5;
    circ(ctx, Game.hintLie.x, Game.hintLie.y, 34 + Math.sin(t * 6) * 4); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.6;
    circ(ctx, Game.hintLie.x, Game.hintLie.y, 42 + Math.sin(t * 6) * 4); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(255,179,64,.85)"; ctx.lineWidth = 3;
  rr(ctx, ox + 1.5, PANEL_Y + 1.5, PANEL_W - 3, PANEL_H - 3, 12); ctx.stroke();
}

let lastTs = 0;
function frame(ts) {
  const t = ts / 1000;
  const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
  lastTs = ts;
  Game.update(dt);

  ctx.fillStyle = "#1d1440";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  if (Game.shakeT > 0) {
    const m = Game.shakeT * 16;
    ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m * 0.6);
  }
  drawPanel(Game.left, LEFT_X, t);
  drawPanel(Game.right, RIGHT_X, t);
  // centre divider lanterns
  for (let y = 34; y < PANEL_H; y += 64) {
    ctx.fillStyle = "#ffb340"; circ(ctx, 624, y, 4.5); ctx.fill();
  }
  // keyboard lens
  if (Game.lens.on) {
    ctx.strokeStyle = "#4cc9f0"; ctx.lineWidth = 3.4;
    circ(ctx, Game.lens.x, Game.lens.y, 30); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(Game.lens.x - 42, Game.lens.y); ctx.lineTo(Game.lens.x - 18, Game.lens.y);
    ctx.moveTo(Game.lens.x + 18, Game.lens.y); ctx.lineTo(Game.lens.x + 42, Game.lens.y);
    ctx.moveTo(Game.lens.x, Game.lens.y - 42); ctx.lineTo(Game.lens.x, Game.lens.y - 18);
    ctx.moveTo(Game.lens.x, Game.lens.y + 18); ctx.lineTo(Game.lens.x, Game.lens.y + 42);
    ctx.stroke();
  }
  // flash message
  if (Game.flashT > 0) {
    const a = Math.min(1, Game.flashT / 0.4);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.font = "900 44px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    const w = ctx.measureText(Game.flashText).width + 56;
    ctx.fillStyle = "rgba(20,12,48,.88)";
    rr(ctx, 624 - w / 2, 24, w, 64, 16); ctx.fill();
    ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#ffd166";
    ctx.fillText(Game.flashText, 624, 70);
    ctx.restore();
  }
  ctx.restore();
  requestAnimationFrame(frame);
}

// Boot: cover drops straight into the hunt (scene 1, 4/9 ringed, ~60% clock).
Hud.init();
Input.init(canvas);
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
if (shot === "hint") {
  Game.startScene(8, { preFound: 2, hints: 2, streak: 2 });
  Game.timeLeft = 12; // timer in the red
  Game.hintLie = Game.lies.find((l) => !l.found);
  Game.hintT = 99;
  Hud.refresh();
} else if (shot === "map") {
  Game.stars = [3, 3, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0];
  Game.startScene(0, { timeFrac: 0.6, streak: 4 });
  Hud.showMap();
} else if (shot === "complete") {
  Game.startScene(0, { preFound: 9, hints: 1, streak: 9 });
  Game.clicks = 11; Game.misses = 2; Game.elapsed = 64;
  Game.timeLeft = Game.timeTotal * 0.42;
  Game.finish(true);
} else if (params.has("scene")) {
  Game.startScene(Number(params.get("scene")) || 0, { preFound: 0 });
} else {
  Game.startScene(0, { timeFrac: 0.6, streak: 4 });
  Game.flash("5 LIES STILL HIDING!");
}
requestAnimationFrame(frame);
