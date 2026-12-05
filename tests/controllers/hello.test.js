const { app } = require("../helpers");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const request = require("supertest");

test("index shows the greeting", async () => {
  const response = await request(app).get("/");
  assert.match(response.text, /Hello, World!/);
});

test("add saves a name and redirects home", async () => {
  const response = await request(app).post("/add").type("form").send({ name: "Ada" });
  assert.equal(response.headers.location, "/");
  assert.match((await request(app).get("/")).text, /Hello, Ada!/);
});

test("add ignores a blank name", async () => {
  await request(app).post("/add").type("form").send({ name: "   " });
  assert.doesNotMatch((await request(app).get("/")).text, /<li>/);
});

test("add ignores a missing name", async () => {
  const response = await request(app).post("/add").type("form").send({});
  assert.equal(response.status, 302);
});
