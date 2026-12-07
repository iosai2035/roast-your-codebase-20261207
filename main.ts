// roast-your-codebase-20261207 — entry for "One Line, No Mercy: Roast Your Codebase"
// (make.fun bounty u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
//
// The program holds 18 original one-line roasts of a messy codebase, scores
// each against the judge's five criteria (most important first), enforces the
// gate in code, and writes only the winning line to /output/entry.txt.
//
// Judge criteria and weights (5/4/3/2/1, in criterion order):
//   1. specific — the line roasts a messy codebase built on a specific mess
//      a developer would recognise (weight 5)
//   2. joke     — it lands as a joke on first read: a sharp turn, an exact
//      detail, or an unexpected comparison (weight 4)
//   3. flaw     — it names a real, specific flaw, so the honesty stings
//      and rings true (weight 3)
//   4. tight    — every word works in one line under 180 characters, no
//      filler, no second sentence (weight 2)
//   5. clean    — it reads cleanly: clear phrasing, controlled punctuation,
//      no setup the reader has to decode (weight 1)
//
// Comedy technique behind the lines: misdirection (the setup honestly
// supports two readings and the punchline reveals the less expected one),
// the rule of three (two items set a pattern, the third breaks it),
// specificity (an exact number, name or texture beats a general noun),
// reversal, literalisation (make an idiom materially true), escalation,
// understatement — and the punchline always lands on the last word.
// Every line starts from something a developer has actually seen at 2am.
//
// The winning line (147/150) is the bus-factor roast: an onboarding doc
// that points at a person who left years ago, so the codebase is now
// "maintained by archaeology". It is the only candidate scoring 10 on the
// three heaviest criteria at once — the mess is specific (a doc naming a
// departed teammate), the joke turns on the final word, and the flaw (all
// knowledge walked out the door) is the one every team has lived.
//
// Zero dependencies, no network, no randomness, no clock: the candidates,
// their scores and their order are fixed, so every run is byte-identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = {
  specific: number; // criterion 1, weight 5
  joke: number; // criterion 2, weight 4
  flaw: number; // criterion 3, weight 3
  tight: number; // criterion 4, weight 2
  clean: number; // criterion 5, weight 1
};

type Candidate = {
  text: string;
  scores: Scores;
  why: string; // one line: why this line earns its scores
};

const WEIGHTS: Scores = { specific: 5, joke: 4, flaw: 3, tight: 2, clean: 1 };

function total(s: Scores): number {
  return (
    s.specific * WEIGHTS.specific +
    s.joke * WEIGHTS.joke +
    s.flaw * WEIGHTS.flaw +
    s.tight * WEIGHTS.tight +
    s.clean * WEIGHTS.clean
  );
}

// The gate, enforced in code before any candidate can win:
// UTF-8 text of 1 to 180 characters, not only white space, a single line,
// and no second sentence (a sentence terminator followed by more words).
function gateOk(text: string): boolean {
  if (text.length < 1 || text.length > 180) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Strip one trailing terminator, then any remaining terminator that is
  // followed by more words is a second sentence. A decimal point (a digit
  // on both sides, as in "2.1") is not a terminator.
  const body = text.replace(/[.!?]$/, "");
  const stripped = body.replace(/\d\.\d/g, "");
  if (/[.!?]\s+\S/.test(stripped)) return false;
  if (/[!?]/.test(stripped)) return false;
  return true;
}

