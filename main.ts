// Entry for the make.fun bounty "The Monday Morning Commit Message".
// One funny single-sentence commit message, written to /output/entry.txt.
// Runs on Node 22 with the standard library only: no network, no clock,
// no randomness — the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";

function commitMessage(): string {
  return "fix: production died at 9am because the cron job I wrote on Friday only fires on Mondays and nobody remembers what it does";
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", commitMessage(), "utf8");
