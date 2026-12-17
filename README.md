# Kitchen Candle: an inspired-by Mahogany Teakwood recipe

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/QGYB/makefun-kitchen-candle/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/QGYB/makefun-kitchen-candle/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

## What it is

A one-card recipe for a single kitchen candle in the mahogany-and-teakwood style: dark woods up front, with a little lavender to lift them. It is my own blend built from publicly described scent notes, not anyone's proprietary formula.

The program is one file, `main.ts`. It holds the card as an array of lines, joins them with newlines, and writes the result to `entry.txt`. The card is 983 characters with no trailing newline, and the program throws if the text is empty or longer than 1000 code points.

## How to run

Node 22, standard library only, no install step:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This creates `./out` if needed and writes `./out/entry.txt`. Without `MAKEFUN_OUTPUT_DIR`, the file goes to `/output/entry.txt`. The output is the same bytes on every run.

## Why this recipe works

- **The weights add up.** 180 g of wax plus 18 g of fragrance is 198 g, which fills a 250 ml jar to about 12 mm below the rim. The wick (about 2 g) is listed separately and is not part of the 198 g.
- **A 10% fragrance load.** 18 g of fragrance in 180 g of wax is 10% of the wax weight. That is a strong load for a soy-coconut blend, so the card tells you to check the supplier's limit for your wax.
- **The note split is 7/6/3/2.** 7 g rich mahogany, 6 g black teakwood, 3 g dark oak and 2 g frosted lavender make up the 18 g: 39%, 33%, 17% and 11%. The woods are 89% of the blend, so lavender lifts the scent without making it floral.
- **A CD-14 wick for a 75 mm jar.** The wick has to be big enough to melt wax all the way to the glass, or the candle tunnels however carefully you do the first burn. CD-14 is a common starting size for a jar this wide in soy-blend wax.
- **Lavender goes in last.** It is the lightest note and the quickest to evaporate, so it is stirred in after the woods and spends the least time in hot wax before the pour.
- **A spoonful is held back.** Soy blends often sink around the wick as they set. The reserved wax tops up any dip for a level surface.
- **A 14-day cure.** Soy-coconut wax needs time to bind the fragrance, and a candle burned early smells weaker.
- **First burn to the glass.** Burning 2-3 hours until the melt pool reaches the jar wall sets the pattern for later burns and prevents tunnelling.
- **The safety line.** It covers trimming the wick to 5 mm before each burn, a heatproof surface, drafts, never leaving it unattended, a 4-hour maximum, and stopping when 10 mm of wax is left.

### How it was chosen, honestly

This card was chosen by a local pairwise tournament. It won 18 of 20 comparisons against the previous card, and it also won when results against neighbouring variants were pooled. The judge was a local one, not the house judge, so those results may not match how the contest scores it. Nothing was physically poured: the recipe has been checked on paper, not at the stove.
