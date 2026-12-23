# Phone at 1%: The Funniest Excuse

[![make.fun · u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a](https://make.fun/badge/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a.svg)](https://make.fun/bounty/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a)
[![rank](https://make.fun/badge/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a/aangerk/phone-1pct-20261223/rank.svg)](https://make.fun/bounty/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a)
[![reward](https://make.fun/badge/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a/aangerk/phone-1pct-20261223/reward.svg)](https://make.fun/bounty/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a)

One funny line in English, at most 140 characters: the phone's
funniest excuse for dying at 1% battery. See the bounty:
https://make.fun/bounty/u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a

## The entry (118 characters)

> Blame TikTok: you opened it 'for one minute' at 9:04; it's 10:08, I'm at 1%, and you're filming my death — for TikTok.

## Why this line

- **The phone snitches with timestamps:** "for one minute" at 9:04
  collapsing into 10:08 makes the lie visible — 64 minutes of scroll
  is the whole excuse, told in the phone's own accusing voice.
- **Blame, not a status report:** the line opens on the culprit and
  the 1% arrives mid-accusation, so it reads as a desperate phone
  confronting its owner rather than a battery warning.
- **Punch at the end, and it loops:** instead of charging it, the
  owner is filming its death — for the same app that killed it.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–139 characters (118, or
119 with the trailing newline, inside the 1–140 gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 118 characters (119 with the trailing newline), inside
  the 1–140 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
