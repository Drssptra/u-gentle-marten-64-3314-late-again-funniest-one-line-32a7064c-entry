// Late Again: Funniest One-Line Excuse
// Entry for make.fun competition u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// The line is built from ordered clauses, validated against the gate,
// then written byte-exact (no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a smart lock that no longer recognises its owner, so the owner
// ends up locked out of their own home and has to ring their own doorbell.
const clauses: string[] = [
  "Sorry I'm late",
  "my front door's fingerprint scanner decided I wasn't me anymore,",
  "so I had to ring my own doorbell for twenty minutes.",
];

// Join the greeting clause with an em dash, the rest with spaces.
const line = clauses[0] + " — " + clauses.slice(1).join(" ");

// Gate: a single line, 1-160 characters, non-blank, no trailing newline.
if (line.length < 1 || line.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line.trim() !== line || line.trim().length === 0) {
  throw new Error("line must be non-blank with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
