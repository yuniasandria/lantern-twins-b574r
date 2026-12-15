// TWINLANTERN scene definitions: 12 procedural scenes, seeded layout,
// registered mutations (the planted lies). Total differences: 108.
"use strict";

// Deterministic RNG so every player hunts the same twins.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// diffs per scene: 9+5+7+9+9+9+9+7+12+12+12+8 = 108
const SCENES = [
  { name: "Night Market", diff: "Easy", diffs: 9, seed: 1101, motif: "stalls",
    sky: ["#1b1040", "#3b1d63"], ground: "#2a1850", accent: "#ffb340",
    types: ["lantern", "lantern", "jar", "crate", "umbrella", "cup", "lantern", "kite"],
    palette: ["#ff5964", "#ffd166", "#06d6a0", "#4cc9f0", "#f72585", "#ffb340", "#90e0a8", "#ff8fa3"] },
  { name: "Bakery Shelf", diff: "Easy", diffs: 5, seed: 2202, motif: "shelves",
    sky: ["#4a2410", "#7a3b16"], ground: "#5d2d12", accent: "#ffd166",
    types: ["loaf", "cupcake", "jar", "croissant", "loaf", "cup", "pie", "jar"],
    palette: ["#f4a259", "#e76f51", "#ffd166", "#bc6c25", "#fefae0", "#dda15e", "#ff8fa3", "#90e0a8"] },
  { name: "Dawn Harbour", diff: "Easy", diffs: 7, seed: 3303, motif: "waves",
    sky: ["#ff9e6d", "#ffd9a0"], ground: "#1d6f8e", accent: "#ffffff",
    types: ["boat", "buoy", "gull", "crate", "lantern", "shell", "boat", "fish"],
    palette: ["#e63946", "#f1fa8c", "#457b9d", "#ffffff", "#ffb340", "#2a9d8f", "#ff8fa3", "#ffd166"] },
  { name: "Train Station", diff: "Medium", diffs: 9, seed: 4404, motif: "rails",
    sky: ["#232946", "#3d4470"], ground: "#2e3350", accent: "#ffd166",
    types: ["suitcase", "clock", "lamp", "sign", "crate", "cup", "suitcase", "window"],
    palette: ["#e63946", "#ffd166", "#4cc9f0", "#90e0a8", "#f72585", "#ffb340", "#cdbcf5", "#ffffff"] },
  { name: "Aquarium", diff: "Medium", diffs: 9, seed: 5505, motif: "bubbles",
    sky: ["#023e8a", "#0077b6"], ground: "#0353a4", accent: "#caf0f8",
    types: ["fish", "fish", "shell", "starfish", "plant", "bubble", "fish", "crab"],
    palette: ["#ffb340", "#ff5964", "#ffd166", "#06d6a0", "#f72585", "#4cc9f0", "#ff8fa3", "#fefae0"] },
  { name: "Clock Workshop", diff: "Medium", diffs: 9, seed: 6606, motif: "shelves",
    sky: ["#2b2118", "#4a3520"], ground: "#3a2a1a", accent: "#ffd166",
    types: ["clock", "gear", "clock", "jar", "key", "lamp", "gear", "cup"],
    palette: ["#ffd166", "#bc6c25", "#e76f51", "#fefae0", "#90e0a8", "#4cc9f0", "#ffb340", "#cdbcf5"] },
  { name: "Library", diff: "Medium", diffs: 9, seed: 7707, motif: "shelves",
    sky: ["#1f2a1e", "#33482f"], ground: "#27351f", accent: "#ffd166",
    types: ["book", "book", "lamp", "globe", "book", "cup", "plant", "book"],
    palette: ["#e63946", "#457b9d", "#2a9d8f", "#ffd166", "#f72585", "#bc6c25", "#90e0a8", "#cdbcf5"] },
  { name: "Rooftop Garden", diff: "Medium", diffs: 7, seed: 8808, motif: "skyline",
    sky: ["#7ec8e3", "#cdeffd"], ground: "#5a9367", accent: "#ffffff",
    types: ["plant", "flower", "pot", "bee", "flower", "plant", "kite", "pot"],
    palette: ["#ff5964", "#ffd166", "#f72585", "#ffb340", "#ffffff", "#90e0a8", "#ff8fa3", "#4cc9f0"] },
  { name: "Greenhouse", diff: "Hard", diffs: 12, seed: 9909, motif: "arches",
    sky: ["#14532d", "#2d7a4f"], ground: "#1e5c38", accent: "#d9f99d",
    types: ["plant", "flower", "pot", "mushroom", "plant", "butterfly", "flower", "jar"],
    palette: ["#ff5964", "#ffd166", "#f72585", "#ffb340", "#ffffff", "#90e0a8", "#4cc9f0", "#ff8fa3"] },
  { name: "Boat Dock", diff: "Hard", diffs: 12, seed: 10110, motif: "waves",
    sky: ["#0b3954", "#16697a"], ground: "#0e4d64", accent: "#ffd166",
    types: ["boat", "buoy", "crate", "lantern", "gull", "shell", "boat", "fish"],
    palette: ["#e63946", "#ffd166", "#ffffff", "#ffb340", "#2a9d8f", "#ff8fa3", "#f1fa8c", "#4cc9f0"] },
  { name: "Warung Kitchen", diff: "Hard", diffs: 12, seed: 11111, motif: "shelves",
    sky: ["#5c1a1b", "#8c2f39"], ground: "#6e2126", accent: "#ffd166",
    types: ["pot", "cup", "jar", "chili", "plate", "cup", "jar", "lamp"],
    palette: ["#ffd166", "#06d6a0", "#ff5964", "#4cc9f0", "#fefae0", "#ffb340", "#90e0a8", "#f72585"] },
  { name: "Observatory", diff: "Hard", diffs: 8, seed: 12112, motif: "dome",
    sky: ["#0d0d2b", "#25255e"], ground: "#1a1a42", accent: "#caf0f8",
    types: ["star", "planet", "telescope", "star", "moon", "comet", "star", "planet"],
    palette: ["#ffd166", "#ffffff", "#4cc9f0", "#ff8fa3", "#90e0a8", "#cdbcf5", "#ffb340", "#f72585"] },
];

