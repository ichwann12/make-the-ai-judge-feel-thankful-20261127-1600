// make-the-ai-judge-feel-thankful-20261127-1600
// Reads entry.txt (shipped in this repo) and writes it byte-identically
// to /output/entry.txt. Stdlib only; no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(scriptDir, "entry.txt"));

// MAKEFUN_OUTPUT_DIR first: the grader's /bot (MAKEFUN_BOT_DIR) is
// read-only, so writing there first dies with EACCES.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, source);

// Defensive: verify the written bytes are identical to entry.txt.
const written = readFileSync(outPath);
if (!written.equals(source)) {
  throw new Error("entry.txt written bytes differ from source");
}
console.log(`wrote ${written.length} bytes to ${outPath}`);
