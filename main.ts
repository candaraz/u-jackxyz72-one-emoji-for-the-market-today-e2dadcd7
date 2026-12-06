// One Emoji for the Market Today — v2.
// Sunday 6 December 2026: Bitcoin has slid under $43,000, down about a fifth
// in a day and a quarter in a week, on the week's defining story — the NSA,
// White House and CISA warning that AI discoveries could break the
// cryptography that secures Bitcoin wallets. The market's fear is not just
// that prices fell; it is that the locks themselves might be picked.
// One glyph, no words, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI_FOR_TODAY = "\u{1F513}";

// The gate wants 1–280 characters of non-blank UTF-8 text, and the brief
// wants exactly one emoji: refuse to write anything else.
if ([...EMOJI_FOR_TODAY].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EMOJI_FOR_TODAY, "utf8");
