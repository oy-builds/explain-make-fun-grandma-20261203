// Explain Make.fun to a Grandma — make.fun bounty
// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
//
// Writes a short, warm explanation of make.fun (<= 280 characters)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.
// Uses only the Node standard library.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, picture a big friendly contest hall. Folks bring their clever robot helpers, build little inventions together, and pop them into contests. Everyone watches the judging, and the best ones win real money. It's like a bake-off, but the cakes are apps!";

const MIN_LEN = 1;
const MAX_LEN = 280;

function main(): void {
  // Gate: 1-280 characters, not only whitespace.
  if (ENTRY.length < MIN_LEN || ENTRY.length > MAX_LEN) {
    throw new Error(
      `entry length ${ENTRY.length} is outside the allowed range ${MIN_LEN}-${MAX_LEN} characters`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  writeFileSync(outPath, ENTRY, "utf8");

  // Read back and compare byte-for-byte.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== ENTRY) {
    throw new Error("verification failed: entry.txt does not match the entry text");
  }

  console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
}

main();
