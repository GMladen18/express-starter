---
paths:
  - "src/controllers/**/*.js"
---

# Controllers

- One router per file: `const router = express.Router();`, exported as `module.exports = { router };`, with the file named after the feature. Register it in `controllers/index.js` with `app.use(<name>.router)`.
- Mount every router at the root (`app.use(router)`, no prefix) and write the full path in each route (`router.get("/recipes/:id", ...)`), so every URL is visible in one place and the smoke test can find it.
- Controllers never use the database client (`src/db.js`) or Prisma. Call functions from `../models/<name>` instead.
- Routes stay short and `async`: read `req.params` / `req.query` / `req.body`, validate, `await` a model function, then `res.render(...)`, `res.redirect(...)` or `res.json(...)`. Express 5 catches errors thrown in async routes, so no `try/catch` just to report errors.
- Views are referenced as `"<feature>/<page>.njk"` and get plain data (objects and arrays from the models).
- Pages that change data use POST, then redirect (never render after a POST).
- Validate and trim user input (`(req.body.name ?? "").trim()`); a missing or empty field is ignored (redirect back) or re-renders the form with an error message, never a crash. Turn ids from the URL into the right type before using them, and answer unknown ids with `res.status(404)`.
- Routes that JavaScript calls with `fetch()` return `res.json(...)` with a proper status code (`res.status(400).json(...)` for bad input) and live in the same router under a clear URL such as `/messages/add`.
- Give every route a one-line `/** ... */` comment above it.
- Every new route needs a test in `tests/controllers/`.
