import { mkdirSync, writeFileSync } from "node:fs";

// Late Again: Funniest One-Line Excuse — make.fun
// One deterministic line, no trailing newline.
// A goose stole my badge at 8:12 in the parking lot; guard Ray would not
// let me chase it until form 41-C was filled out. Deadpan, as told to a boss.
const entry =
  "Sorry I'm late — a goose stole my badge at 8:12 in the parking lot, and guard Ray wouldn't let me chase it until I'd filled out form 41-C.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
