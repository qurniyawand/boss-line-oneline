import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const unsent =
  "Congrats on presenting my idea in the all-hands — next time at least change the font before putting your name on it.";

const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), unsent, "utf8");
console.log(unsent);
