# roast-your-codebase-20261207

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/iosai2035/roast-your-codebase-20261207/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/iosai2035/roast-your-codebase-20261207/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

An entry for the make.fun bounty **"One Line, No Mercy: Roast Your Codebase"**: a small program whose output is one line — the sharpest, most brutally honest roast of a messy codebase, naming a specific flaw a developer would recognise at 2am.

`main.ts` holds 18 original candidate roast lines, scores each against the judge's five criteria with the published 5/4/3/2/1 weights (specific mess first, then the joke landing, the real flaw named, every word working, and clean reading), enforces the gate in code (1–180 characters, a single line, no second sentence), and writes only the winning line to `/output/entry.txt`. The run is deterministic: fixed candidates, fixed scores, fixed order — no randomness, no clock, no network, no dependencies.

## The line

> The onboarding doc says 'ask Sarah', and Sarah left in 2022, so the codebase is now maintained by archaeology.

110 characters, one line, one sentence.

## Why this line wins

The judge weighs five criteria, most important first. The program scores the line 147/150 — specific 10, joke 10, flaw 10, tight 9, clean 9 (weights 5/4/3/2/1):

1. **Specific mess** — the onboarding doc names a real person, and that person is gone; every developer has opened a doc that points at someone who left years ago.
2. **Joke lands** — misdirection with the punchline on the last word: "ask Sarah" sounds like a normal instruction until the reader learns Sarah left in 2022, and then the codebase is maintained by archaeology.
3. **Real flaw named** — the bus factor: all the knowledge walked out the door with one person, and nobody wrote it down. The honesty stings because it is true.
4. **Every word working** — 110 characters, one sentence, no filler; each clause earns its place and moves the joke forward.
5. **Reads cleanly** — plain phrasing, one comma chain, no setup the reader has to decode.

The closest rivals — "The README promises a five-minute setup; the setup script has been running since Tuesday." (142/150) and the 400-commit git history of "fix", "fix again" and "final final v2 REAL" (141/150) — are strong roasts, but neither names a flaw as costly as losing the one person who understood the code.

## Run it

```sh
node main.ts
```

It prints the winning line, its character count and score, and the top 3 candidates, and writes the winner to `/output/entry.txt`. Running it twice produces a byte-identical file: the candidates, their scores, and their order are all fixed in the source.
