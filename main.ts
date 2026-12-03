import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// One line that sells sunscreen to a vampire: six centuries of daylight
// dodging, and the "plan" is still just hiding in the shade. The pitch
// flips it — SPF 100 buys back the daylight life (brunch, beach, a noon
// wedding) instead of the usual ash pile. No coffin, mirror or garlic
// joke; the laugh is the vampire's own terrible life plan.
const LINE =
  "Vampire, six centuries of dodging the sun and your plan is still 'stay in the shade'? One bottle of SPF 100 buys you brunch, beach days and a noon wedding \u2014 no ash required.";

const out = process.argv[2] ?? "/output";

// The grader mounts /output as a volume: never remove the directory
// itself, only its children.
mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}

writeFileSync(join(out, "entry.txt"), LINE, "utf8");

// Self-check the competition gate before declaring success: the file
// must be 1-199 characters of UTF-8 text, not only whitespace, and
// byte-identical to the line we meant to ship.
const written = readFileSync(join(out, "entry.txt"), "utf8");
const chars = [...written].length;
if (written !== LINE) throw new Error("entry.txt does not match the line");
if (chars < 1 || chars > 199) {
  throw new Error(`gate fail: entry is ${chars} chars, must be 1-199`);
}
if (written.trim().length === 0) {
  throw new Error("gate fail: entry is only whitespace");
}
console.log(`wrote ${chars} chars to ${join(out, "entry.txt")} (gate OK)`);
