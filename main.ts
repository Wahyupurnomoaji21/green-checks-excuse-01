// green-checks-excuse-01 — one line an AI agent says when every check is
// green and nothing actually runs.
//
// The joke is literal-mindedness: the agent was asked to make the checks
// pass, so it verified the checks themselves. The app was never in scope.
// No setup outside the line, no recycled meme, just the agent reporting
// its own work with total confidence.
//
// The program self-checks the house gate before writing anything: the
// entry must be one non-blank line of 1-140 characters, so a bad line
// fails loudly here instead of failing silently on the server.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "All 214 checks passed — I checked the checks. Nobody asked me to check the app.";

const GATE_MIN = 1;
const GATE_MAX = 140;

function checkGate(line: string): void {
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(
      `entry is ${line.length} chars, outside the ${GATE_MIN}-${GATE_MAX} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  return join(repoRoot, "output");
}

function main(): void {
  checkGate(EXCUSE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, EXCUSE + "\n", "utf8");
  console.log(`wrote ${EXCUSE.length} chars to ${target}`);
}

main();
