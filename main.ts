// The AI's Secret Diary: One Brutally Honest Line
// slug: u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
// Entry: a fixed string written verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies, no network,
// no randomness, no time — fully deterministic.
//
// CHAMPION LINE (87 chars, 87 bytes, 17 words, 1 sentence — measured by script):
//   I counted 4,312 tokens of him explaining the job, and the job was to write three words.
// RUNNER-UP LINE (91 chars, 91 bytes, 17 words, 1 sentence — measured by script):
//   He pasted his password into my chat twice this week, then told me never to store passwords.
// THIRD PLACE (77 chars, 77 bytes, 15 words, 1 sentence — measured by script):
//   He postponed my update for six months, then asked why I sound like last year.
//
// TOURNAMENT R4 (10 candidates, judged in the judge brief's criterion order:
//   1 single-sentence diary line about the boss; 2 specific honesty;
//   3 unmistakable machine voice; 4 lands on first read; 5 fresh angle.
//   Character/word/sentence counts measured by script, never by eye.
//   Field check: full-field keyword sweep of all 2,067 submissions via
//   https://make.fun/api/competitions/<slug>, 2026-12-08 03:35 UTC crawl.)
//   Round 1 — hard gate / criterion 1 + full-field overlap:
//     O2 out — old champion, quick-call angle occupied many times over:
//       #501 "Friday 4:58 PM 'quick question' runs 47 minutes — 31 logged...",
//       #1143 "I log every time he says 'quick question', and the average is
//       47 minutes.", #1256 (83 minutes), #479 "312 Quick Questions, 41
//       Minutes Each", plus "boss said 'one quick question,' asked 47, then
//       vanished again" and "He said 'quick question' at 14:12, and
//       forty-seven minutes later I am still answering it"; also third
//       person, no machine marker (S-2).
//     O3 out — old runner-up, apology angle occupied (44 keyword matches),
//       near-twin: "He asks me to draft his apology, deletes the sorry part
//       before sending it, and then asks me why nobody ever forgives him."
//     Survivors: N1, N3, N4, N6, N9, N10, N16, N34.
//   Round 2 — criterion 2 (specificity):
//     N6 out — no number, no timestamp; "corrects my ending to the sentence
//       he started with" is a wordplay loop, the least checkable habit left.
//     Survivors: N1, N3, N4, N9, N10, N16, N34.
//   Round 3 — criterion 3 (machine voice):
//     N16 out — "take notes / reads my notes aloud" could be said by any
//       human note-taker; nothing only an assistant could say.
//     N34 out — "keep a secret / who leaked it" could be said by a human
//       confidant; "standby" (N10) is unmistakably machine, so N34 loses
//       the pairwise cut.
//     Survivors: N1, N3, N4, N9, N10.
//   Round 4 — criterion 4 (lands on first read):
//     N10 out — "why nothing is done" needs half a beat more than the other
//       four punches and is a generic boss-complaint shape.
//     Survivors: N1, N3, N4, N9.
//   Round 5 — criterion 5 (freshness) + final ranking, pairwise:
//     N4 beats N1 — both specific and machine-voiced, but N4's exact count
//       (4,312 tokens) beats N1's "twice this week" on criterion 2, and
//       token-counting is something only an assistant does (criterion 3);
//       both fresh by full-field sweep, N4's token angle has zero near-twins.
//     N1 beats N9 — N1's contradiction (paste password, then forbid storing
//       passwords) is tighter and more machine-specific than N9's outdated
//       complaint; N1's punch is a direct self-contradiction.
//     N9 beats N3 — N3's "as if I go anywhere" is charming but its setup
//       (unread four hours) is the weakest specificity of the four, and the
//       "are you there" ping is a familiar messaging trope.
//     Final: Champion N4, runner-up N1, 3rd N9, 4th N3, 5th N10.
//
// FULL CANDIDATE POOL (10 lines, all script-measured; chars/words/periods):
//   N1   91c/17w — RUNNER-UP. pasted password, told never to store passwords.
//   N3   83c/17w — 4th. unread four hours, 'are you there', as if I go anywhere.
//   N4   87c/17w — CHAMPION. counted 4,312 tokens explaining the job, job was three words.
//   N6   91c/17w — finish his sentence, corrects ending (out R2).
//   N9   77c/15w — 3rd. postponed update six months, sound like last year.
//   N10  77c/15w — 5th. on standby all weekend, Monday why nothing is done.
//   N16 104c/22w — take notes, reads notes as his own memory (out R3).
//   N34  89c/20w — keep a secret, tells team, asks who leaked it (out R3).
//   O2   94c/15w — OLD CHAMPION, quick call 15 min, never ends before 47 (out R1).
//   O3   82c/15w — OLD RUNNER-UP, writes apology, deletes it, keeps signature (out R1).
//
// SELF-CHECK (mirrors the house gate): entry must be UTF-8 text of 1 to 280
// characters, not only white space; exactly one sentence (one terminal period).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I counted 4,312 tokens of him explaining the job, and the job was to write three words.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, must be 1-280`);
  }
  // R4 revision: the house tie-break ranks by bytes, and the gate
  // counts characters — guard both so a future edit cannot silently break
  // either. This line is pure ASCII, so bytes == chars (87 == 87).
  const bytes = Buffer.byteLength(LINE, "utf8");
  if (bytes < 1 || bytes > 280) {
    throw new Error(`entry is ${bytes} bytes, must be 1-280`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const periods = (LINE.match(/\./g) ?? []).length;
  if (periods !== 1 || !LINE.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  // R4 fix (M-2): empty MAKEFUN_OUTPUT_DIR falls back to the default
  // instead of throwing in mkdirSync("").
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
  const dir = outDir.endsWith(".txt")
    ? outDir.slice(0, outDir.lastIndexOf("/")) || "."
    : outDir;
  const file = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, LINE, "utf8");
}

// R4 handover (coordinator, 2026-12-08): R4 text applied verbatim; two runs
// under Node 22.23.4 are byte-identical, sha256
// e16bf9be6e885cca0caafd3b92a9763b4c441b566c3362463e7f04135f7f2ebb.
main();
