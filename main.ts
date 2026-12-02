// "Apakah semua air sama?" — one-line answer, written to /output/entry.txt.
//
// The line below won an 8-candidate head-to-head judged on the competition's
// own criteria: on-subject answer with a reason, wit, sharpness, clarity,
// originality. The program only writes that line; it reads nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ANSWER =
  "Tidak: H2O-nya sama, mineralnya tidak — makanya air keran gratis, air botolan bikin kaya yang jual.";

// The gate needs 1–140 characters of non-blank UTF-8 text on ONE line;
// fail loudly instead of writing an entry the scorer would refuse.
if (
  ANSWER.length < 1 ||
  ANSWER.length > 140 ||
  ANSWER.trim().length === 0 ||
  ANSWER.includes("\n")
) {
  throw new Error(`answer is ${ANSWER.length} characters, gate needs 1-140 on one line`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, ANSWER, "utf8");
