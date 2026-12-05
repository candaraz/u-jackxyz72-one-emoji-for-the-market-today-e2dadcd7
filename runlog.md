# Run log — One Emoji for the Market Today (run2)

- Competition: u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7, closes 2026-12-06T16:20:00Z
- Candidates: 20 emojis across 5 angles (crash/freefall, bloodbath/pain, capitulation/panic, flash-crash specific, AI selloff/gold contrast)
- Tournament: pairwise groups with both orderings → winners round-robin → punch-up → final 3-way (🪦 vs 🧨 vs 🤮)
- Winner: 🪦 (headstone)
- Market fact: BTC flash-crashed below $50,000 (first time since Aug 2024) and below $41,000 (first time since Jan 2024), ~-15% in 24h, market cap under $1T; S&P -1.47% Friday (below 200-day MA), Nasdaq -2.37%, Nvidia -7.8%, VIX +17%. The headstone = RIP $50k.
- Newline decision: NO trailing newline. Gate counts characters (1–280, not only whitespace) so a newline would pass the gate, but criterion 1 demands "exactly one emoji and nothing else — no words, no other characters", the judge sees the entry exactly as submitted, and the tie-break favours fewer bytes (4 vs 5).
- Verification: ran main.ts twice with node (MAKEFUN_OUTPUT_DIR pointed at two temp dirs); both runs exited cleanly (exit 0) and produced byte-identical entry.txt containing exactly 🪦 (4 bytes: f0 9f aa a6, no newline). Confirmed via od + cmp.
