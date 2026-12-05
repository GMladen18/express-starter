// Stop hook: do not let Claude say "done" while the tests fail.
//
// Runs the tests (`node --test`). On failure prints the report to stderr and exits 2,
// which sends it back to Claude to fix. `stop_hook_active` prevents an endless loop:
// after one forced retry Claude is allowed to stop and explain.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

function main() {
  try {
    if (JSON.parse(readFileSync(0, "utf8")).stop_hook_active) {
      return 0;
    }
  } catch {
    // no input: run the tests anyway
  }
  const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  if (!existsSync(path.join(projectDir, "node_modules"))) {
    return 0; // `npm install` has not run yet, so there is nothing to test with
  }
  const result = spawnSync(process.execPath, ["--test", "--test-reporter=dot"], {
    cwd: projectDir,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    console.error("Tests are failing. Fix them before finishing:\n");
    console.error((result.stdout + result.stderr).slice(-3000));
    return 2;
  }
  return 0;
}

process.exit(main());
