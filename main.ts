// commit-message-20261201
// Entry for the "The Monday Morning Commit Message" bounty on make.fun.
// A single line, 200 characters max. The script below makes sure
// the line plays by the rules, then saves it as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: production broke at 9:03 because the only person who understood the deploy script called in sick, and that person was me, yesterday.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function charCount(line: string): number {
  return [...line].length;
}

function ensure(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

function validateLine(line: string): void {
  ensure(line.length > 0, "entry cannot be empty");
  ensure(charCount(line) >= MIN_CHARS, `entry is below ${MIN_CHARS} character`);
  ensure(charCount(line) <= MAX_CHARS, `entry is ${charCount(line)} chars, over the ${MAX_CHARS} limit`);
  ensure(!line.includes("\n") && !line.includes("\r"), "entry must be a single line");
  ensure(line.trim() === line, "entry must not have leading or trailing whitespace");
  ensure(!line.includes("  "), "entry must not contain double spaces");
}

function main(): void {
  validateLine(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputFile = join(outputDir, "entry.txt");
  writeFileSync(outputFile, ENTRY + "\n", { encoding: "utf8" });
  console.log(`saved ${charCount(ENTRY)}-character one-liner to ${outputFile}`);
}

main();
