# Express starter app

A small Node.js + Express app built by a student team. Views are Nunjucks templates (Jinja-like), data goes through
the Prisma ORM to SQLite by default, so the team can move to MongoDB later by changing only the schema provider and
`DATABASE_URL`. The layout is MVC: `controllers/` (routes), `models/` (data), `views/` (HTML).
The students are beginners: explain things in plain, non-technical words, in the language noted in `PROJECT.md`.

## First thing in every session

1. If `PROJECT.md` does not exist, the team has not defined its idea yet. Run the `new-project` skill (an interview in
   Bulgarian or English) before anything else. Do not build anything until `PROJECT.md` exists.
2. If `PROJECT.md` exists but `DESIGN.md` does not, suggest that the designer runs `new-design` (the look-and-feel
   interview). It is a suggestion; do not block other work on it.
3. Ask the student which role they have (if they have not said): **product owner**, **designer / frontend**, or
   **backend developer**. Work mainly in that role's area (table below), and say so if a request needs another role's
   files, because teammates may be editing them. Roles guide focus; they are not locks.

@PROJECT.md
@DESIGN.md

## Roles

| Role | Owns | Works in | Starts with |
|------|------|----------|-------------|
| Product owner | The idea, scope and build plan | `PROJECT.md` | `/new-project` |
| Designer / frontend | How it looks and feels, browser JavaScript | `DESIGN.md`, `src/public/`, `src/views/` | `/new-design` |
| Backend developer | Data, logic and tests | `src/controllers/`, `src/models/`, `prisma/schema.prisma`, `tests/` | the build plan in `PROJECT.md` |

Shared contract between designer and backend: a controller passes plain data to a view (or returns JSON for
JavaScript). The designer never touches the database; the backend developer never writes CSS. Agree on a new page or
JSON route by naming it and the data it carries, then each builds their side.

## Working with GitHub (forks and branches)

- The template is https://github.com/GMladen18/express-starter. Each team works in **its own fork** of it (the `origin` remote).
  Never push to the template or open pull requests against it; `gh` commands always get `--repo <team owner>/<repo>`.
- Each student works on **their own branch** `student/<name>` (created by `/save` the first time). Never commit on `main`.
- `main` is protected by the ruleset in `.github/rulesets/protect-main.json`: changes arrive only through a pull request
  with one approval from a teammate and a passing `tests` check (`.github/workflows/tests.yml`). Merge commits only.
  Never force-push, never bypass the protection, never delete branches.
- The loop: `/save` (commit, merge the latest `main` into the branch, push, open or update the pull request) ->
  a teammate runs `/review` (explain, approve, merge) -> everyone runs `/sync` (merge `main` into their branch).
- Template improvements come in with `/sync` ("get the template updates", via an `upstream` remote) and then go
  through a pull request like any other change.

## Design inspiration and taste (Awwwards MCP + Taste Skill)

`.mcp.json` adds the community `awwwards-mcp` server (not made by Awwwards). It needs Node.js 22.13 or newer and no account or key. `/new-design` uses it to find award-winning sites as inspiration: ideas only, never copy their code, text, images or logos. If it is not available, design without it.

