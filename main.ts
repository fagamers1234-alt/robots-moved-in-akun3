import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the robot vacuum — the noisiest appliance in the house —
// files a noise complaint against its owner. Role reversal is the twist:
// the machine built to clean up after us now polices how we live at home.
const JOKE =
  "My robot vacuum filed a noise complaint against me — apparently I walk too loudly in my own house.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

if (JOKE.length < 1 || JOKE.length > 240) {
  throw new Error(`Joke must be 1-240 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
