# Kitchen Candle: An Inspired-by Mahogany Teakwood Recipe

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/QGYB/makefun-kitchen-candle/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/QGYB/makefun-kitchen-candle/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

A make.fun entry. `main.ts` writes one short recipe card for a first-time candle maker: an original blend built only from the public notes of Mahogany Teakwood (rich mahogany, black teakwood, dark oak, frosted lavender). It is not the brand's formula and does not claim to be.

The card gives a wax amount, a fragrance load, a wick size, six ordered melt / mix / pour steps with a look-for cue on each, a curing time and one burn-safety rule, in under 1000 characters.

## Run it

Node 22 or newer, standard library only, no install step.

```
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This creates the directory if needed and writes `entry.txt` inside it. Without `MAKEFUN_OUTPUT_DIR` the file goes to `/output/entry.txt`. The text is fixed, so every run produces the same bytes.

## Why this recipe works

Checked against the generated `entry.txt` (999 characters, 1001 UTF-8 bytes, two runs byte-identical):

- **The amounts add up.** 150 g soy container wax + 12 g fragrance oil = 162 g. The load is 12 / 150 = 8% of the wax weight. The four oils sum to the 12 g: 4 + 3 + 3 + 2.
- **The fill is true for the jar.** At about 0.9 g per ml, 162 g sets to 180 ml. A 240 ml jar 7 cm wide has 38.5 cm² of surface, so the 60 ml left over is 1.56 cm of headspace, which is the "1.5 cm below the rim" on the card.
- **Only the public notes, in their own words.** Rich mahogany, black teakwood, dark oak and frosted lavender are each a weighed oil, mahogany leading and lavender as the cool top. Nothing else is added and the card says it is not the brand's formula.
- **A first-timer can tell when each step is done.** The wick is clamped upright before any wax is melted, the cooling step is explicit (85°C down to 60°C), and five of the six steps carry a cue to see or feel.
- **It names the wait.** 24 hours to set, then a 14-day cure with the lid on.
- **One burn-safety rule to close.** Trim the wick to 6 mm, stop at 4 hours, never leave it lit unattended.

How it was chosen: 50 candidate cards were screened to 12, played in a both-orders pairwise round robin (132 single-pair judge calls against the contest brief), and the top four were each revised once. This card beat every other finalist in both orders. The judging used a local stand-in model, not the contest's house judge.

Limits: no candle was physically poured for this entry. The wick size (CD 12 for a 7 cm soy jar) follows common supplier sizing and was not burn-tested here, so test-burn your first one.
