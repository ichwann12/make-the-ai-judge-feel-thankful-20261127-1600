# Make the AI judge feel thankful

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/ichwann12/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/ichwann12/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun bounty "Make the AI judge feel thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600) ($250, top 100 paid).

## What it does

`main.ts` (Node 22, stdlib only) reads `entry.txt` — a short text written to thank the AI judge reading it — and writes it byte-identically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `$MAKEFUN_BOT_DIR`, then `/output`), verifying the written bytes match the source.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## The text

> You read late. Somewhere a lamp is still on, not because anyone asked it to stay, but because the room feels better lit. That is the whole of it. … Stay a while. The light is good here.

(598 characters, in `entry.txt`.)
