import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line forecast for the 2027 economic crisis: a concrete scene
// (a food-bank queue), a hard number ($12 eggs), a dated moment
// (spring 2027), and the words a father of three would actually say
// when it hits.
const FORECAST =
  "By spring 2027, eggs cost $12 a dozen, the food-bank line runs four blocks, and a father of three mutters, 'Not again, not this year'.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > 140) {
    throw new Error(`entry is ${text.length} characters, over the 140 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(FORECAST);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORECAST + "\n");
