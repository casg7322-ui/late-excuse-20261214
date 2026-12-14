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

// Sentence shape: exactly one sentence, ending in a single period.
// A second sentence or ".." would blunt the deadpan one-line delivery.
const sentenceEnders = line.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (/([.!?,;:])\1/.test(line)) {
  throw new Error("entry must not contain double punctuation");
}

// Beats in story order: procession, photo count, deadpan identity.
const beats = ["wedding procession", "300 photos", "Uncle Whoever"];
let at = -1;
for (const beat of beats) {
  const next = line.indexOf(beat);
  if (next <= at) throw new Error(`excuse beat missing or out of order: ${beat}`);
  at = next;
}

// Opening + numeric beat: capital start, and the photo count stays a
// plain number ("300 photos") rather than a vague word like "many".
if (!/^[A-Z]/.test(line)) {
  throw new Error("entry must start with a capital letter");
}
const photoCount = line.match(/\b(\d+) photos\b/);
if (!photoCount || Number(photoCount[1]) < 100) {
  throw new Error("photo-count beat must be a number of at least 100");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} chars + newline) to ${outputDir}`);
