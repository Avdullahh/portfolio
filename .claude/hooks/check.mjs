// Stop-hook check runner for Claude Code.
// Usage in .claude/settings.json: node .claude/hooks/check.mjs "cmd 1" "cmd 2"
// Runs each command in order. If one fails, prints its output to stderr and exits 2,
// which makes Claude keep working and fix it. Skips everything when git shows no changes,
// so plain questions don't pay for a full check run.
import { execSync } from "node:child_process";

const cmds = process.argv.slice(2);

function changedFiles() {
  try {
    return execSync("git status --porcelain", { encoding: "utf8" }).trim() !== "";
  } catch {
    return true; // not a git repo: run the checks anyway
  }
}

if (cmds.length === 0 || !changedFiles()) process.exit(0);

for (const cmd of cmds) {
  try {
    execSync(cmd, { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
  } catch (err) {
    const out = `${err.stdout ?? ""}${err.stderr ?? ""}`.trim();
    process.stderr.write(`Check failed: ${cmd}\n${out.slice(-4000)}\nFix this before finishing.\n`);
    process.exit(2);
  }
}
