// One Line, Real Pain: Deploying on a Friday
//
// Candidates considered (humor / originality / specificity, each /10):
//  1. Airplane mode as a rollback plan after a 4:59 deploy — 7/7/7.
//  2. Pager as a tiny church bell for the weekend funeral — 7/8/6.
//  3. The alert is the code saying "see you Monday, coward" — 7/7/7.
//  4. A 2 a.m. meeting with the self who trusted staging — 9/9/9.
//  5. PagerDuty introducing 14 new best friends at 5:03 — 8/7/8.
//  6. Production as the one test, failing in public — 7/6/8.
//  7. Suspense: database, DNS, or my own confidence — 7/7/8.
//  8. One-line change, rollback needs priest + DBA + password — 8/7/8.
//  9. Apologising to the on-call engineer, who was also me — 8/6/8.
// 10. "Quick fix" as a weekend subscription — 7/7/7.
// 11. Error logs RSVP'd to Saturday before I did — 9/8/8.
// 12. Release notes saying "good luck" in three languages — 7/8/7.
// 13. Fearing the 11:47 p.m. "quick question" Slack thread — 8/7/9.
// 14. Celebrating quietly, like defusing a bomb that hears joy — 8/9/6.
// 15. Status "away" while alerts chase me for money — 7/7/7.
//
// Winner merges #4 and #11's clock-specific pain: a precise Friday
// deploy time, then the 2 a.m. reckoning with the version of me who
// trusted staging. Specific, self-inflicted, no generic weekend gag.

import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "p.m." pins the Friday-evening recklessness before the 2 a.m. payoff.
const LINE =
  "I deployed Friday at 4:58 p.m.; by 2 a.m., I was meeting the version of me who trusted staging.";

// Gate: UTF-8 text, 1-140 characters, exactly one line, not blank.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.includes("\t")) {
  throw new Error("entry must be exactly one line");
}
if (LINE !== LINE.trim() || LINE.trim().length === 0) {
  throw new Error("entry must not be blank or padded");
}
for (const ch of LINE) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || (code >= 0x7f && code <= 0x9f)) {
    throw new Error(`entry contains control character U+${code.toString(16)}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
const tempPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
try {
  writeFileSync(tempPath, LINE, "utf-8");
  renameSync(tempPath, entryPath);
} catch (err) {
  rmSync(tempPath, { force: true });
  throw err;
}
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
console.log(LINE);
