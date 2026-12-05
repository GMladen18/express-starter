require("./helpers");
const assert = require("node:assert/strict");
const { test } = require("node:test");

const messages = require("../src/models/messages");
const { seed } = require("../src/seed");

test("seed adds sample data", async () => {
  await seed();
  assert.ok((await messages.getAll()).length >= 1);
});
