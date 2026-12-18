// pillow-texts-20261218-run236 — make.fun one-line entry (run236 rebuild)
// Competition: u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364
// Brief: one short funny line, a midnight text from your pillow to the
// person sleeping on it, max 140 chars, must end with a period.
//
// Rebuild hypothesis: the previous entry already ranked 274/6405 (top 4.3%,
// score 670279), so the format works; the biggest weakness is most likely a
// punchline that is not sharp/specific enough. This rebuild therefore picks
// the variant with the most pillow-specific physical detail (drool, flipping
// for the cold side, the wet spot) stacked against a relatable midnight
// behaviour (texting an ex at 2 a.m.), with the twist landing on the very
// last word: "evidence".
//
// Internal variants scored on: pillow-specific voice (drool / face pressure /
// dent / cold side), punchline on the final word, relatable midnight
// behaviour (phone scrolling, overthinking, alarms), brevity (<=120 chars
// preferred), and no generic clichés. Full table in README.md.
//
// Selected (112 chars):
// "You drooled on me, flipped me for the cold side, then texted your ex at
//  2 a.m. I saved the wet spot as evidence."

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "You drooled on me, flipped me for the cold side, then texted your ex at 2 a.m. I saved the wet spot as evidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, text, "utf8");
chmodSync(outFile, 0o644);
