const { app } = require("../helpers");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { after, before, test } = require("node:test");
const request = require("supertest");

const { LAB_FOLDER } = require("../../src/controllers/design_lab");

// A temporary topic with designs A and B, removed again after the tests.
const topic = `test-topic-${process.pid}`;
const topicFolder = path.join(LAB_FOLDER, topic);

before(() => {
  fs.mkdirSync(topicFolder, { recursive: true });
  for (const variant of ["a", "b"]) {
    fs.writeFileSync(path.join(topicFolder, `${variant}.njk`), `Design ${variant} here`);
  }
});

after(() => fs.rmSync(topicFolder, { recursive: true, force: true }));

test("index lists topics", async () => {
  const response = await request(app).get("/design-lab");
  assert.match(response.text, new RegExp(topic));
});

test("compare shows each existing variant", async () => {
  const response = await request(app).get(`/design-lab/${topic}`);
  assert.match(response.text, /Design A/);
  assert.match(response.text, /Design B/);
  assert.doesNotMatch(response.text, /Design C/);
});

test("shows one variant", async () => {
  const response = await request(app).get(`/design-lab/${topic}/b`);
  assert.equal(response.text, "Design b here");
});

test("unknown topic or variant is 404", async () => {
  assert.equal((await request(app).get("/design-lab/nope")).status, 404);
  assert.equal((await request(app).get(`/design-lab/${topic}/c`)).status, 404);
  assert.equal((await request(app).get(`/design-lab/${topic}/..`)).status, 404);
});

test("hidden in production", async () => {
  process.env.NODE_ENV = "production";
  try {
    assert.equal((await request(app).get("/design-lab")).status, 404);
  } finally {
    process.env.NODE_ENV = "test";
  }
});
