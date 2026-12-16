# Kitchen Candle: an inspired-by Mahogany Teakwood recipe

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/QGYB/makefun-kitchen-candle/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/QGYB/makefun-kitchen-candle/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

A one-file entry for the make.fun Kitchen Candle competition. It writes a single recipe card, at most 1000 characters, for a first-time maker: an original soy candle blended from the four public notes of Mahogany Teakwood (rich mahogany, black teakwood, dark oak, frosted lavender). It is not the brand's formula and does not claim to be.

## Run it

Node 22, standard library only, no install step.

```
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The card is written to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (default `/output`); the directory is created if missing. The text is fixed, so every run produces the same bytes. The program refuses to write a card that is empty or longer than 1000 characters.

## Why this recipe works

The card is one 200 g soy candle in a 270 ml jar: 184 g wax, 16 g fragrance oil, a CD-12 wick, three temperatures (80, 70, 60°C), a 24-hour set and a 10-day cure, closed with one burn-safety line.

- **The amounts add up, and the card shows it.** 6 + 5 + 3 + 2 = 16 g of oil; 184 + 16 = 200 g; 16 of 200 is 8%. At about 0.9 g per ml that sets to roughly 220 ml, which leaves about 1 cm of headspace in a 270 ml jar 7.5 cm wide. Many 200 g recipes name a 220 to 240 ml jar, which that same sum fills to the brim.
- **The four public notes, in a believable order.** Mahogany leads, teakwood sits just behind it, oak is the dry base and lavender is kept to 2 g as a cool lift. Nothing outside the public notes is added.
- **Every step has a number and something to look for.** Melt to 80°C until clear with no flakes; add the oils at 70°C and stir until no streaks show; pour at 60°C as a skin starts at the jug's edge; leave it until hard and opaque. A first-timer can tell whether each step is done.
- **Two things beginners usually learn the hard way.** A spoonful is held back to level any dip by the wick, and the first burn runs until the melted pool reaches the glass so the candle does not tunnel.
- **One safety line with the limits that matter:** heatproof surface, never unattended, 4 hours at most, stop at 10 mm of wax.

How it was chosen: 51 candidate cards with different mechanisms were screened and the best were compared in pairs, both orders, one pair per call, against the previous card and three real round-one entries, using the competition's judging brief. This card won 14 of 20 comparisons against the previous card and 6 of 6 against the three entries. That is a local judge, not the competition's, and nothing was physically poured: the look-for wording comes from general candle-making practice, not from a test batch.

Verified by running the program twice: both runs wrote the same 985-character file.
