// Shared test setup. Require this FIRST in every test file:
//   const { app, resetDb } = require("../helpers");
// Each test file gets its own fresh, temporary database; the real one is never touched.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { after, beforeEach } = require("node:test");

try {
  process.loadEnvFile(); // reads .env (only TEST_DATABASE_URL is used here)
} catch {
  // no .env file
}

// SQLite: a new temporary file per test file. MongoDB: set TEST_DATABASE_URL in .env (see README).
const dbFile = `test-${process.pid}.sqlite`;
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL || `file:./${dbFile}`;
process.env.NODE_ENV = "test";

/** Delete the temporary test database files. */
function removeDbFiles() {
  for (const suffix of ["", "-journal"]) {
    fs.rmSync(path.join(__dirname, "..", "prisma", dbFile + suffix), { force: true });
  }
}

// Create the tables in a brand-new database (no reset needed, nothing to lose).
removeDbFiles();
execFileSync(
  process.execPath,
  [require.resolve("prisma/build/index.js"), "db", "push", "--skip-generate"],
  { stdio: ["ignore", "ignore", "inherit"], env: process.env },
);

const { Prisma } = require("@prisma/client");
const prisma = require("../src/db");
const { createApp } = require("../src/app");

/** Delete every row of every table (tables that others point to are retried last). */
async function resetDb() {
  let pending = Prisma.dmmf.datamodel.models.map((m) => m.name[0].toLowerCase() + m.name.slice(1));
  for (let round = 0; pending.length > 0 && round < 10; round++) {
    const failed = [];
    for (const model of pending) {
      await prisma[model].deleteMany().catch(() => failed.push(model));
    }
    pending = failed;
  }
}

beforeEach(resetDb);

after(async () => {
  await prisma.$disconnect();
  removeDbFiles();
});

module.exports = { app: createApp(), prisma, resetDb };
