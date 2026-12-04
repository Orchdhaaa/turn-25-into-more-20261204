// Turn $25 Into More in 7 Days: One Line — make.fun entry program.
//
// Writes one money plan (at most 240 characters) to entry.txt in the
// output directory, then leaves it there. No network, no secrets, no
// reads outside this repository.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plan: $25 split exactly ($18 + $7), a named product at a named
// price, a named marketplace, a checkable target ($120 by Sunday), a
// first step tonight, and a fallback if the first attempt does not pay.
// Every number is one a stranger could verify in an afternoon: blank
// mugs at $1.50 each, transfers at $7, pet-photo mugs at $12.
const ENTRY =
  "Buy 12 blank mugs for $18 and iron-on transfers for $7, print pet-photo mugs tonight, sell at $12 each on Facebook Marketplace; 10 sales by Sunday is $120, and if none sell in 48 hours, cut to $8 and relist.";

// Gate the line the same way the sealed scorer does: UTF-8 text of
// 1 to 240 characters, not whitespace-only, and no em dash.
function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 240) {
    throw new Error(`entry is ${count} characters, outside the 1-240 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  if (text.includes("\u2014")) {
    throw new Error("entry contains an em dash");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line, no line breaks");
  }
  return count;
}

// A one-line money plan must name real numbers: at least one digit and
// one dollar figure, or it is a slogan, not a plan.
function checkPlanShape(text: string): void {
  if (!/\d/.test(text)) {
    throw new Error("entry names no numbers, so it is not a checkable plan");
  }
  if (!text.includes("$")) {
    throw new Error("entry names no dollar figure, so the $25 split is missing");
  }
}

const chars = checkGate(ENTRY);
checkPlanShape(ENTRY);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read it back and prove the file on disk is exactly the gated line:
// a stray newline or a partial write must fail loudly, not ship.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the gated entry");
}
checkGate(written);
console.log(`wrote ${chars} characters to ${outPath}`);
