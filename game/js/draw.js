// TWINLANTERN drawing: procedural vector objects + scene backdrops.
// Every object is painted from primitives; no images, no external assets.
"use strict";

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }
function ell(ctx, x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); }
function tri(ctx, x1, y1, x2, y2, x3, y3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
}
function stripeBand(ctx, w, y, h) {
  ctx.save();
  ctx.globalAlpha = 0.55; ctx.fillStyle = "#ffffff";
  ctx.fillRect(-w / 2, y, w, h);
  ctx.restore();
}

// Each painter draws centred on (0,0) inside a box of size s.
const PAINTERS = {
  lantern(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.72); ctx.lineTo(0, -s * 0.42); ctx.stroke();
    ctx.fillStyle = o.color; ell(ctx, 0, 0, s * 0.36, s * 0.44); ctx.fill();
    ctx.strokeStyle = "rgba(43,30,82,.55)"; ctx.lineWidth = 1.6;
    for (const k of [-0.2, 0, 0.2]) { ell(ctx, k * s, 0, s * 0.13, s * 0.44); ctx.stroke(); }
    if (o.stripes) stripeBand(ctx, s * 0.68, -s * 0.07, s * 0.14);
    ctx.fillStyle = "#2b1e52";
    ctx.fillRect(-s * 0.16, -s * 0.52, s * 0.32, s * 0.1);
    ctx.fillRect(-s * 0.16, s * 0.42, s * 0.32, s * 0.1);
    ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, s * 0.52); ctx.lineTo(0, s * 0.72); ctx.stroke();
    ctx.fillStyle = "rgba(255,240,190,.85)"; circ(ctx, -s * 0.12, -s * 0.16, s * 0.09); ctx.fill();
  },
  jar(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; rr(ctx, -s * 0.3, -s * 0.28, s * 0.6, s * 0.72, s * 0.14); ctx.fill();
    ctx.fillStyle = "#2b1e52"; ctx.fillRect(-s * 0.34, -s * 0.44, s * 0.68, s * 0.16);
    if (o.stripes) stripeBand(ctx, s * 0.6, -s * 0.02, s * 0.16);
    ctx.fillStyle = "rgba(255,255,255,.75)"; circ(ctx, 0, s * 0.12, s * 0.13); ctx.fill();
    ctx.fillStyle = o.color; circ(ctx, 0, s * 0.12, s * 0.07); ctx.fill();
  },
  crate(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; rr(ctx, -s * 0.42, -s * 0.34, s * 0.84, s * 0.68, 3); ctx.fill();
    ctx.strokeStyle = "rgba(43,30,82,.6)"; ctx.lineWidth = 2.4;
    ctx.strokeRect(-s * 0.42, -s * 0.34, s * 0.84, s * 0.68);
    ctx.beginPath();
    ctx.moveTo(-s * 0.42, -s * 0.34); ctx.lineTo(s * 0.42, s * 0.34);
    ctx.moveTo(s * 0.42, -s * 0.34); ctx.lineTo(-s * 0.42, s * 0.34);
    if (o.stripes) { ctx.moveTo(-s * 0.42, 0); ctx.lineTo(s * 0.42, 0); }
    ctx.stroke();
  },
  umbrella(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.48, Math.PI, 0); ctx.closePath(); ctx.fill();
    if (o.stripes) {
      ctx.fillStyle = "rgba(255,255,255,.65)";
      ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.3, Math.PI, 0); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.43); ctx.lineTo(0, s * 0.42);
    ctx.arc(s * 0.1, s * 0.42, s * 0.1, Math.PI, 0, true); ctx.stroke();
  },
  cup(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.34, -s * 0.3); ctx.lineTo(s * 0.34, -s * 0.3);
    ctx.lineTo(s * 0.26, s * 0.38); ctx.lineTo(-s * 0.26, s * 0.38); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = o.color; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.arc(s * 0.42, 0, s * 0.17, -1.2, 1.2); ctx.stroke();
    if (o.stripes) stripeBand(ctx, s * 0.62, -s * 0.08, s * 0.14);
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-s * 0.12, -s * 0.44);
    ctx.quadraticCurveTo(-s * 0.2, -s * 0.56, -s * 0.1, -s * 0.66); ctx.stroke();
  },
  kite(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    tri(ctx, 0, -s * 0.5, s * 0.36, 0, 0, s * 0.52); ctx.fill();
    ctx.globalAlpha = 0.72;
    tri(ctx, 0, -s * 0.5, -s * 0.36, 0, 0, s * 0.52); ctx.fill();
    ctx.globalAlpha = 1;
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, 0, 0, s * 0.11); ctx.fill(); }
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, s * 0.52);
    ctx.quadraticCurveTo(s * 0.22, s * 0.72, -s * 0.05, s * 0.88); ctx.stroke();
  },
  loaf(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; ell(ctx, 0, s * 0.05, s * 0.46, s * 0.3); ctx.fill();
    ctx.strokeStyle = "rgba(92,45,10,.75)"; ctx.lineWidth = 2.6;
    for (const k of [-0.24, 0, 0.24]) {
      ctx.beginPath(); ctx.moveTo(k * s - s * 0.07, -s * 0.16);
      ctx.lineTo(k * s + s * 0.07, -s * 0.02); ctx.stroke();
    }
    if (o.stripes) stripeBand(ctx, s * 0.8, s * 0.14, s * 0.1);
  },
  cupcake(ctx, o) {
    const s = o.s;
    ctx.fillStyle = "#bc6c25";
    ctx.beginPath();
    ctx.moveTo(-s * 0.32, 0); ctx.lineTo(s * 0.32, 0);
    ctx.lineTo(s * 0.22, s * 0.44); ctx.lineTo(-s * 0.22, s * 0.44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = o.color;
    circ(ctx, -s * 0.2, -s * 0.08, s * 0.2); ctx.fill();
    circ(ctx, s * 0.2, -s * 0.08, s * 0.2); ctx.fill();
    circ(ctx, 0, -s * 0.26, s * 0.22); ctx.fill();
    ctx.fillStyle = "#d90429"; circ(ctx, 0, -s * 0.48, s * 0.1); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#fff"; circ(ctx, -s * 0.18, -s * 0.2, s * 0.05); ctx.fill(); circ(ctx, s * 0.16, -s * 0.3, s * 0.05); ctx.fill(); }
  },
  croissant(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ell(ctx, 0, 0, s * 0.26, s * 0.32); ctx.fill();
    ell(ctx, -s * 0.32, s * 0.14, s * 0.18, s * 0.2); ctx.fill();
    ell(ctx, s * 0.32, s * 0.14, s * 0.18, s * 0.2); ctx.fill();
    ctx.strokeStyle = "rgba(92,45,10,.7)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, s * 0.2, -0.9, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, s * 0.2, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke();
  },
  pie(ctx, o) {
    const s = o.s;
    ctx.fillStyle = "#8d99ae"; ell(ctx, 0, s * 0.18, s * 0.48, s * 0.2); ctx.fill();
    ctx.fillStyle = o.color; ell(ctx, 0, s * 0.02, s * 0.42, s * 0.26); ctx.fill();
    if (o.stripes) {
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 3;
      for (const k of [-0.2, 0, 0.2]) { ctx.beginPath(); ctx.moveTo(k * s, -s * 0.2); ctx.lineTo(k * s, s * 0.22); ctx.stroke(); }
    }
    ctx.fillStyle = "#d90429"; circ(ctx, 0, -s * 0.24, s * 0.09); ctx.fill();
  },
  boat(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, s * 0.14); ctx.lineTo(s * 0.5, s * 0.14);
    ctx.lineTo(s * 0.32, s * 0.42); ctx.lineTo(-s * 0.32, s * 0.42); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, s * 0.14); ctx.lineTo(0, -s * 0.52); ctx.stroke();
    ctx.fillStyle = "#ffffff"; tri(ctx, s * 0.05, -s * 0.5, s * 0.05, s * 0.08, s * 0.42, s * 0.08); ctx.fill();
    if (o.stripes) stripeBand(ctx, s * 0.86, s * 0.2, s * 0.09);
  },
  buoy(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; circ(ctx, 0, 0, s * 0.36); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.fillRect(-s * 0.36, -s * 0.11, s * 0.72, s * 0.22);
    if (o.stripes) { ctx.fillStyle = o.color; ctx.fillRect(-s * 0.36, -s * 0.04, s * 0.72, s * 0.08); }
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 2.4; circ(ctx, 0, -s * 0.46, s * 0.1); ctx.stroke();
  },
  gull(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = o.color; ctx.lineWidth = s * 0.1; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(-s * 0.24, 0, s * 0.26, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(s * 0.24, 0, s * 0.26, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.fillStyle = "#ffb340"; tri(ctx, s * 0.06, s * 0.1, s * 0.3, s * 0.16, s * 0.06, s * 0.22); ctx.fill();
  },
  shell(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath(); ctx.arc(0, s * 0.16, s * 0.42, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(43,30,82,.55)"; ctx.lineWidth = 2.2;
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
      ctx.beginPath(); ctx.moveTo(0, s * 0.16);
      ctx.lineTo(Math.sin(a) * s * 0.42, s * 0.16 - Math.cos(a) * s * 0.42); ctx.stroke();
    }
    if (o.stripes) { ctx.beginPath(); ctx.arc(0, s * 0.16, s * 0.28, Math.PI, 0); ctx.stroke(); }
  },
  fish(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; ell(ctx, -s * 0.05, 0, s * 0.4, s * 0.24); ctx.fill();
    tri(ctx, s * 0.3, 0, s * 0.56, -s * 0.26, s * 0.56, s * 0.26); ctx.fill();
    if (o.stripes) stripeBand(ctx, s * 0.13, -s * 0.22, s * 0.44);
    ctx.fillStyle = "#ffffff"; circ(ctx, -s * 0.26, -s * 0.05, s * 0.09); ctx.fill();
    ctx.fillStyle = "#14213d"; circ(ctx, -s * 0.28, -s * 0.05, s * 0.045); ctx.fill();
  },
  suitcase(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; rr(ctx, -s * 0.44, -s * 0.3, s * 0.88, s * 0.62, s * 0.1); ctx.fill();
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 3;
    ctx.strokeRect(-s * 0.14, -s * 0.48, s * 0.28, s * 0.18);
    if (o.stripes) { ctx.fillStyle = "rgba(255,255,255,.65)"; ctx.fillRect(-s * 0.44, -s * 0.06, s * 0.88, s * 0.12); }
    ctx.fillStyle = "#ffd166"; circ(ctx, -s * 0.28, s * 0.12, s * 0.08); ctx.fill(); circ(ctx, s * 0.3, -s * 0.14, s * 0.07); ctx.fill();
  },
  clock(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; circ(ctx, 0, 0, s * 0.44); ctx.fill();
    ctx.fillStyle = "#fff8e7"; circ(ctx, 0, 0, s * 0.36); ctx.fill();
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * 0.26); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.2, s * 0.1); ctx.stroke();
    if (o.stripes) { ctx.fillStyle = o.color; circ(ctx, 0, -s * 0.3, s * 0.05); ctx.fill(); circ(ctx, 0, s * 0.3, s * 0.05); ctx.fill(); }
  },
  lamp(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.16, -s * 0.44); ctx.lineTo(s * 0.16, -s * 0.44);
    ctx.lineTo(s * 0.4, s * 0.06); ctx.lineTo(-s * 0.4, s * 0.06); ctx.closePath(); ctx.fill();
    if (o.stripes) stripeBand(ctx, s * 0.66, -s * 0.1, s * 0.1);
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, s * 0.06); ctx.lineTo(0, s * 0.42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.24, s * 0.46); ctx.lineTo(s * 0.24, s * 0.46); ctx.stroke();
    ctx.fillStyle = "rgba(255,240,190,.9)"; circ(ctx, 0, s * 0.12, s * 0.09); ctx.fill();
  },
  sign(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = "#2b1e52"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.1); ctx.lineTo(0, s * 0.5); ctx.stroke();
    ctx.fillStyle = o.color; rr(ctx, -s * 0.46, -s * 0.48, s * 0.92, s * 0.42, s * 0.08); ctx.fill();
    ctx.fillStyle = "#ffffff";
    tri(ctx, s * 0.08, -s * 0.38, s * 0.34, -s * 0.27, s * 0.08, -s * 0.16); ctx.fill();
    ctx.fillRect(-s * 0.34, -s * 0.32, s * 0.36, s * 0.1);
    if (o.stripes) ctx.fillRect(-s * 0.34, -s * 0.18, s * 0.24, s * 0.07);
  },
  window(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; rr(ctx, -s * 0.36, -s * 0.46, s * 0.72, s * 0.92, s * 0.3); ctx.fill();
    ctx.fillStyle = "#fff3b0"; rr(ctx, -s * 0.27, -s * 0.37, s * 0.54, s * 0.74, s * 0.22); ctx.fill();
    ctx.strokeStyle = o.color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.37); ctx.lineTo(0, s * 0.37);
    if (o.stripes) { ctx.moveTo(-s * 0.27, 0); ctx.lineTo(s * 0.27, 0); }
    ctx.stroke();
  },
  starfish(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? s * 0.48 : s * 0.22;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.85)"; circ(ctx, 0, 0, s * 0.08); ctx.fill();
    if (o.stripes) { circ(ctx, 0, -s * 0.26, s * 0.05); ctx.fill(); circ(ctx, -s * 0.24, s * 0.14, s * 0.05); ctx.fill(); circ(ctx, s * 0.24, s * 0.14, s * 0.05); ctx.fill(); }
  },
  plant(ctx, o) {
    const s = o.s;
    ctx.fillStyle = "#bc6c25";
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, s * 0.08); ctx.lineTo(s * 0.3, s * 0.08);
    ctx.lineTo(s * 0.22, s * 0.48); ctx.lineTo(-s * 0.22, s * 0.48); ctx.closePath(); ctx.fill();
    ctx.fillStyle = o.color;
    for (const a of [-0.85, -0.4, 0, 0.4, 0.85]) {
      ctx.save(); ctx.rotate(a);
      ell(ctx, 0, -s * 0.26, s * 0.13, s * 0.3); ctx.fill();
      ctx.restore();
    }
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, 0, -s * 0.34, s * 0.07); ctx.fill(); }
  },
  bubble(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = o.color; ctx.lineWidth = 3; circ(ctx, 0, 0, s * 0.34); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.8)"; circ(ctx, -s * 0.13, -s * 0.14, s * 0.09); ctx.fill();
    if (o.stripes) { ctx.strokeStyle = o.color; circ(ctx, s * 0.3, s * 0.28, s * 0.16); ctx.stroke(); }
  },
  crab(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; ell(ctx, 0, s * 0.08, s * 0.38, s * 0.26); ctx.fill();
    circ(ctx, -s * 0.46, -s * 0.22, s * 0.17); ctx.fill();
    circ(ctx, s * 0.46, -s * 0.22, s * 0.17); ctx.fill();
    ctx.strokeStyle = o.color; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    for (const k of [-1, 1]) for (const j of [0, 1, 2]) {
      ctx.beginPath(); ctx.moveTo(k * s * 0.3, s * (0.14 + j * 0.1));
      ctx.lineTo(k * s * 0.52, s * (0.24 + j * 0.12)); ctx.stroke();
    }
    ctx.fillStyle = "#ffffff"; circ(ctx, -s * 0.13, -s * 0.16, s * 0.09); ctx.fill(); circ(ctx, s * 0.13, -s * 0.16, s * 0.09); ctx.fill();
    ctx.fillStyle = "#14213d"; circ(ctx, -s * 0.13, -s * 0.16, s * 0.045); ctx.fill(); circ(ctx, s * 0.13, -s * 0.16, s * 0.045); ctx.fill();
  },
  gear(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.rotate((i * Math.PI) / 4);
      ctx.fillRect(-s * 0.09, -s * 0.5, s * 0.18, s * 0.24);
      ctx.restore();
    }
    circ(ctx, 0, 0, s * 0.36); ctx.fill();
    ctx.fillStyle = "#2b2118"; circ(ctx, 0, 0, s * 0.15); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, 0, -s * 0.26, s * 0.06); ctx.fill(); }
  },
  key(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = o.color; ctx.lineWidth = s * 0.13;
    circ(ctx, -s * 0.24, 0, s * 0.22); ctx.stroke();
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-s * 0.04, 0); ctx.lineTo(s * 0.46, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.3, 0); ctx.lineTo(s * 0.3, s * 0.22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.46, 0); ctx.lineTo(s * 0.46, s * 0.3); ctx.stroke();
  },
  book(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; rr(ctx, -s * 0.3, -s * 0.46, s * 0.6, s * 0.92, 3); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(s * 0.16, -s * 0.4, s * 0.09, s * 0.8);
    if (o.stripes) { ctx.fillStyle = "#ffd166"; ctx.fillRect(-s * 0.3, -s * 0.3, s * 0.6, s * 0.1); ctx.fillRect(-s * 0.3, s * 0.2, s * 0.6, s * 0.1); }
    ctx.fillStyle = "#ffffff"; circ(ctx, -s * 0.06, -s * 0.05, s * 0.1); ctx.fill();
  },
  globe(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; circ(ctx, 0, -s * 0.08, s * 0.38); ctx.fill();
    ctx.fillStyle = "#90e0a8";
    ell(ctx, -s * 0.14, -s * 0.2, s * 0.16, s * 0.11); ctx.fill();
    ell(ctx, s * 0.16, s * 0.06, s * 0.13, s * 0.16); ctx.fill();
    ctx.strokeStyle = "#bc6c25"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, s * 0.3); ctx.lineTo(0, s * 0.44); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.24, s * 0.48); ctx.lineTo(s * 0.24, s * 0.48); ctx.stroke();
  },
  flower(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = "#2d7a4f"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.quadraticCurveTo(s * 0.08, s * 0.2, 0, -s * 0.02); ctx.stroke();
    ctx.fillStyle = "#2d7a4f"; ell(ctx, -s * 0.16, s * 0.3, s * 0.16, s * 0.08); ctx.fill();
    ctx.fillStyle = o.color;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      circ(ctx, Math.cos(a) * s * 0.2, -s * 0.2 + Math.sin(a) * s * 0.2, s * 0.16); ctx.fill();
    }
    ctx.fillStyle = "#ffd166"; circ(ctx, 0, -s * 0.2, s * 0.13); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, 0, -s * 0.2, s * 0.06); ctx.fill(); }
  },
  pot(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.4, -s * 0.12); ctx.lineTo(s * 0.4, -s * 0.12);
    ctx.lineTo(s * 0.3, s * 0.42); ctx.lineTo(-s * 0.3, s * 0.42); ctx.closePath(); ctx.fill();
    ctx.fillRect(-s * 0.46, -s * 0.26, s * 0.92, s * 0.15);
    if (o.stripes) stripeBand(ctx, s * 0.72, s * 0.06, s * 0.12);
    ctx.strokeStyle = "#2d7a4f"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.26); ctx.lineTo(0, -s * 0.44); ctx.stroke();
    ctx.fillStyle = "#90e0a8"; ell(ctx, -s * 0.13, -s * 0.42, s * 0.14, s * 0.08); ctx.fill();
    ell(ctx, s * 0.13, -s * 0.42, s * 0.14, s * 0.08); ctx.fill();
  },
  bee(ctx, o) {
    const s = o.s;
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ell(ctx, -s * 0.08, -s * 0.3, s * 0.22, s * 0.12); ctx.fill();
    ell(ctx, s * 0.16, -s * 0.3, s * 0.18, s * 0.1); ctx.fill();
    ctx.fillStyle = o.color; ell(ctx, 0, 0, s * 0.4, s * 0.3); ctx.fill();
    ctx.fillStyle = "#2b1e52";
    ctx.fillRect(-s * 0.16, -s * 0.28, s * 0.13, s * 0.56);
    if (o.stripes) ctx.fillRect(s * 0.08, -s * 0.28, s * 0.13, s * 0.56);
    ctx.fillStyle = "#14213d"; circ(ctx, -s * 0.3, -s * 0.06, s * 0.06); ctx.fill();
  },
  mushroom(ctx, o) {
    const s = o.s;
    ctx.fillStyle = "#fefae0"; rr(ctx, -s * 0.14, -s * 0.02, s * 0.28, s * 0.44, s * 0.1); ctx.fill();
    ctx.fillStyle = o.color;
    ctx.beginPath(); ctx.arc(0, s * 0.02, s * 0.46, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffffff";
    circ(ctx, -s * 0.2, -s * 0.22, s * 0.08); ctx.fill();
    circ(ctx, s * 0.14, -s * 0.3, s * 0.06); ctx.fill();
    if (o.stripes) { circ(ctx, s * 0.3, -s * 0.12, s * 0.06); ctx.fill(); }
  },
  butterfly(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ell(ctx, -s * 0.26, -s * 0.16, s * 0.26, s * 0.18); ctx.fill();
    ell(ctx, s * 0.26, -s * 0.16, s * 0.26, s * 0.18); ctx.fill();
    ctx.globalAlpha = 0.75;
    ell(ctx, -s * 0.22, s * 0.18, s * 0.2, s * 0.14); ctx.fill();
    ell(ctx, s * 0.22, s * 0.18, s * 0.2, s * 0.14); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#2b1e52"; ell(ctx, 0, 0, s * 0.08, s * 0.34); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, -s * 0.28, -s * 0.18, s * 0.07); ctx.fill(); circ(ctx, s * 0.28, -s * 0.18, s * 0.07); ctx.fill(); }
  },
  chili(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, -s * 0.3);
    ctx.quadraticCurveTo(s * 0.34, -s * 0.34, s * 0.36, s * 0.14);
    ctx.quadraticCurveTo(s * 0.3, s * 0.44, -s * 0.06, s * 0.5);
    ctx.quadraticCurveTo(s * 0.14, s * 0.2, -s * 0.12, -s * 0.08);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#2d7a4f"; ctx.lineWidth = s * 0.1; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-s * 0.28, -s * 0.32); ctx.quadraticCurveTo(-s * 0.4, -s * 0.5, -s * 0.2, -s * 0.52); ctx.stroke();
    if (o.stripes) { ctx.fillStyle = "rgba(255,255,255,.7)"; ell(ctx, s * 0.14, -s * 0.12, s * 0.07, s * 0.16); ctx.fill(); }
  },
  plate(ctx, o) {
    const s = o.s;
    ctx.fillStyle = "#ffffff"; circ(ctx, 0, 0, s * 0.44); ctx.fill();
    ctx.strokeStyle = o.color; ctx.lineWidth = s * 0.08; circ(ctx, 0, 0, s * 0.36); ctx.stroke();
    ctx.fillStyle = o.color; circ(ctx, 0, 0, s * 0.2); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, 0, 0, s * 0.09); ctx.fill(); }
  },
  star(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? s * 0.48 : s * 0.2;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, 0, 0, s * 0.09); ctx.fill(); }
  },
  planet(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = "#ffd166"; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.ellipse(0, s * 0.06, s * 0.52, s * 0.16, -0.35, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = o.color; circ(ctx, 0, 0, s * 0.34); ctx.fill();
    if (o.stripes) stripeBand(ctx, s * 0.62, -s * 0.06, s * 0.12);
    ctx.fillStyle = "rgba(255,255,255,.7)"; circ(ctx, -s * 0.12, -s * 0.14, s * 0.08); ctx.fill();
  },
  telescope(ctx, o) {
    const s = o.s;
    ctx.save(); ctx.rotate(-0.6);
    ctx.fillStyle = o.color; rr(ctx, -s * 0.5, -s * 0.14, s * 0.95, s * 0.28, s * 0.08); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#ffd166"; ctx.fillRect(s * 0.24, -s * 0.14, s * 0.12, s * 0.28); }
    ctx.restore();
    ctx.strokeStyle = "#caf0f8"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, s * 0.1); ctx.lineTo(-s * 0.3, s * 0.52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, s * 0.1); ctx.lineTo(s * 0.3, s * 0.52); ctx.stroke();
  },
  moon(ctx, o) {
    const s = o.s;
    ctx.fillStyle = o.color; circ(ctx, 0, 0, s * 0.42); ctx.fill();
    ctx.fillStyle = "rgba(13,13,43,.92)"; circ(ctx, s * 0.2, -s * 0.12, s * 0.36); ctx.fill();
    if (o.stripes) { ctx.fillStyle = "#ffffff"; circ(ctx, -s * 0.3, s * 0.28, s * 0.06); ctx.fill(); }
  },
  comet(ctx, o) {
    const s = o.s;
    ctx.strokeStyle = o.color; ctx.lineCap = "round";
    for (const k of [-0.16, 0, 0.16]) {
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(s * 0.2, -s * 0.2 + k * s);
      ctx.lineTo(-s * 0.5, s * 0.34 + k * s); ctx.stroke();
    }
    ctx.fillStyle = "#ffffff"; circ(ctx, s * 0.26, -s * 0.26, s * 0.2); ctx.fill();
    ctx.fillStyle = o.color; circ(ctx, s * 0.26, -s * 0.26, s * 0.12); ctx.fill();
  },
};

