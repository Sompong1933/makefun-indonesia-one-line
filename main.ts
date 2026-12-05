// make.fun bounty entry: "Indonesia in One Line"
// Writes a single-line Indonesia promotion to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
// The line hooks a true story — the Dutch traded Manhattan for Banda nutmeg —
// then invites the reader to the volcano island where it still grows.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The Dutch once traded Manhattan for a speck of Banda nutmeg — come taste it where it still grows, on a volcano island where the sea is so clear you can count the fish from your boat. Indonesia is waiting.";

// The bounty gate requires 1-280 characters, a single line, not whitespace-only.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the validated line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
