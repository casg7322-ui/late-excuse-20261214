// The Funniest One-Line Late Excuse — make.fun entry.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Gate (kit competition.yaml): UTF-8 text, 1-160 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I got stuck behind a wedding procession and now I'm in 300 photos, smiling, as Uncle Whoever.";

// In-code gate checks — fail loudly rather than submit an invalid entry.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const charCount = [...line].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry must be 1-160 characters, got ${charCount}`);
}
if (line !== line.trim() || line.includes("  ")) {
  throw new Error("entry must have single spaces and no outer padding");
}

// Beats in story order: procession, photo count, deadpan identity.
const beats = ["wedding procession", "300 photos", "Uncle Whoever"];
let at = -1;
for (const beat of beats) {
  const next = line.indexOf(beat);
  if (next <= at) throw new Error(`excuse beat missing or out of order: ${beat}`);
  at = next;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} chars + newline) to ${outputDir}`);
