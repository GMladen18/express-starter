require("../helpers");
const assert = require("node:assert/strict");
const { test } = require("node:test");

const messages = require("../../src/models/messages");

test("getAll is empty at start", async () => {
  assert.deepEqual(await messages.getAll(), []);
});

test("create and getAll, newest first", async () => {
  await messages.create("Ada");
  await messages.create("Grace");
  const names = (await messages.getAll()).map((m) => m.name);
  assert.deepEqual(names, ["Grace", "Ada"]);
});
