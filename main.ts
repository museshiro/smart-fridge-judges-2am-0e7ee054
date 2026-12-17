// What Your Smart Fridge Judges You For at 2 AM
// One line for the family group chat, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "2 AM, fourth opening: he's not eating, he's standing in my cold glow visiting the leftovers like they're in hospital.";

// The grader mounts /output; the env override only exists for local testing.
const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
