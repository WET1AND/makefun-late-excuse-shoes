// Revision after length check: under 160, kept as written.
// Entry: funniest one-line excuse for being late to work.
// Cap is 160 characters in the task, gate allows 500.
// The scene is a 4-year-old hiding both shoes, a disaster
// any parent recognises before the joke even turns.
// The ransom is exact: 3 cookies plus a piggyback ride,
// numbers that make the negotiation feel reported, not made up.
// The closing twist is where the shoes were buried,
// under the couch, which reframes the whole search.
// Eight candidates were pairwise-judged in candidates.md;
// the cat and goat versions lost on specificity.
// Title is the excuse itself, matching the board hook pattern.
// Character cap is guarded in code below before writing.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "My 4-year-old hid both my shoes, then charged me 3 cookies and a piggyback ride to reveal where she'd buried them under the couch.";
const CAP = 160;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
