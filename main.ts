// Out-of-Office One-Liner Showdown
// Writes one warm, dry-witted out-of-office auto-reply line to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock. Two runs are
// byte-identical. Exits 0.
//
// The line (<=120 chars, single line, UTF-8):
//   "Out of office until Monday — somewhere with bad Wi-Fi and good intentions.
//    I'll reply when both cooperate."

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Out of office until Monday \u2014 somewhere with bad Wi-Fi and good " +
  "intentions. I'll reply when both cooperate.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only whitespace. Write exactly the line — no trailing newline, so the
// file holds precisely what the judge reads.
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// Create the output directory if missing, but never delete it: the grader
// owns /output, and removing it breaks the sandbox (EPERM).
mkdirSync(outDir, { recursive: true });

// Self-check the gate before writing: fail loudly rather than ship an
// invalid entry (a gate failure scores 0 and is never judged).
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
writeFileSync(outFile, LINE, "utf8");
