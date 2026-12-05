// One Line to Your Past Self Before That Trade — program/v1 entrypoint.
// Holds the line as a const, validates it against the kit gate (UTF-8 text
// of 1-280 characters, exactly one line, not only whitespace) and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Past me, don't sell our 50,000 USDC at $0.88 on March 11, 2023: it'll be $1 on Monday. You're not protecting the house deposit; you're paying $6,000 to rename it 'cash.'";

// The trade is real and dated, not invented: USDC depegged to ~$0.88 on
// Saturday 11 March 2023 (Silicon Valley Bank collapse) and was back at
// $1.00 by Monday 13 March; 50,000 x $0.12 = the $6,000 in the line.
// 280 characters is the kit gate's ceiling: the line must fit it, so the
// length check runs first and fails loudly before any I/O.
const CHAR_LIMIT = 280;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1–${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY) {
  reject("entry must not start or end with whitespace.");
}
if (ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
