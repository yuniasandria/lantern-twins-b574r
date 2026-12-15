// Hand-in entry: copy game/ + screenshots/ to the output dir and write
// dossier.json via the vendored kit helper (added unmodified at finalize).
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const gameDir = join(root, "game");
const screenshotsDir = join(root, "screenshots");

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, "game"), { recursive: true });
if (existsSync(screenshotsDir)) {
  cpSync(screenshotsDir, join(outDir, "screenshots"), { recursive: true });
}

const dossier = await buildDossier({ gameDir, screenshotsDir, outDir });
if (dossier !== undefined && dossier !== null) {
  const text = typeof dossier === "string" ? dossier : JSON.stringify(dossier);
  writeFileSync(join(outDir, "dossier.json"), text);
}
console.log("TWINLANTERN hand-in written to " + outDir);
