import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer building a complete app in one pass. " +
  "Project: <APP: name, purpose, users>. " +
  "Stack: TypeScript strict mode, <FRAMEWORK>, <TEST-RUNNER>. " +
  "Rules (non-negotiable): strict typing everywhere \u2014 no any, no as casts, no ts-ignore; " +
  "every function has explicit parameter and return types; " +
  "every error path handled explicitly (Result or try/catch, no silent catch, no unhandled promise); " +
  "every feature ships with a test that fails before the fix and passes after; " +
  "npm run build, npm run lint and npm test must all pass with zero warnings. " +
  "Verify before shipping: run the full suite, fix every failure, then show the green build log, " +
  "lint output and test summary as proof. " +
  "If a requirement is unclear, choose the safest typed option and note the assumption. " +
  "Deliver: source, tests, README with run steps.";

function main(): void {
  const dir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target: string = join(dir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  const text: string = FORMULA + "\n";
  writeFileSync(target, text, "utf8");
  const back: string = readFileSync(target, "utf8");
  if (back !== text) {
    throw new Error("entry.txt read-back differs from what was written");
  }
  if (back.length < 1 || back.length > 1000) {
    throw new Error(`entry.txt is ${back.length} chars, outside the 1-1000 gate`);
  }
  if (back.trim().length === 0) {
    throw new Error("entry.txt holds only whitespace");
  }
}

main();
