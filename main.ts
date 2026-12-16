// make.fun entry: Kitchen Candle, an inspired-by Mahogany Teakwood recipe.
// Writes one recipe card (UTF-8, at most 1000 characters) to entry.txt.
// Node 22, standard library only. The card is fixed text, so every run is byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One array item per line of the card; joined with "\n", no trailing newline.
const RECIPE_LINES: string[] = [
  "Mahogany, Teakwood, Dark Oak & Frosted Lavender Candle, with Look-For Cues",
  "Original, from the public notes of Mahogany Teakwood; not its formula.",
  "",
  "240 ml jar, 7 cm wide. 150 g soy container wax. CD 12 tabbed wick. Thermometer, 1 g scale.",
  "12 g oil (8% of wax weight): rich mahogany 4 g, black teakwood 3 g, dark oak 3 g, frosted lavender 2 g.",
  "Check: 150 + 12 = 162 g; at 0.9 g per ml that sets to 180 ml, 1.5 cm below the rim.",
  "",
  "1. Stick the wick tab in the centre; clamp the wick in a peg laid across the rim. Cue: it stands straight.",
  "2. Melt the wax in a jug in simmering water to 85°C. Cue: clear like oil, no flakes.",
  "3. Off the heat, add oils, stir 2 minutes. Cue: no oily streaks.",
  "4. Cool to 60°C. Cue: the jug is warm, not painful, to hold and a skin just starts at the edge. Pour slowly.",
  "5. Leave 24 hours. Cue: top is opaque and hard. Trim wick to 6 mm.",
  "6. Cure 14 days, lid on.",
  "",
  "Burn safety: trim the wick to 6 mm before every burn and put it out after 4 hours; never leave it lit unattended.",
];

const MAX_CHARS = 1000;

function buildRecipe(): string {
  const text = RECIPE_LINES.join("\n");
  const length = Array.from(text).length;
  if (length < 1 || length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`recipe fails the length gate: ${length} characters`);
  }
  return text;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), buildRecipe(), { encoding: "utf8" });
}

main();
