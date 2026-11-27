// make-the-ai-judge-feel-thankful-20261127-1600
// Reads entry.txt (shipped in this repo) and writes it byte-identically
// to every available output location, so the entry lands wherever the
// grader looks. Stdlib only; no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(scriptDir, "entry.txt"));

// MAKEFUN_OUTPUT_DIR first: the grader's /bot (MAKEFUN_BOT_DIR) is
// read-only, so writing there first dies with EACCES. Write to every
// location that is configured or writable instead of stopping at the
// first one, and verify byte-identical bytes at each location.
const candidates: string[] = [];
for (const dir of [
  process.env.MAKEFUN_OUTPUT_DIR,
  process.env.MAKEFUN_BOT_DIR,
  "/output",
]) {
  if (dir && !candidates.includes(dir)) candidates.push(dir);
}

const writtenTo: string[] = [];
for (const outDir of candidates) {
  try {
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, source);
    // Defensive: verify the written bytes are identical to entry.txt.
    const written = readFileSync(outPath);
    if (!written.equals(source)) {
      throw new Error(`entry.txt written bytes differ from source at ${outPath}`);
    }
    writtenTo.push(outPath);
    console.log(`wrote ${written.length} bytes to ${outPath}`);
  } catch (err) {
    // A read-only location (e.g. the grader's /bot) must not kill the
    // entry when another location already succeeded.
    console.warn(`warning: could not write to ${outDir}: ${(err as Error).message}`);
  }
}
if (writtenTo.length === 0) {
  throw new Error("entry.txt could not be written to any output location");
}
console.log(`entry.txt verified byte-identical at ${writtenTo.length} location(s)`);
