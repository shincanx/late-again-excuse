# Late Again: Funniest One-Line Excuse

[![make.fun · u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/shincanx/late-again-excuse/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/shincanx/late-again-excuse/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry for the [make.fun bounty "Late Again: Funniest One-Line Excuse"](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c): a program that writes a single line, under 160 characters, the funniest possible excuse for turning up late to work.

## The line

> Sorry I'm late — a charity fun-run swept me up on my street and I ran 5k in office shoes before I could escape.

## How it works

`main.ts` writes that one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), refusing to write anything over the 159-character gate limit.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
