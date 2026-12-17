import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe card: one array item per line of the card, joined with "\n".
const lines: string[] = [
  "Mahogany Teakwood, Inspired-By Kitchen Candle",
  "My original blend, public notes only, not the proprietary formula. Woods lead; lavender lifts, not floral.",
  "One 250 ml heatproof jar, 75 mm wide. Weigh 180 g soy-coconut wax; 18 g fragrance, 10% of wax (18/180; check supplier limits): 7 g rich mahogany, 6 g black teakwood, 3 g dark oak, 2 g frosted lavender (39/33/17/11%), one tabbed CD-14 wick (about 2 g). 198 g total, 12 mm below rim.",
  "1. Stick wick dead-centre in the dry jar, peg straight, warm jar.",
  "2. Melt wax in a jug in simmering water, never direct heat, to 75°C: clear, no flakes.",
  "3. Off heat, cool to 65°C, stir woods in 2 minutes, lavender last, no streaks.",
  "4. At 57°C pour slowly down the side, holding back a spoonful; tap bubbles, top up any dip.",
  "5. Cool 24 h. Trim 5 mm, lid, label date, cure 14 days. First burn 2-3 hours to the glass, or it tunnels.",
  "Safety: trim to 5 mm each burn; heatproof surface, away from drafts, never unattended, max 4 hours; stop at 10 mm wax.",
];

const card: string = lines.join("\n");

// Guard the contest limits: the card must be non-empty and at most 1000 code points.
const codePoints: number = Array.from(card).length;
if (codePoints === 0) {
  throw new Error("entry is empty");
}
if (codePoints > 1000) {
  throw new Error(`entry is ${codePoints} code points; the limit is 1000`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), card, "utf8");
