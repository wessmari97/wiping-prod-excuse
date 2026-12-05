// The Excuse You Blurt Out After Wiping Production — make.fun bounty
// u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.
//
// The entry is a single short line, at most 140 characters: the excuse a
// developer blurts out in the first second after deleting the production
// database. The line below is that exact blurt — not a joke about the
// disaster, but the developer reaching for a metric to soften it: the
// latency is zero now. It sounds like something said out loud before the
// brain catches up, and the laugh lands because the spin is technically true.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one single line within
// 140 chars — a stray newline would break the "one line" contract even
// inside the character cap, so the gate checks for that explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'Good news: our database latency just hit zero milliseconds!';

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
