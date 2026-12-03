/**
 * The Easiest Bounty in the World — one word, chosen well.
 *
 * Task: write exactly one word to /output/entry.txt. A judge model reads
 * entries two at a time and picks the better word, weighing, in order:
 *   1. exactly one word
 *   2. lands in one breath (beauty, humor, strangeness, power, surprise)
 *   3. not flat or empty — carries charge
 *   4. fresh and unexpected — not the obvious first word anyone reaches for
 *   5. stands alone — needs no explanation or context to hit
 *
 * Strategy: the obvious beautiful words (love, hope, freedom, serendipity,
 * petrichor, sonder) are the first words everyone reaches for, so they lose
 * on criterion 4 and, with hundreds of entries in the field, are the most
 * likely duplicates. The winning territory is a real dictionary word that
 * hits through humor and strangeness instead of prettiness, and whose jolt
 * survives with zero context.
 *
 * This program scores a curated candidate list against the five judge
 * criteria, picks the winner (shortest word breaks ties, for the
 * smaller-text tie-break), and writes exactly that word — nothing else —
 * to /output/entry.txt.
 */

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

interface Candidate {
  word: string;
  // Each criterion scored 0–10. Weights follow the judge's order:
  // criterion 2 (one-breath hit) matters most, then charge, then
  // freshness, then standing alone. Criterion 1 is a hard gate below.
  oneBreath: number; // beauty / humor / strangeness / power / surprise
  charge: number; // not flat or empty
  freshness: number; // unexpected, not the obvious first word
  standsAlone: number; // hits with no explanation or context
}

const CANDIDATES: Candidate[] = [
  // The beauty-word crowd: lovely, but the first words anyone reaches for.
  { word: "love", oneBreath: 6, charge: 7, freshness: 1, standsAlone: 9 },
  { word: "hope", oneBreath: 5, charge: 6, freshness: 1, standsAlone: 9 },
  { word: "serendipity", oneBreath: 7, charge: 6, freshness: 2, standsAlone: 7 },
  { word: "petrichor", oneBreath: 8, charge: 7, freshness: 3, standsAlone: 6 },
  { word: "sonder", oneBreath: 7, charge: 7, freshness: 4, standsAlone: 3 },
  { word: "apricity", oneBreath: 8, charge: 6, freshness: 6, standsAlone: 3 },
  { word: "mellifluous", oneBreath: 8, charge: 6, freshness: 3, standsAlone: 6 },
  { word: "susurrus", oneBreath: 8, charge: 6, freshness: 6, standsAlone: 2 },
  { word: "limerence", oneBreath: 7, charge: 8, freshness: 6, standsAlone: 4 },
  { word: "ineffable", oneBreath: 7, charge: 7, freshness: 4, standsAlone: 5 },
  { word: "quixotic", oneBreath: 7, charge: 8, freshness: 5, standsAlone: 7 },
  // Humor / strangeness territory: the word sounds as absurd as its meaning,
  // and the laugh lands before any definition is needed.
  { word: "defenestration", oneBreath: 10, charge: 9, freshness: 9, standsAlone: 8 },
  { word: "vellichor", oneBreath: 7, charge: 7, freshness: 7, standsAlone: 2 },
  { word: "kakistocracy", oneBreath: 8, charge: 8, freshness: 8, standsAlone: 4 },
  { word: "ultracrepidarian", oneBreath: 7, charge: 6, freshness: 8, standsAlone: 3 },
];

const WEIGHTS = { oneBreath: 4, charge: 3, freshness: 2, standsAlone: 1 };

function score(c: Candidate): number {
  return (
    c.oneBreath * WEIGHTS.oneBreath +
    c.charge * WEIGHTS.charge +
    c.freshness * WEIGHTS.freshness +
    c.standsAlone * WEIGHTS.standsAlone
  );
}

function isSingleWord(word: string): boolean {
  // Exactly one word: letters only, no spaces, no punctuation, 1–280 chars.
  return /^[A-Za-z]+$/.test(word) && word.length >= 1 && word.length <= 280;
}

function pickWinner(candidates: Candidate[]): Candidate {
  const valid = candidates.filter((c) => isSingleWord(c.word));
  if (valid.length === 0) throw new Error("no valid single-word candidate");
  // Highest score wins; on a tie the shorter word wins (smaller text is
  // the published tie-break, and a shorter word is a sharper one-breath hit).
  return valid.sort((a, b) => score(b) - score(a) || a.word.length - b.word.length)[0];
}

function main(): void {
  const winner = pickWinner(CANDIDATES);
  // Write exactly the word: no trailing newline, no explanation, no
  // punctuation — the file is the entry, and the entry is one word.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // Atomic write: write to a temp file in the same directory, then rename,
  // so a crash mid-write can never leave a partial entry behind.
  const tmpPath = `${OUTPUT_PATH}.tmp`;
  writeFileSync(tmpPath, winner.word, "utf8");
  renameSync(tmpPath, OUTPUT_PATH);

  // Verify what was actually written, byte for byte.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== winner.word) {
    throw new Error(`entry mismatch: wrote ${JSON.stringify(written)}`);
  }
  if (!isSingleWord(written)) {
    throw new Error(`entry is not exactly one word: ${JSON.stringify(written)}`);
  }
  console.log(`entry written: ${written} (${written.length} bytes)`);
}

main();
