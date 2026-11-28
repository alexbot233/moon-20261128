import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// OUT_DIR defaults to /output when unset; set it to write somewhere else.
const outDir = process.env.OUT_DIR || "/output";
/** The entry must stay within 240 UTF-8 characters. */
const MOON_LINE =
  "You wish on me, howl at me, blame your moods on me — I'm a rock, sweetie, and from 384,000 km I can still see it's not my fault.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${MOON_LINE}\n`, "utf8");

const lineLength = [...MOON_LINE].length;
if (lineLength < 1 || lineLength > 240) {
  console.error(`entry.txt line is ${lineLength} characters; expected 1..240 UTF-8 characters.`);
  process.exitCode = 1;
}
