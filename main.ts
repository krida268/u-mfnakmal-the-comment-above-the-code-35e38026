// The Comment Above the Code — writes one funny, painfully honest comment
// left above fragile production code to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "// Do not remove the sleep(500). Nobody knows why it is here. Removing it once took payments down for six hours.";

// Gate guard: the entry must be 1-200 UTF-8 characters, one line, not blank.
if (
  [...ENTRY].length < 1 ||
  [...ENTRY].length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
