// PostToolUse hook: format and lint a JavaScript/CSS file right after Claude edits it.
//
// Reads the hook JSON from stdin. Prettier formats the file and ESLint fixes what it
// can by itself; if problems remain, prints them to stderr and exits 2 so Claude sees
// them and fixes them.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const bin = (name) => path.join(projectDir, "node_modules", name);

function run(script, args) {
  return spawnSync(process.execPath, [script, ...args], {
    cwd: projectDir,
    encoding: "utf8",
  });
}

function main() {
  let filePath;
  try {
    filePath = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path ?? "";
  } catch {
    return 0;
  }
  if (!/\.(c|m)?js$|\.css$|\.json$/.test(filePath) || !existsSync(filePath)) {
    return 0;
  }
  if (!existsSync(bin("prettier"))) {
    return 0; // `npm install` has not run yet
  }

  run(bin("prettier/bin/prettier.cjs"), ["--write", "--log-level", "silent", filePath]);
  if (!/\.(c|m)?js$/.test(filePath)) {
    return 0;
  }
  const remaining = run(bin("eslint/bin/eslint.js"), ["--fix", filePath]);
  if (remaining.status !== 0) {
    console.error(remaining.stdout || remaining.stderr);
    return 2;
  }
  return 0;
}

process.exit(main());
