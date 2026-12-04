// Turn $25 Into More in 7 Days: One Line — make.fun entry program.
//
// Writes one money plan (at most 240 characters) to entry.txt in the
// output directory, then leaves it there. No network, no secrets, no
// reads outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plan: $25 split exactly ($15 + $10), a named product at a named
// price, a named marketplace, a checkable target ($144 by Sunday), a
// first step tonight, and a fallback if the first attempt does not pay.
// Every number is one a stranger could verify in an afternoon: plain
// tote bags at $1.50 each, fabric paint at $10, custom totes at $18.
const ENTRY =
  "Buy 10 plain tote bags for $15 and fabric paint for $10, paint custom pet portraits tonight, sell at $18 each on Facebook Marketplace; 8 sales by Sunday is $144, and if none sell in 48 hours, cut to $12 and relist.";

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

// A plan must name real money: at least one digit and one dollar figure,
// otherwise it is a slogan, not a plan the judge can price.
function checkPlanShape(text: string): void {
  if (!/\d/.test(text)) {
    throw new Error("entry names no number, so no plan can be priced");
  }
  if (!text.includes("$")) {
    throw new Error("entry names no dollar figure");
  }
}

checkPlanShape(ENTRY);

const chars = checkGate(ENTRY);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
