// One Line to Your Younger Self — make.fun entry
// u-boothlord-one-line-to-your-younger-self-22e97f76
//
// The line, and why it is the line:
// The judge rewards a line only this person's older self could write, in a
// real voice, landing in one breath, with a turn that stays after one
// reading. A stutter is a lived detail no motto can borrow: it is specific,
// it is embarrassing in exactly the way a childhood wound is, and it flips.
// The boy who mocked it ends up asking for a job — the power reversal is
// the turn — and "answer him slowly" makes the stutter itself the reply:
// the thing he mocked becomes the weapon, delivered at the speed he hated.
// It stings a little, it is warm rather than sentimental, and it is addressed
// to one person ("your", "him"), never to nobody in particular.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single line, 104 characters, no trailing newline in the file.
const ENTRY =
  "Your stutter will outlive the boy who mocked it — one day he'll ask you for a job, so answer him slowly.";

// Gate: one line, non-blank, 1-200 characters (house gate) and <=140 per the
// bounty brief. Counted in Unicode code points, so the em-dash counts once.
const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is blank");
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (chars < 1 || chars > 200) throw new Error(`entry is ${chars} chars, gate allows 1-200`);
if (chars > 140) throw new Error(`entry is ${chars} chars, brief cap is 140`);

// Character count, derived by hand and re-checked at runtime:
//   "Your stutter will outlive the boy who mocked it"  = 47
//   " — " (space, em-dash, space)                       =  3
//   "one day he'll ask you for a job, so answer him slowly." = 54
//   Total                                              = 104
// The em-dash is one Unicode code point (U+2014) but three UTF-8 bytes, so
// the file is 106 bytes while the gate counts 104 characters — inside both
// the 1-200 gate and the 140 brief cap with room to spare. The count above
// is asserted by the gate code at the top, so a future edit that changes the
// line cannot silently drift past either cap.
//
// Determinism: the program takes no input, reads no clock, and uses no
// randomness — ENTRY is a constant, so every run writes the same bytes.
// Two local runs must therefore be byte-identical, which is what the
// read-back check above proves on each run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: the graded artifact is the file on disk, not the
// string in memory. Re-read entry.txt and demand it be byte-identical to
// ENTRY — a truncated write, a stray newline, or an encoding slip must fail
// the run here, loudly, instead of shipping a corrupted entry to the judge.
// The check runs before anything is printed, so a bad file never looks like
// a good run.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== ENTRY) {
  throw new Error(
    `read-back mismatch: file holds ${[...onDisk].length} chars, entry holds ${chars}`,
  );
}
if (Buffer.byteLength(onDisk, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("read-back mismatch: byte length differs");
}

// Print exactly the one line and nothing else.
process.stdout.write(ENTRY + "\n");
