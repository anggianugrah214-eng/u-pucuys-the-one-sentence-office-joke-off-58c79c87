// The One-Sentence Office Joke-Off — one sharp joke about office life.
// The program writes one joke to /output/entry.txt, where the sealed gate
// scorer reads it. Gate: UTF-8 text of 1 to 199 characters, one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: asking IT for a faster laptop and getting a motivational poster
// of one instead. Setup pays off in a surprising turn, the premise is fresh
// (not the recycled printer / Monday / "this meeting could have been an
// email" material), and it lands on one read at 77 characters.
const LINE = "I asked IT for a faster laptop and they gave me a motivational poster of one.";

// The gate is 1–199 characters, one sentence: refuse to write a line that would fail it.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  console.error(`Line is ${LINE.length} characters, outside the 1–199 one-sentence gate.`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