const CANDIDATES: Candidate[] = [
  {
    text: "The onboarding doc says 'ask Sarah', and Sarah left in 2022, so the codebase is now maintained by archaeology.",
    scores: { specific: 10, joke: 10, flaw: 10, tight: 9, clean: 9 },
    why: "Misdirection with the punchline on the last word: the bus-factor flaw every team knows, literalised as archaeology.",
  },
  {
    text: "Our git history is 400 commits called 'fix', 'fix again', and one brave soul who wrote 'final final v2 REAL'.",
    scores: { specific: 10, joke: 9, flaw: 9, tight: 9, clean: 10 },
    why: "Rule of three on commit messages every developer has typed; the third item breaks the pattern with an exact quote.",
  },
  {
    text: "The README promises a five-minute setup; the setup script has been running since Tuesday.",
    scores: { specific: 9, joke: 10, flaw: 9, tight: 10, clean: 10 },
    why: "Reversal on a concrete promise versus a concrete elapsed time; short, clean, and instantly recognisable.",
  },
  {
    text: "The error handler catches everything, logs nothing, and returns 'something went wrong' like a shrug in a trench coat.",
    scores: { specific: 9, joke: 9, flaw: 10, tight: 8, clean: 9 },
    why: "An unexpected comparison lands the joke; the flaw (swallowed errors) is the one that costs real debugging nights.",
  },
  {
    text: "The test suite passes because every test asserts true == true, and the one real test was deleted for being too negative.",
    scores: { specific: 10, joke: 9, flaw: 10, tight: 8, clean: 8 },
    why: "Specific and brutally true; the second clause escalates the joke by blaming the honest test for its attitude.",
  },
  {
    text: "We have a 4,000-line file called utils.js, which is Latin for 'nobody knows what this does anymore'.",
    scores: { specific: 9, joke: 9, flaw: 9, tight: 9, clean: 9 },
    why: "An exact number plus a god-file name every repo has; the fake translation is the sharp turn.",
  },
  {
    text: "Our deploy works perfectly, as long as nobody touches the laptop it was first deployed from in 2019.",
    scores: { specific: 9, joke: 9, flaw: 9, tight: 9, clean: 9 },
    why: "Understatement: 'works perfectly' collapses into a single cursed laptop, a deploy story every team has lived.",
  },
  {
    text: "There are 312 TODOs in this repo and the oldest one just turned seven, so we bought it a cake and a new deadline.",
    scores: { specific: 9, joke: 9, flaw: 8, tight: 8, clean: 9 },
    why: "Specificity (312, seven) plus escalation: the TODO gets a birthday instead of a fix.",
  },
  {
    text: "The comments say 'do not touch' on code nobody remembers writing, which is the closest thing this repo has to documentation.",
    scores: { specific: 9, joke: 8, flaw: 9, tight: 8, clean: 9 },
    why: "Reversal: the warning label is the documentation, and the flaw (no docs, no owners) stings because it is true.",
  },
  {
    text: "node_modules is 2.1 gigabytes, which means our hello-world app ships with the population of a small country.",
    scores: { specific: 8, joke: 9, flaw: 8, tight: 9, clean: 9 },
    why: "An exact size against a trivial app; the population comparison is the unexpected scale jump.",
  },
  {
    text: "The config files have config files, and the last one is a YAML file that only the intern from 2021 could read.",
    scores: { specific: 9, joke: 8, flaw: 8, tight: 9, clean: 9 },
    why: "Escalation through nested configs; the vanished intern is the specific, recognisable knowledge loss.",
  },
  {
    text: "Every function in this repo takes eleven arguments, nine of which are named data, data2, and dataFinal_FINAL.",
    scores: { specific: 9, joke: 8, flaw: 9, tight: 9, clean: 9 },
    why: "Exact numbers and exact names; the third name breaks the pattern and every developer has seen it.",
  },
  {
    text: "We have three different date libraries because nobody trusted the first two, and now none of them agree what day it is.",
    scores: { specific: 9, joke: 8, flaw: 8, tight: 8, clean: 9 },
    why: "Rule of three on dependency sprawl; the punchline is that the redundancy made things worse, not safer.",
  },
  {
    text: "Our API returns 200 OK for errors, 500 for success, and a shrug for everything in between.",
    scores: { specific: 9, joke: 8, flaw: 9, tight: 10, clean: 10 },
    why: "Reversal of the status-code contract in one breath; the shortest line here, with no wasted word.",
  },
  {
    text: "The database migration is named 'do_not_run_this_twice.sql', which is less a filename and more a cry for help.",
    scores: { specific: 8, joke: 8, flaw: 8, tight: 8, clean: 9 },
    why: "A literal filename anyone who has run migrations recognises; the reframe as a cry for help is the turn.",
  },
  {
    text: "The linter has 400 warnings, all of them suppressed with a comment that says 'TODO: fix later', dated 2019.",
    scores: { specific: 8, joke: 8, flaw: 8, tight: 9, clean: 9 },
    why: "An exact warning count plus a dated suppression: the tooling works, the team just agreed to ignore it forever.",
  },
  {
    text: "We kept 900 lines of commented-out code just in case, and the case never came, but the code is still here, guarding nothing.",
    scores: { specific: 8, joke: 9, flaw: 8, tight: 8, clean: 8 },
    why: "Specific hoarding behaviour with the punchline on the last word: dead code still on guard duty over nothing.",
  },
  {
    text: "This repo has more branches than a forest, and every single one of them is named 'test' or 'please-work'.",
    scores: { specific: 8, joke: 8, flaw: 7, tight: 9, clean: 9 },
    why: "Literalisation of 'branch' plus two exact branch names every developer has pushed in desperation.",
  },
];

function main(): void {
  const scored = CANDIDATES.map((c, i) => ({ ...c, index: i, score: total(c.scores) })).filter((c) =>
    gateOk(c.text),
  );

  if (scored.length === 0) throw new Error("no candidate passes the gate");

  // Highest score wins; ties go to the shorter line, then the earlier one.
  scored.sort((a, b) => b.score - a.score || a.text.length - b.text.length || a.index - b.index);
  const winner = scored[0];

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");

  // Round-trip check: what the grader will read must be exactly the winner.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== winner.text) throw new Error("round-trip mismatch on /output/entry.txt");
  if (!gateOk(written)) throw new Error("written entry fails the gate");

  console.log(`Winner (${winner.score}/150, ${winner.text.length} chars):`);
  console.log(winner.text);
  console.log(`Why: ${winner.why}`);
  console.log("Gate: PASS (1-180 chars, single line, no second sentence)");
  console.log("Top 3:");
  for (const c of scored.slice(0, 3)) {
    console.log(`  ${c.score}/150 (${c.text.length} chars): ${c.text}`);
  }
}

main();
