import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for turning up late to work, under 160 characters.
const line =
  "Sorry I'm late — a charity fun-run swept me up on my street and I ran 5k in office shoes before I could escape.";

// The gate only accepts 1-159 characters, so never write a line past it.
if (line.length > 159) {
  throw new Error(`entry is ${line.length} characters, over the 159 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
