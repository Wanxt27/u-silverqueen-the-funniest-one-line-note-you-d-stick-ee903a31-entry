// A one-line note for the bathroom mirror: coffee, a small household
// crime, and forgiveness delivered before breakfast.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Good morning! Coffee is ready and I love you, even though the toothpaste cap is missing again.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");