Taste rules: `.claude/skills/new-design/taste/` holds `taste.md` (the quality bar for colours, layout, words, pictures and movement), `palettes.md` and `fonts.md`, adapted from [Taste Skill](https://github.com/Leonxlnx/taste-skill) (MIT, in the repo: nothing to install). Follow `taste.md` for anything visual, together with `DESIGN.md`; if they conflict, `DESIGN.md` wins.

## AI access

Claude Code runs through OpenRouter (`model` and `env` in `.claude/settings.json`). Each student's key is in
`.claude/settings.local.json` (git-ignored): never read, print, copy or commit that file.

## Commands

- Install / refresh dependencies: `npm install` (also creates `.env` the first time and generates the Prisma client)
- Create/reset the database from `prisma/schema.prisma`: `npm run db:init` (wipes all data; Prisma refuses when an AI
  runs it, so ask the student to run it: `! npm run db:init`)
- Fill the database with sample data: `npm run db:seed` (after `db:init`)
- Run the app: `npm run dev` (http://localhost:8000, restarts on every change)
- Look at the data in a browser: `npm run db:studio`
- Run tests: `npm test`
- Check/format code: `npm run lint` and `npm run format` (a hook already does this after every edit)
- Add a server dependency: `npm install <package>` (ask first; keep it small). Browser libraries are not npm packages: they load from pinned CDN URLs in views (see `.claude/rules/javascript.md`).

## Layout

- `src/server.js`: reads `.env` and starts the app. `src/app.js`: `createApp()`, wiring only. No routes or database code.
- `src/controllers/`: routes (Express routers). Read the request, call models, render a view, redirect or return JSON.
- `src/models/`: all database access through Prisma, one module per model.
- `src/db.js`: the one shared Prisma client.
- `prisma/schema.prisma`: the database shape (no data in it). The SQLite file `prisma/dev.sqlite` is created by `db:init`.
- `src/seed.js`: sample data for `db:seed`; add a few realistic rows for every new model.
- `src/views/`: HTML (Nunjucks), one subfolder per controller, all extend `base.njk`.
- `src/public/css/style.css`: all CSS; colours and sizes are variables in `:root` (the design tokens from `DESIGN.md`).
- `src/public/js/`: browser JavaScript (libraries allowed: Claude picks them from what the student wants, see `.claude/rules/libraries.md`), `main.js` everywhere, `<feature>.js` per page.
- Design lab: `/design-lab` (not in production) shows design options side by side. Drafts live in `src/views/design_lab/<topic>/{a,b,c}.njk`, `src/public/css/lab/` and `src/public/js/lab/`, and are deleted once one is chosen.
- `tests/`: mirrors `src/`: `tests/controllers/`, `tests/models/`; `smoke.test.js` opens every page and fails on a crash.
  `tests/helpers.js` gives each test file its own temporary database.

Detailed per-folder rules are in `.claude/rules/` and load automatically when you touch those files.

## Skills (what students type)

| Command | What it does |
|---------|--------------|
| `/new-project` | Interview about the idea, writes `PROJECT.md` and the build plan |
| `/new-design` | Look-and-feel interview (whole app or one page/section), Awwwards inspiration, 3 options to compare in `/design-lab`, then applies the chosen one and writes `DESIGN.md` |
| `/next` | Builds the next unchecked item of the build plan, verifies it, ticks it |
| `/add-feature` | Short interview that adds new items to the build plan |
| `/save` | Tests, commits on the student's branch, pushes and opens/updates a pull request |
| `/review` | Explains a teammate's pull request, then approves and merges it (or asks for changes) |
| `/sync` | Merges the team's latest `main` into the student's branch and makes the project run again |

## Automatic checks (hooks in `.claude/settings.json`)

- After every edit of a `.js`, `.css` or `.json` file, Prettier formats it and ESLint fixes it; leftover problems are
  sent back to you to fix.
- Before you finish, `node --test` runs; if tests fail you are sent back to fix them. Do not work around this.
- If browser tools (Playwright) are available, use them to look at pages you build, at phone and desktop width.

## Adding a feature (follow this order)

1. Data: add or change a `model` in `prisma/schema.prisma`, then `npm run db:init` and `npm run db:seed` (tell the
   student this wipes the data and ask them to run it).
2. Model: functions in `src/models/<name>.js`.
3. Controller: a router in `src/controllers/<name>.js`, registered in `src/controllers/index.js`.
4. View: `src/views/<name>/<page>.njk` extending `base.njk`, styled with the existing tokens and classes.
5. Browser JavaScript (only if the design needs interaction or animation): `src/public/js/<name>.js`, loaded from the view.
6. Tests: `tests/models/<name>.test.js` and `tests/controllers/<name>.test.js`.
7. Run `npm test`, then start the app and try it in the browser.

## General rules

- Keep it simple: small functions, CommonJS (`require`), plain JavaScript, no TypeScript. Browser libraries (GSAP,
  Swiper, Chart.js...) are fine when the design needs them, loaded from pinned CDN URLs; no SPA framework (React/Vue),
  no bundler and no CSS utility framework (Tailwind/Bootstrap) unless asked.
- All data access goes through Prisma in `src/models/`. No raw SQL and no SQLite-only features, so MongoDB stays an option.
- Match the style of the existing code. `controllers/hello.js` and `models/messages.js` are the reference example.
- Follow `DESIGN.md` for anything visual. If a request conflicts with it, ask before deviating.
- Never commit `.env`, `*.sqlite` or `node_modules/`.
- Finish a task only when the tests pass and the app starts.
- Teammates work in parallel, each on their own branch: keep changes and pull requests small, and tell the student to `/save` often and `/sync` before starting work.
