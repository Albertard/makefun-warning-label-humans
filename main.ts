// Warning Label for Humans: One Line, Big Laugh
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// with no trailing newline. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: This human runs on caffeine and spite, contains no user manual, and may shut down without warning if asked to read the instructions.";

/**
 * Throws unless `text` fits the bounty gate: 1-160 Unicode code points,
 * a single line, and not whitespace-only. Code points are counted with
 * the spread operator so astral characters count as one, not two.
 */
function assertFitsGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 160) {
    throw new Error(`Entry must be 1-160 code points, got ${codePoints}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  // Unicode line/paragraph separators also break a line, even though
  // they are not \n or \r, so reject them as well.
  if (text.includes("\u2028") || text.includes("\u2029")) {
    throw new Error("Entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
}

function main(): void {
  assertFitsGate(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
