// Sell Ice to a Penguin in One Line
// u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Writes a single 160-character pitch line to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text of 1-199 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gentoo penguins propose with a pebble — propose with this instead: a cube that catches the light like a diamond and says you searched the whole glacier for her.";

// Gate check: the entry must be 1-199 characters, not only whitespace,
// and a single line (no newline characters — the judge reads one line).
// It must also have no leading or trailing whitespace: a stray space at
// either end would silently burn part of the 199-character budget and
// make the line look padded.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.trim().length === 0 ||
  ENTRY !== ENTRY.trim() ||
  /[\r\n]/.test(ENTRY)
) {
  throw new Error(
    `entry must be a single line of 1-199 non-whitespace characters, got ${ENTRY.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${join(outputDir, "entry.txt")}`);
