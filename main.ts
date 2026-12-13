/**
 * Auric Labyrinth — entry point (Node 22, standard library only).
 *
 * The game itself is a fully self-contained static page at game/index.html
 * (no network, no build step). Running this file validates the deliverable,
 * copies game/ and screenshots/ to the output directory (/output in the
 * grader; MAKEFUN_OUTPUT_DIR stands in for it locally) and writes
 * dossier.json there with the vendored make.fun library:
 *
 *   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 *   node main.ts --serve   # serve game/index.html on http://localhost:4173
 */
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameHtml: string = join(root, "game", "index.html");

function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}

if (!existsSync(gameHtml)) fail("game/index.html is missing");

const html: string = readFileSync(gameHtml, "utf8");
const checks: Array<[string, boolean]> = [
  ["has a <canvas> stage", html.includes('<canvas id="game"')],
  ["has a minimap chart", html.includes('<canvas id="minimap"')],
  ["generates a procedural maze", html.includes("recursive backtracker")],
  ["tracks time and steps", html.includes("hudTime") && html.includes("hudSteps")],
  ["has an exit portal", html.includes("drawPortal")],
  ["makes no network requests", !/https?:\/\//.test(html) && !html.includes("fetch(")],
];
for (const [name, ok] of checks) {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) fail(`validation failed: ${name}`);
}

const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the scorer would refuse (more than 4 screenshots or
// one over 256 KiB; more than 993 entries in game/, 48 MiB of game files, or
// a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`✓ wrote ${join(out, "dossier.json")} (${dossier.length} bytes)`);
} catch (err) {
  fail(`buildDossier refused this entry: ${err instanceof Error ? err.message : String(err)}`);
}

if (process.argv.includes("--serve")) {
  const port = 4173;
  createServer((_req, res) => {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(readFileSync(gameHtml));
  }).listen(port, () => console.log(`▶ http://localhost:${port}  (Ctrl+C to stop)`));
}
