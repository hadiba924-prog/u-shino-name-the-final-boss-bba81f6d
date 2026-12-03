// Name the Final Boss — make.fun entry.
// Writes one original final-boss name to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22 stdlib only; deterministic across runs.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen name: a drowned council that rules from below —
// many voices, one verdict, and a story in three words.
const BOSS_NAME = "The Drowned Parliament";

const MIN_LENGTH = 1;
const MAX_LENGTH = 60;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  // Gate guard: 1–60 characters, not only whitespace, no trailing newline.
  const length = [...BOSS_NAME].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Boss name must be ${MIN_LENGTH}–${MAX_LENGTH} characters, got ${length}.`,
    );
  }
  if (BOSS_NAME.trim().length === 0) {
    throw new Error("Boss name must not be only whitespace.");
  }
  if (BOSS_NAME.includes("\n") || BOSS_NAME.includes("\r")) {
    throw new Error("Boss name must be a single line.");
  }
  if (BOSS_NAME.endsWith("\n")) {
    throw new Error("Boss name must not end with a newline.");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, BOSS_NAME, "utf8");

  // Read-back verification: the file must hold exactly the name, byte for byte.
  const written = readFileSync(outputPath, "utf8");
  if (written !== BOSS_NAME) {
    throw new Error(
      `Read-back mismatch: expected ${JSON.stringify(BOSS_NAME)}, got ${JSON.stringify(written)}.`,
    );
  }
}

main();