function drawObject(ctx, o) {
  if (o.hidden) return;
  ctx.save();
  ctx.translate(o.x, o.y);
  ctx.rotate(o.rot || 0);
  ctx.scale(o.flip || 1, 1);
  // soft shadow so objects sit in the scene
  ctx.fillStyle = "rgba(0,0,0,.22)";
  ell(ctx, 2, o.s * 0.46, o.s * 0.36, o.s * 0.1); ctx.fill();
  (PAINTERS[o.type] || PAINTERS.lantern)(ctx, o);
  ctx.restore();
}

// Backdrop motifs: same twins, one shared stage per scene.
function drawBackdrop(ctx, scene, w, h, t) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const rnd = mulberry32(scene.seed * 3 + 5);
  ctx.save();
  if (scene.motif === "stalls" || scene.motif === "skyline" || scene.motif === "dome") {
    // distant rooftops + hanging string lights
    ctx.fillStyle = "rgba(0,0,0,.28)";
    for (let x = -10; x < w; x += 74) {
      const bh = 70 + rnd() * 90;
      ctx.fillRect(x, h - bh - 90, 66, bh + 90);
      tri(ctx, x - 4, h - bh - 90, x + 33, h - bh - 126, x + 70, h - bh - 90); ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,209,102,.5)"; ctx.lineWidth = 2;
    for (const yy of [26, 64]) {
      ctx.beginPath(); ctx.moveTo(0, yy);
      ctx.quadraticCurveTo(w / 2, yy + 42, w, yy); ctx.stroke();
      for (let i = 0; i <= 14; i++) {
        const px = (i / 14) * w;
        const py = yy + Math.sin((i / 14) * Math.PI) * 30 + 8;
        ctx.fillStyle = ["#ffd166", "#ff5964", "#4cc9f0", "#06d6a0"][i % 4];
        circ(ctx, px, py, 5 + Math.sin(t * 3 + i) * 1.2); ctx.fill();
      }
    }
    ctx.fillStyle = "#fff3b0"; circ(ctx, w - 66, 58, 26); ctx.fill();
    ctx.fillStyle = scene.sky[0]; circ(ctx, w - 54, 50, 22); ctx.fill();
  } else if (scene.motif === "shelves") {
    for (let r = 0; r < 7; r++) {
      const y = 96 + r * ((h - 116) / 6);
      ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(14, y, w - 28, 9);
      ctx.fillStyle = "rgba(255,255,255,.14)"; ctx.fillRect(14, y, w - 28, 3);
    }
    ctx.fillStyle = "rgba(0,0,0,.18)";
    for (let x = 30; x < w; x += 150) ctx.fillRect(x, 18, 10, h - 36);
  } else if (scene.motif === "waves" || scene.motif === "bubbles") {
    ctx.fillStyle = "rgba(255,255,255,.16)";
    circ(ctx, 84, 70, 34); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 3;
    for (let r = 0; r < 6; r++) {
      const y = 130 + r * 76;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const py = y + Math.sin(x / 46 + r * 1.7 + t * 0.7) * 7;
        if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
      }
      ctx.stroke();
    }
    if (scene.motif === "bubbles") {
      ctx.strokeStyle = "rgba(202,240,248,.6)"; ctx.lineWidth = 2;
      for (let i = 0; i < 26; i++) {
        const bx = rnd() * w, by = (rnd() * h + t * 14 * (0.5 + rnd())) % h;
        circ(ctx, bx, h - by, 3 + rnd() * 7); ctx.stroke();
      }
    }
  } else if (scene.motif === "rails") {
    ctx.fillStyle = "rgba(0,0,0,.3)";
    for (let x = 20; x < w; x += 118) { rr(ctx, x, 30, 84, 120, 40); ctx.fill(); }
    ctx.fillStyle = "rgba(255,243,176,.5)";
    for (let x = 20; x < w; x += 118) { rr(ctx, x + 8, 38, 68, 104, 34); ctx.fill(); }
    ctx.strokeStyle = "rgba(255,209,102,.55)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, h - 52); ctx.lineTo(w, h - 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, h - 30); ctx.lineTo(w, h - 30); ctx.stroke();
  } else if (scene.motif === "arches") {
    ctx.strokeStyle = "rgba(217,249,157,.4)"; ctx.lineWidth = 5;
    for (let x = 40; x < w; x += 128) {
      ctx.beginPath(); ctx.arc(x + 54, h - 60, 108, Math.PI, 0); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(217,249,157,.22)"; ctx.lineWidth = 3;
    for (const y of [110, 220, 330]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }
  // ground band
  ctx.fillStyle = scene.ground;
  ctx.globalAlpha = 0.55; ctx.fillRect(0, h - 34, w, 34); ctx.globalAlpha = 1;
  ctx.restore();
}
