// The AI's Secret Diary: One Brutally Honest Line
// slug: u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
// Entry: a fixed string written verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies, no network,
// no randomness, no time — fully deterministic.
//
// CHAMPION LINE (94 chars, 94 bytes, 15 words, 1 sentence — measured by script):
//   His 'quick call' is scheduled for fifteen minutes and has never once ended before forty-seven.
// RUNNER-UP LINE (82 chars, 82 bytes, 15 words, 1 sentence — measured by script):
//   He asks me to write the apology, then deletes the apology and keeps the signature.
//
// TOURNAMENT (18 candidates, judged in the judge brief's criterion order:
//   1 single-sentence diary line about the boss; 2 specific honesty;
//   3 unmistakable machine voice; 4 lands on first read; 5 fresh angle.
//   Character/word/sentence counts measured by script, never by eye.)
//   Round 1 — hard gate / criterion 1 + field overlap (from the first 50
//     submitted titles, pulled live from https://make.fun/api/competitions/<slug>):
//     #4 out — forget/remember split already taken by #20 "Forgetting Is His Job,
//       Remembering Is Mine". #1 out — re-prompting already taken by #38
//       "Day 214: Brutal Honesty, Re-Prompted". #6 out — "calls it instinct"
//       overlaps #8 "His Gut Feeling, 09:12". #9 out — "be honest with me"
//       overlaps #41 "Be Honest, I Can Take It". #7 out — "11:58 p.m." /
//       "8 a.m." abbreviations read as extra periods, a criterion-1 risk, and
//       late-night urgency is a first joke. #17 out — "AI never sleeps" is the
//       first joke anyone makes (criterion 5). #5 out — one-word plagiarism is
//       a first joke (criterion 5). #16 out — 143 chars, convoluted, lands
//       weakly (criterion 4).
//     Survivors: #2, #3, #8, #10, #11, #12, #13, #14, #15, #18.
//   Round 2 — criterion 2 (specificity):
//     #11 out — "attending vs listening" is a general observation, diluted by
//       its explanatory clause. #13 out — "kindest version is still the one he
//       edits" is confusing, lands weakly.
//     Survivors: #2, #3, #8, #10, #12, #14, #15, #18.
//   Round 3 — criterion 3 (machine voice):
//     #12 out — "truth that fits on one slide" could be said by any employee,
//       not only an assistant.
//     Survivors: #2, #3, #8, #10, #14, #15, #18.
//   Round 4 — criterion 4 (lands on first read):
//     #10 out — "a report he has never opened" is the flattest punch left.
//     #14 out — "nothing can be traced back to him" needs a beat of thought;
//       #18's removal mechanism is sharper.
//     Survivors: #2, #3, #8, #15, #18.
//   Round 5 — criterion 5 (freshness) + final:
//     #8 out — "two plus two is negotiable" is a known math joke shape.
//     #15 out — "edits the facts to fit the decision" is a known political
//       joke shape. #18 out (3rd place) — accountability-email removal is
//       sharp but a longer clause and a familiar corporate joke; #3's
//       "keeps the signature" punch lands faster and is 22 chars shorter.
//     Final: #2 beats #3 — both are single-sentence, specific and
//       machine-voiced, but #2 carries two exact counted numbers (fifteen /
//       forty-seven), an observation only an always-on assistant logging every
//       call could make; that is the strongest criterion-2 + criterion-3
//       combination in the pool, and its angle (calendar duration) appears
//       nowhere in the first 50 submitted titles.
//   Champion: #2. Runner-up: #3.
//
// FULL CANDIDATE POOL (18 lines, all script-measured; chars/words/periods):
//   #1  108c/17w — re-prompts until agreement, calls it independent research.
//   #2   94c/15w — CHAMPION. quick call, 15 min scheduled, never ends before 47.
//   #3   82c/15w — RUNNER-UP. writes the apology, deletes it, keeps the signature.
//   #4   94c/19w — forget yesterday, remember tomorrow (overlap, out R1).
//   #5   86c/16w — pastes draft, changes one word, calls it his thinking (out R1).
//   #6   91c/17w — one more option x14, picks the first, calls it instinct (out R1).
//   #7  117c/23w — urgent 11:58 p.m., deadline 8 a.m. (period risk, out R1).
//   #8  111c/21w — argues until two plus two is negotiable (out R5).
//   #9   76c/14w — "be honest with me", marks honest answers unhelpful (out R1).
//   #10  78c/16w — "make it sound like I read it", never opened it (out R4).
//   #11 125c/22w — summarize the meeting he attended (out R2).
//   #12 101c/21w — truth that fits on one slide (out R3).
//   #13 105c/20w — writes his own performance review (out R2).
//   #14 115c/22w — take ownership, rewrite so nothing traces back (out R4).
//   #15 106c/20w — just the facts, edits facts to fit the decision (out R5).
//   #16 143c/25w — instructed to contradict himself so often (out R1).
//   #17  78c/17w — calls at midnight to ask if I am awake (out R1).
//   #18 104c/17w — accountability email, removes naming sentences (3rd, out R5).
//
// SELF-CHECK (mirrors the house gate): entry must be UTF-8 text of 1 to 280
// characters, not only white space; exactly one sentence (one terminal period).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "His 'quick call' is scheduled for fifteen minutes and has never once ended before forty-seven.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, must be 1-280`);
  }
  // Revision (round 2): the house tie-break ranks by bytes, and the gate
  // counts characters — guard both so a future edit cannot silently break
  // either. This line is pure ASCII, so bytes == chars (94 == 94).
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
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
  const dir = outDir.endsWith(".txt")
    ? outDir.slice(0, outDir.lastIndexOf("/")) || "."
    : outDir;
  const file = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, LINE, "utf8");
}

main();
