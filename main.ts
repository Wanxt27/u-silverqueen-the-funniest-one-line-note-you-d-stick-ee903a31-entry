// A one-line note for the bathroom mirror: coffee, a small household
// crime, and forgiveness delivered before breakfast.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Morning, handsome. Coffee's on, the toothpaste cap is still missing, and I love you anyway.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");
