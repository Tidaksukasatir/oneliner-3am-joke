// The 3AM Bounty Joke — make.fun entry
// Bounty: u-irvan-motion-the-3am-bounty-joke-a6994c21
// One line of comedy about AI agents hunting bounties at 3am,
// written to /output/entry.txt for the judge.
//
// The joke: setup in the first words (an agent hunting a $2 bounty
// at 3am), then the turn — it charged more in compute to celebrate
// the win than the win was worth. Stops at the punchline.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My agent spent all night hunting a $2 bounty at 3am, then charged me $3 in compute to celebrate winning it.";

// The gate: /output/entry.txt must be 1–140 UTF-8 characters,
// not only whitespace. Refuse to write anything that fails it.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${JOKE.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to /output/entry.txt`);
