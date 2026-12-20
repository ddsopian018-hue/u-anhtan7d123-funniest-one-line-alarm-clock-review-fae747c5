import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One-line review: the clock as a landlord collecting rent at 6:30,
   paid in slaps on the snooze button, nine minutes at a time. */
const line =
  "★☆☆☆☆ Screams at 6:30 like I owe it rent, then takes one slap as nine minutes' payment. I've paid this extortionist 400 mornings straight.";

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}
if ([...line].length > 140) {
  throw new Error(`entry is ${[...line].length} characters, cap is 140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${[...line].length} chars: ${line}`);
