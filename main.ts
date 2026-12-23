// Phone at 1%: The Funniest Excuse — one funny line in English, at
// most 140 characters: the phone's excuse for dying at 1% battery.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Blame TikTok: you opened it 'for one minute' at 9:04; it's 10:08, I'm at 1%, and you're filming my death — for TikTok.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-140 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 140) throw new Error(`gate: ${chars} chars, need 1-139`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["Blame TikTok", "for one minute", "9:04", "10:08", "1%", "filming my death"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