const PANEL_W = 612, PANEL_H = 574;

// Lay out 84 named objects per panel on a jittered grid: dense enough to
// hide lies in, sparse enough that every object stays readable.
function layoutObjects(scene) {
  const rnd = mulberry32(scene.seed);
  const objs = [];
  const cols = 12, rows = 7;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 34 + c * ((PANEL_W - 68) / (cols - 1)) + (rnd() - 0.5) * 16;
      const y = 58 + r * ((PANEL_H - 116) / (rows - 1)) + (rnd() - 0.5) * 14;
      objs.push({
        x, y,
        s: 30 + rnd() * 20,                       // 30-50px, always >= 18px readable
        type: scene.types[Math.floor(rnd() * scene.types.length)],
        color: scene.palette[Math.floor(rnd() * scene.palette.length)],
        flip: rnd() < 0.5 ? 1 : -1,
        stripes: rnd() < 0.55,
        rot: (rnd() - 0.5) * 0.22,
      });
    }
  }
  return objs;
}

const MUTATION_KINDS = ["color", "missing", "shift", "resize", "flip", "pattern", "extra", "count"];

// Build the twin: clone the layout, then plant `scene.diffs` registered
// mutations on well-spread objects. Returns {left, right, lies:[{x,y,kind}]}.
function buildTwins(scene) {
  const rnd = mulberry32(scene.seed * 7 + 13);
  const left = layoutObjects(scene);
  const right = left.map((o) => ({ ...o }));
  const lies = [];
  const used = [];
  let guard = 0;
  while (lies.length < scene.diffs && guard++ < 4000) {
    const i = Math.floor(rnd() * left.length);
    const o = left[i];
    if (used.some((u) => Math.hypot(u.x - o.x, u.y - o.y) < 108)) continue;
    const kind = MUTATION_KINDS[lies.length % MUTATION_KINDS.length];
    const r = right[i];
    if (kind === "color") {
      const others = scene.palette.filter((p) => p !== o.color);
      r.color = others[Math.floor(rnd() * others.length)];
    } else if (kind === "missing") {
      r.hidden = true;
    } else if (kind === "shift") {
      r.x += o.x < PANEL_W / 2 ? 30 : -30;
      r.y += o.y < PANEL_H / 2 ? 20 : -20;
    } else if (kind === "resize") {
      r.s = o.s * 1.55;
    } else if (kind === "flip") {
      r.flip = -o.flip;
      if (o.type === "lantern" || o.type === "jar" || o.type === "pot" || o.type === "cup") {
        r.rot = o.rot + 0.85; // symmetric shapes tilt instead, still obvious
      }
    } else if (kind === "pattern") {
      r.stripes = !o.stripes;
      if (!r.stripes) r.color = o.color;
    } else if (kind === "extra") {
      // an extra twin appears beside the original on the right panel
      right.push({ ...o, x: o.x + 34, y: o.y + 16, s: o.s * 0.92 });
    } else if (kind === "count") {
      r.hidden = true;
      right.push({ ...o, x: o.x - 20, y: o.y + 22, s: o.s * 0.8 });
      right.push({ ...o, x: o.x + 22, y: o.y + 22, s: o.s * 0.8 });
    }
    used.push(o);
    lies.push({ x: o.x, y: o.y, kind, found: false, ringT: 0 });
  }
  return { left, right, lies };
}
