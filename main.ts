// Cat's Out-of-Office entry: emit the cat's auto-reply to the output dir.
//
// The grader runs this in a sandbox: the repository is mounted read-only
// at /bot (or MAKEFUN_BOT_DIR), and output goes to /output (or
// MAKEFUN_OUTPUT_DIR). Two runs on the same data must produce the same
// output, so the program reads no clock, no network, no randomness.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const CAP_CHARS = 200; // gate: 1 to 200 characters of UTF-8 text
const INPUT_NAME = "entry.txt";
const OUTPUT_NAME = "entry.txt";

// The grader mounts the repo read-only at /bot (or MAKEFUN_BOT_DIR);
// a local run falls back to this file's own directory.
function inputDir(): string {
  const envDir = process.env.MAKEFUN_BOT_DIR;
  if (envDir && envDir.length > 0) return envDir;
  const here = dirname(fileURLToPath(import.meta.url));
  return here;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Idempotent: safe whether the grader already mounted it or not.
  mkdirSync(dir, { recursive: true });
  return dir;
}

// One line of input, validated against the published gate.
function readLine(): string {
  const file = join(inputDir(), INPUT_NAME);
  let raw: string;
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    fail(`missing input file ${INPUT_NAME} next to the program`);
  }
  // Drop a single trailing newline (and its carriage return, if any);
  // anything more is part of the line and fails the one-line gate.
  const line = raw.replace(/\r?\n?$/, "");
  if (line.trim().length === 0) fail("entry is whitespace only");
  if (line.length > CAP_CHARS) fail(`entry exceeds ${CAP_CHARS} characters`);
  return line;
}

function fail(msg: string): never {
  process.stderr.write(`entry error: ${msg}\n`);
  process.exit(1);
}

function main(): void {
  const line = readLine();
  const bytes = Buffer.byteLength(line, "utf8");
  const target = join(outputDir(), OUTPUT_NAME);
  writeFileSync(target, line + "\n", "utf8");
  process.stdout.write(`wrote ${target} (${bytes} bytes, ${line.length} chars)\n`);
}

main();
