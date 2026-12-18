// Midnight text from a pillow — run236 targeted rebuild.
// Prior entry: rank 274 of 6405 (top 4.3%). Hypothesis: the format is
// right, the punchline needs more pillow-specific physical detail.
// Chosen line stacks drool + cold-side flip + wet spot against the
// relatable 2 a.m. ex-text, saving the twist ("evidence") for last.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You drooled on me, flipped me for the cold side, then texted your ex at 2 a.m. I saved the wet spot as evidence.";

function validate(line: string): void {
  // Brief guards: 1-140 characters, a single line, ends with a period.
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line length ${line.length} outside 1..140`);
  }
  if (line.includes("\n")) throw new Error("line must be one line");
  if (!line.endsWith(".")) throw new Error("line must end with a period");
}

function main(): void {
  validate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  chmodSync(file, 0o644);
}

main();
