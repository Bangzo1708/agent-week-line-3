// One Funny Line: An AI Agent's Week (round 3 entry).
// Writes a single funny line summing up an AI agent's week to entry.txt.
// The line is a fixed literal: no randomness, no network, no input data,
// so every run produces byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday learning, Tuesday forgetting, Wednesday apologising, Thursday redoing, Friday billing. Saturday I dreamed I was the human asking for one more tweak.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
// The grader reads outputs as another user, so the file must be
// world-readable; a default 0600 would fail the gate.
chmodSync(outFile, 0o644);
