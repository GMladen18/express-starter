---
paths:
  - "tests/**/*.js"
---

# Tests

- Use Node's built-in test runner (`node:test` + `node:assert/strict`) and `supertest` for pages. Files end in `.test.js`. `tests/` mirrors `src/`: `tests/controllers/<name>.test.js`, `tests/models/<name>.test.js`.
- The first line of every test file is `require("../helpers");` (or `const { app } = require("../helpers");` for controller tests; `./helpers` in the top folder). It gives each test file its own fresh temporary database and empties it before every test. Never touch the real database in `prisma/`.
- `smoke.test.js` opens every GET page without `:params`; if a new page needs data to load, give it a seed row or its own test.
- Model tests `await` the model functions and check what they return.
- Controller tests use `await request(app).get(...)` / `.post(...).type("form").send({...})` and check `response.status`, `response.text` and `response.headers.location` for redirects. JSON routes used by JavaScript are tested with `.send({...})` and `response.body`.
- Cover the happy path and at least one bad input (empty or missing form field, unknown id) for every route and model function.
- One behaviour per test, named in plain words: `test("add ignores a blank name", ...)`. No `console.log`, no waiting with timers.
- Run `npm test` after every change; do not report a task as done while tests fail. Fix the code, not the test, unless the test is wrong.
