// One Line, 2027 — entry program (v3, submit candidate).
// v3 returns to Bitcoin but tightens v1: "reclaims" instead of "closes
// above", and anchors the sting to the real crash low — Bitcoin bottomed
// at $40,797 on Dec 5-6, 2026, so "near $41,000" is a grounded number,
// not an invented one. Two concrete numbers, one sentence, no hedging.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Bitcoin reclaims $100,000 in 2027, and the panic-sellers who dumped it near $41,000 queue up to buy it back.";

// Gate: the kit scorer accepts UTF-8 text of 1-200 characters, not only whitespace.
// Strengthened: the task demands ONE sentence, so reject any newline and any
// sentence-ending punctuation other than the single terminal period.
const chars = [...TEXT].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(TEXT)) {
  throw new Error("entry must be a single line");
}
const terminators = TEXT.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !TEXT.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
