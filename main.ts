// Potato Valley — make.fun entry builder.
//
// Copies the playable game and its screenshots into the output
// directory, verifies the game is fully offline (no network
// references in index.html), then builds dossier.json with the
// vendored makefun helper under this bounty's caps.
//
// Run with Node 22+:  node main.ts
// Output dir: $MAKEFUN_OUTPUT_DIR, else /output.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
} as const;

function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}

function copyTree(from: string, to: string): number {
  if (!existsSync(from)) fail(`missing input directory: ${from}`);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  let files = 0;
  const walk = (dir: string): void => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else files++;
    }
  };
  walk(to);
  return files;
}

/** The game must play offline from static files: reject any remote
 *  src/href, CSS url(), fetch/XHR/WebSocket, or protocol-relative
 *  reference hiding in index.html. */
function checkOffline(htmlPath: string): void {
  if (!existsSync(htmlPath)) fail(`missing ${htmlPath}`);
  const html = readFileSync(htmlPath, "utf8");
  const problems: string[] = [];
  const patterns: Array<[RegExp, string]> = [
    [/<(?:script|link|img|iframe|audio|video|source|embed|object)[^>]+(?:src|href|data)\s*=\s*["']\s*(?:https?:)?\/\//i, "remote element reference"],
    [/url\(\s*["']?\s*(?:https?:)?\/\//i, "remote CSS url()"],
    [/@import\s/i, "CSS @import"],
    [/\bfetch\s*\(/, "fetch() call"],
    [/XMLHttpRequest|WebSocket|EventSource/, "network API"],
    [/https?:\/\//i, "absolute http(s) URL"],
  ];
  for (const [re, what] of patterns) {
    const m = html.match(re);
    if (m) problems.push(`${what}: ${m[0].slice(0, 80)}`);
  }
  if (problems.length) fail(`index.html is not offline-clean:\n  - ${problems.join("\n  - ")}`);
  console.log(`✓ offline check passed (${Buffer.byteLength(html, "utf8")} bytes, no network references)`);
}

function main(): void {
  console.log("🥔 Potato Valley — building make.fun entry");
  console.log(`   source: ${root}`);
  console.log(`   output: ${outDir}`);

  checkOffline(join(root, "game", "index.html"));

  mkdirSync(outDir, { recursive: true });
  const gameFiles = copyTree(join(root, "game"), join(outDir, "game"));
  const shotFiles = copyTree(join(root, "screenshots"), join(outDir, "screenshots"));
  console.log(`✓ copied game/ (${gameFiles} file${gameFiles === 1 ? "" : "s"}) and screenshots/ (${shotFiles} files)`);

  const shots = readdirSync(join(root, "screenshots"))
    .filter((n) => /\.(jpe?g|png)$/i.test(n))
    .sort();
  if (shots.length > CAPS.screenshots.max) fail(`too many screenshots: ${shots.length} > ${CAPS.screenshots.max}`);
  for (const name of shots) {
    const bytes = statSync(join(root, "screenshots", name)).size;
    if (bytes > CAPS.screenshots.max_bytes)
      fail(`screenshot ${name} is ${bytes} bytes, over the ${CAPS.screenshots.max_bytes}-byte cap`);
    console.log(`   📸 ${name} — ${(bytes / 1024).toFixed(1)} KiB`);
  }

  // Every staged screenshot named in shots.json must really exist,
  // so the dossier never ships with a missing cover image.
  const manifestPath = join(root, "shots.json");
  if (existsSync(manifestPath)) {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as Array<{ name: string; query: string }>;
    for (const entry of manifest) {
      if (!shots.includes(entry.name))
        fail(`shots.json lists ${entry.name} (${entry.query}) but screenshots/ has no such file`);
    }
    console.log(`✓ shots.json manifest matches ${manifest.length} screenshot files`);
  }

  const dossier = buildDossier(root, { ...CAPS, screenshots: { ...CAPS.screenshots } });
  const dossierPath = join(outDir, "dossier.json");
  writeFileSync(dossierPath, dossier);
  const parsed = JSON.parse(Buffer.from(dossier).toString("utf8")) as {
    schema?: string; images?: unknown[]; text?: string;
  };
  console.log(`✓ dossier.json written (${dossier.length} bytes, schema ${parsed.schema ?? "?"}, ` +
    `${parsed.images?.length ?? 0} images, ${Buffer.byteLength(parsed.text ?? "", "utf8")} text bytes)`);
  console.log("Done. Open game/index.html in a desktop browser to play — no server needed.");
}

main();
