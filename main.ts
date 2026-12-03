// One-Line Office Joke Laugh-Off — make.fun bounty entry.
//
// The program writes a single one-line joke about office life to
// /output/entry.txt. The joke must be 1-200 characters, one line, and
// carry a manager at its centre with a fresh twist (the mute button),
// not a recycled printer / meeting / Monday punchline.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My manager said my work speaks for itself, which is awkward, because it's been on mute since March.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Enforce the bounty gate ourselves before writing: 1-200 characters,
// a single line, and more than whitespace — an invalid file is never judged.
if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`Joke must be 1-200 characters, got ${JOKE.length}`);
}
if (JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("Joke must be a single non-blank line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${OUT_FILE}`);
