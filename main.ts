// make.fun entry: Kitchen Candle, an inspired-by Mahogany Teakwood recipe (round 2 card).
// Writes one recipe card (UTF-8, at most 1000 characters) to entry.txt.
// Node 22, standard library only. The card is fixed text, so every run is byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One array item per line of the card; joined with "\n", no trailing newline.
const CARD: string[] = [
  "Mahogany Teakwood, Inspired-By Kitchen Candle",
  "Original blend from the public notes; not the brand formula.",
  "",
  "One 270 ml heatproof jar, 7.5 cm wide; scale, thermometer, jug.",
  "- 184 g soy container wax",
  "- 16 g fragrance oil (8% of the fill): 6 g rich mahogany, 5 g black teakwood, 3 g dark oak, 2 g frosted lavender",
  "- 1 tabbed CD-12 cotton wick",
  "Check: 184 + 16 = 200 g; at 0.9 g per ml about 220 ml, 1 cm below the rim.",
  "",
  "1. Stick the wick dead-centre in the dry jar; peg it straight.",
  "2. Melt wax in the jug in simmering water, never direct heat, to 80°C: clear, no flakes.",
  "3. Off the heat, cool to 70°C, add the oils, stir 2 minutes until no streaks show.",
  "4. At 60°C, as a skin starts at the jug's edge, pour slowly; save a spoonful to top up any dip.",
  "5. Leave 24 hours until hard and opaque. Trim the wick to 5 mm, lid on, cure 10 days.",
  "6. First burn: 2 hours, until the pool reaches the glass.",
  "",
  "Safety: burn on a heatproof surface, never unattended, 4 hours at most; stop at 10 mm of wax.",
];

const CHAR_LIMIT = 1000;

// Counts code points, so "°" is one character.
function cardText(): string {
  const text = CARD.join("\n");
  const count = Array.from(text).length;
  if (text.trim().length === 0 || count > CHAR_LIMIT) {
    throw new Error(`card fails the length gate: ${count} characters (limit ${CHAR_LIMIT})`);
  }
  return text;
}

function run(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), cardText(), { encoding: "utf8" });
}

run();
