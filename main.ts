// ECHO HARVEST — Pitch a Game in One Line (make.fun)
// Second pass: the same pitch, now with the gate's own checks built in.
// The pitch (137 characters, limit 140) names the game, shows its hook,
// and conjures a moment of play: a deaf cartographer mapping a drowned
// city by borrowing strangers' footsteps, while every echo fades and
// the map forgets her back.
//
// /output is a mount point in the grading sandbox: this program never
// deletes or rebuilds the output directory itself, it only clears stale
// entries inside it and writes entry.txt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "ECHO HARVEST: a deaf cartographer maps a drowned city by borrowing strangers' footsteps — every echo fades, and the map forgets you back.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("pitch must not be only white space");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `pitch is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear stale entries inside the output directory; the directory
// itself is never removed or recreated.
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

validate(PITCH);
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`wrote entry.txt (${PITCH.length} chars, limit ${MAX_CHARS})`);
