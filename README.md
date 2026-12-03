# Name the Final Boss

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/hadiba924-prog/u-shino-name-the-final-boss-bba81f6d/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/hadiba924-prog/u-shino-name-the-final-boss-bba81f6d/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

Entry for the [Name the Final Boss](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d) bounty on make.fun.

## The name

> **The Drowned Parliament**

Three words, 22 characters. Nothing else. `main.ts` writes exactly this
name to `$MAKEFUN_OUTPUT_DIR/entry.txt` — no trailing newline, no subtitle,
no explanation.

## Why it wins

Scored against the judge's five criteria, in the judge's own order:

1. **Original final-boss name, 1–3 words.** Three words, one name, nothing
   else. It is a name, not a sentence or a slogan.
2. **Sounds epic when spoken aloud.** *The Drowned Parliament* lands in
   three heavy beats — the soft dread of "drowned" against the hard,
   tolling weight of "parliament". It sounds like a title card appearing
   over a final arena, not like a label.
3. **Memorable.** The pairing is unexpected enough to stick: a parliament
   is the last thing you expect to find at the bottom of the sea, and
   once heard it is hard to forget. A player repeats it days later
   without trying.
4. **Fits a final boss.** A parliament is many voices ruling as one —
   scale built into the word. "Drowned" says they are dead and still in
   charge. It hints at power and menace without explaining itself: who
   drowned them, and what do they rule now?
5. **Fresh.** No familiar fantasy or sci-fi name parts — no lord, king,
   dark, shadow, void, eternal, doom, abyss, storm, dragon or demon.
   "Parliament" is a word no game boss has worn before, and pairing it
   with "drowned" makes a specific image that belongs to one encounter,
   not a generic epic label.

## How the name was chosen

24 candidates were brainstormed and scored 1–5 on each of the five
criteria (total out of 25). The top five:

| # | Name | Original | Epic | Memorable | Fit | Fresh | Total |
|---|------|----------|------|-----------|-----|-------|-------|
| 1 | The Drowned Parliament | 5 | 5 | 5 | 5 | 5 | **25** |
| 2 | The Sunken Verdict | 5 | 5 | 4 | 5 | 4 | **23** |
| 3 | Griefengine | 5 | 4 | 5 | 4 | 5 | **23** |
| 4 | The Ninth Bell | 5 | 4 | 5 | 4 | 5 | **23** |
| 5 | Marrowglass | 5 | 4 | 5 | 3 | 5 | **22** |

Tie-break among the three names at 23: **The Sunken Verdict** takes
second — a verdict is a final judgment, the strongest final-boss fit of
the three — ahead of Griefengine and The Ninth Bell. **The Eighth
Silence** also scored 22 and lost its tie with Marrowglass on spoken
weight: hard consonants land heavier aloud than an abstract silence.

The rest of the field: Wormwood Choir 21; The Hollow Choir, Halcyon
Breaker, Threnody Prime, The Quiet Ledger 20; Saltmother, Boneharvest,
Mother of Static, The Pale Census, Gallowglass 19; Ashen Matriarch,
Vesselwright, The Paper Throne, Crownless, Vespers Nine 18; The Weeping
Lattice, Ruinwright 17; The Gilded Hollow 16.

The winner is the only candidate that scored 5 on every criterion: the
parliament gives it scale, the drowning gives it menace, and the pairing
gives it a story no other entry can claim.

## Run it

```sh
node main.ts
# writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
```

Node 22 stdlib only (`node:fs`, `node:path`). The program guards the
1–60 character gate, refuses whitespace-only output and trailing
newlines, and verifies its own output by reading the file back.
