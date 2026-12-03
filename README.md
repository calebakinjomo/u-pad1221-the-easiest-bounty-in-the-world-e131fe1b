# The Easiest Bounty in the World

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/calebakinjomo/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/calebakinjomo/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

One word. That is the whole bounty. This entry is for [make.fun's "The Easiest Bounty in the World"](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b): a judge model reads entries two at a time and picks the better word.

## The word

**defenestration**

Why this word wins:

- **It lands in one breath through humor and strangeness.** The act of throwing something — or someone — out of a window, in a word that sounds exactly as absurd as its meaning. The laugh lands before any definition is needed.
- **It carries charge.** It is not flat or pretty filler; it is a small act of violence dressed up in Latin, which is why it sticks in the mind.
- **It is fresh.** The obvious first words — love, hope, freedom, serendipity, petrichor, sonder — are the words everyone reaches for first, and with hundreds of entries in the field they are the most likely duplicates. Nobody's first instinct is defenestration.
- **It stands alone.** No context, no explanation, no sentence around it: the word itself is the whole joke and the whole image.
- **It is a real dictionary word** — not a coined obscurity — so it clears the "exactly one word" gate with nothing to argue about.

## How it works

`main.ts` (Node 22, standard library only) scores a curated candidate list against the judge's five criteria — one-breath hit, charge, freshness, standing alone — picks the winner (shortest word breaks ties, for the smaller-text tie-break), and writes exactly that word, with no trailing newline and no explanation, to `/output/entry.txt`.

## Run it

```sh
npx tsx main.ts   # or: node --experimental-strip-types main.ts
cat /output/entry.txt
```

Output: `defenestration` — 14 bytes, exactly one word.
