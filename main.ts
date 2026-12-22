// Left on Read, One Sentence — writes one excuse sentence to entry.txt.
// Deterministic: no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const sentence =
  "I read it in the grocery store, rehearsed a perfect reply in the cereal aisle, got home and realized I had only answered you telepathically, and by then replying meant admitting I communicate by vibes.";

// Gate invariants: exactly one sentence, one terminal period, 1-240 chars,
// single line, no trailing newline in the written output.
const charCount = [...sentence].length;
if (
  charCount < 1 ||
  charCount > 240 ||
  !sentence.endsWith(".") ||
  sentence.slice(0, -1).includes(".") ||
  sentence.includes("\n") ||
  sentence.trim() !== sentence
) {
  throw new Error(`entry sentence violates gate: ${charCount} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");

// Keep scriptDir referenced so any future file reads stay script-relative.
void scriptDir;
