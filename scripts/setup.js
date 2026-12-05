// Runs after `npm install`: creates `.env` from `.env.example` the first time.
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const env = path.join(root, ".env");

if (!fs.existsSync(env)) {
  fs.copyFileSync(path.join(root, ".env.example"), env);
  console.log("Created .env from .env.example");
}
