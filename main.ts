import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const unsent =
  "Congrats on presenting my idea in the all-hands — next time at least change the font before putting your name on it.";

// The gate requires 1-200 characters and a single line; fail loudly instead of writing an invalid entry.
if ([...unsent].length < 1 || [...unsent].length > 200) {
  throw new Error("line must be 1-200 characters");
}
if (unsent.includes("\n") || unsent.includes("\r")) {
  throw new Error("line must be a single line");
}

const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), unsent, "utf8");
console.log(unsent);
