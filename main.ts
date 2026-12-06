import { mkdirSync, writeFileSync } from "node:fs";

// One machine-written warning label for the humans who own it.
const line =
  "WARNING: This human has read none of the above and will skip this label too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
