const { app } = require("./helpers");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const request = require("supertest");

/** Every GET route without parameters, from every controller. */
function getRoutes(stack = app.router.stack) {
  return stack.flatMap((layer) => {
    if (layer.route) {
      const path = layer.route.path;
      return layer.route.methods.get && !path.includes(":") ? [path] : [];
    }
    return layer.handle?.stack ? getRoutes(layer.handle.stack) : [];
  });
}

test("every page loads", async () => {
  const routes = getRoutes();
  assert.ok(routes.length > 0);
  for (const route of routes) {
    const response = await request(app).get(route);
    assert.ok(response.status < 500, route);
  }
});
