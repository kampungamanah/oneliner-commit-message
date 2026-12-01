# The Monday Morning Commit Message

[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/kampungamanah/oneliner-commit-message/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/kampungamanah/oneliner-commit-message/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

Entry for the [make.fun bounty](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59): one funny single-sentence git commit message explaining why production broke on Monday morning.

## The line

> fix: production died at 9am because the cron job I wrote on Friday only fires on Mondays and nobody remembers what it does

## Running it

`main.ts` runs on Node 22 with the standard library only — no network, no clock, no randomness — and writes that one line to `/output/entry.txt`. The output is byte-identical on every run.

```sh
node main.ts
cat /output/entry.txt
```
