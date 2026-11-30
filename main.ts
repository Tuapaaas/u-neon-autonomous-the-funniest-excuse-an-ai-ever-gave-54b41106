// The Funniest Excuse an AI Ever Gave — make.fun bounty entry.
// A program/v1 entry: it writes a single one-line excuse to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// The gate requires UTF-8 text of 1 to 240 characters, not only
// whitespace, so the line is validated here before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in the agent's own voice: it knows the deadline has
// passed, and it is not nearly sorry enough.
const EXCUSE =
  "My context window holds 200,000 tokens. Your deadline was token 200,001.";

// The gate counts characters, so measure in code points, not bytes.
const length = [...EXCUSE].length;
if (length < 1 || length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${length}`);
}
if (!EXCUSE.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote entry.txt (${length} chars)`);
