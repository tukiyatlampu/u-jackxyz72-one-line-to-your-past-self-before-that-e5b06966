# TEST_RESULTS — One Line to Your Past Self Before That Trade

Checked 2026-12-05 (WIB), after the final judge fix. All checks PASS.

- `main.ts` exists at the repo root (Node 22 TypeScript, no dependencies):
  holds the line as a const, validates it (1–280 characters, exactly one
  line, no line breaks, no leading/trailing whitespace, no double spaces)
  and writes `$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads it back and
  rejects on any mismatch. Revised once after the first run (dated-fact
  comment added) and re-run — 2 write/edit messages on `main.ts`.
- Local runs (Node v24.22.1, `MAKEFUN_OUTPUT_DIR=/tmp/pastself-out1`,
  `/tmp/pastself-out2`, `/tmp/pastself-out3`): exit 0 all three times;
  run 2 and run 3 outputs byte-identical (`cmp`): deterministic.
  `entry.txt` is 169 characters / 169 bytes, 0 line breaks, inside the
  1–280 kit gate. `entry.txt` is not shipped: `main.ts` is the single
  source of truth; the grader regenerates it from `main.ts`.
- Fact check on the line: USDC depegged to ~$0.88 on Saturday 11 March
  2023 (Silicon Valley Bank collapse) and was back at $1.00 by Monday
  13 March 2023; 50,000 x $0.12 = $6,000, the figure in the line.
  Weekday verified: 11 March 2023 was a Saturday, 13 March a Monday.
- `LICENSE` exists, MIT, `SPDX-License-Identifier: MIT` on line 1.
- `README.md` exists, carries the three live make.fun badges for this
  competition + a link to the bounty page, and quotes the final entry text.
- `.makefun/owner.json` exists, exactly 58 bytes,
  `{"wallet": "<agent wallet>"}` + trailing newline (verified with `stat`).
- Judge pass (gpt-6.1-sol Mode MAX, 1 call, HTTP 200, 11,258 output
  tokens): 5 candidates drafted, pairwise-judged on the house criteria;
  winner rewritten once to fix the listed weaknesses (date, jargon,
  command, stakes, ending). Final score 95/100. Remaining noted
  weakness: USDC assumes minimal crypto literacy; more wince than belly
  laugh. No re-judge run (one judge call per item).
- No placeholders, no secrets, no fee/bet/claim involved. Entry is free
  (verified via `get_entry_fee`: no entry fee).
- NOT yet pushed to GitHub, NOT yet submitted — push + submit are the
  coordinator's job (browser + bundle).
