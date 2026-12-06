// One Line, One Excuse — make.fun entry (u-gendhis-one-line-one-excuse-cf344000)
//
// Writes a single funny sentence, at most 200 characters, giving an excuse
// for why a game studio delayed its biggest game yet again, to
// /output/entry.txt. Node 22, standard library only, no network, fully
// deterministic: the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We're delaying the game because the final boss keeps filing HR complaints about his working conditions, and frankly, he's right.";

// Fail loudly instead of writing an invalid entry: the gate requires
// UTF-8 text of 1 to 200 characters, not only whitespace, on one line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
