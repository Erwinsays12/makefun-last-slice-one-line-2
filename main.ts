// Last Slice, One Line — entry program.
//
// Writes a single 101-character one-liner, in the voice of the last slice
// of pizza left in the box that nobody took, to /output/entry.txt.
//
// The line was chosen by an internal head-to-head tournament over a pool of
// 24 fresh candidates spanning 10 distinct humour mechanisms, with a
// uniqueness screen and re-judged semi-finals and final:
//   "Confession: I hid under the pepperoni on purpose. I saw what happened
//    to the others. I chose the box."
// Mechanism: self-own / confession with an agency reversal — the slice
// chose the box, it was not simply abandoned. Concrete detail (pepperoni,
// the box, "the others"), one voice, punch lands on the final sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Confession: I hid under the pepperoni on purpose. I saw what happened to the others. I chose the box.";

// The gate requires 1 to 140 characters of UTF-8 text; refuse loudly
// rather than writing an entry the scorer would reject.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
