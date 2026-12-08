import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SECTIONS: string[] = [
  "You are a senior TypeScript engineer building a complete app in one pass.",
  "Project: <APP: name, purpose, users>.",
  "Stack: TypeScript strict mode, <FRAMEWORK>, <TEST-RUNNER>.",
  "Rules (non-negotiable): strict typing everywhere — no any, no as casts, no ts-ignore; every function has explicit parameter and return types; every error path handled explicitly (Result or try/catch, no silent catch, no unhandled promise); every feature ships with a test that fails before the fix and passes after; npm run build, npm run lint and npm test must all pass with zero warnings.",
  "Verify before shipping: run the full suite, fix every failure, then show the green build log, lint output and test summary as proof.",
  "If a requirement is unclear, choose the safest typed option and note the assumption.",
  "Deliver: source, tests, README with run steps.",
];

function buildFormula(): string {
  const joined: string = SECTIONS.join(" ");
  if (joined.includes("  ")) {
    throw new Error("formula contains a doubled space");
  }
  return joined;
}

function resolveOutputDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

function validateFormula(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`formula is ${text.length} chars, outside the 1-1000 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("formula holds only whitespace");
  }
}

function writeEntry(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const target: string = join(dir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

function verifyEntry(target: string, expected: string): void {
  const back: string = readFileSync(target, "utf8");
  if (back !== expected + "\n") {
    throw new Error("entry.txt read-back differs from what was written");
  }
}

function main(): void {
  const formula: string = buildFormula();
  validateFormula(formula);
  const target: string = writeEntry(resolveOutputDir(), formula);
  verifyEntry(target, formula);
}

main();
