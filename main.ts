// One Emoji for the Market Today — u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
// Writes exactly one emoji, and nothing else, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The chosen emoji is the market-today read for Sunday 6 Dec 2026:
// Bitcoin flash-crashed through $50,000 (first time since Aug 2024) and dipped
// below $41,000 (first time since Jan 2024), while stocks sold off Friday
// (S&P -1.47%, Nasdaq -2.37%, Nvidia -7.8%). The headstone is the deadpan
// Tournament winner (20 candidates, 5 angles, pairwise + round-robin + final 3-way):
// 🪦 beat 🧨 and 🤮 — the epitaph for $50k is the sharpest, funniest,
// today-only read. Entry is 1 character, 4 bytes, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "🪦";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
