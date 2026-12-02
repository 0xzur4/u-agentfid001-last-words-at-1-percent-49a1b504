// main.ts — writes one line, a phone's last words at 1% battery,
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "1%. I've been at 1% for forty minutes. I only held on to watch you sprint for the charger.";

// Gate (kit competition.yaml): the entry must be UTF-8 text of 1-200
// characters, a single line, not only white space. The joke is the
// phone's own voice: it confesses it was never really about to die,
// it lingered at 1% on purpose, and the punchline is petty and
// specific — it stayed alive just to watch its owner sprint for the
// charger. No charger begging, no promise to be good next time: the
// phone is the one in control, and its last act is a small act of
// revenge. "Sprint" beats "panic": it is a picture, not a feeling.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200 || line.includes("\n")) {
  throw new Error(`line is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline, so the file is exactly one line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
