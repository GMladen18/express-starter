---
name: next
description: Build the next unfinished item of the build plan in PROJECT.md, one small step, following the project recipe, then verify it and explain in plain words how to see it. Use when the student says "next", "start with item 1", "build the next thing" or "continue".
---

# Build the next item

You build exactly **one** item of the build plan, end to end, and prove that it works.

## Steps

1. Read `PROJECT.md` (and `DESIGN.md` if it exists). If `PROJECT.md` is missing, run the `new-project` skill instead. Use the language noted in `PROJECT.md` and plain, non-technical words with the student.
2. Find the first unchecked item (`- [ ]`) in **Build plan**. If the student named an item, use that one. If every item is done, congratulate them and offer `/add-feature`.
3. Say in one or two plain sentences what you are about to build and what they will be able to see or do afterwards. Do not wait for approval unless the item is unclear (then ask one question).
4. Build it by following "Adding a feature" in `CLAUDE.md`, in order, and obeying the rules in `.claude/rules/`:
   - schema change in `prisma/schema.prisma` then ask the student to type `! npm run db:init` (Prisma refuses when an AI runs it; it wipes their data, so say so first); then run `npm run db:seed` to refill sample data,
   - model, controller, template,
   - JavaScript only if the design needs interaction or animation (pick libraries with `.claude/rules/libraries.md`, using the versions already in `DESIGN.md`),
   - for a page with no agreed look yet, build it in the current style and mention that `/new-design` can show 3 design options for it,
   - sample data for the new feature in `src/seed.js`,
   - tests in `tests/models/` and `tests/controllers/`.
   The first item of a new project replaces the demo "Hello, World" feature (`hello` controller, `messages` model, `Message` in `schema.prisma`, `hello/` views, their tests and seed data).
5. Verify, do not assume: run `npm test`; if the database shape changed make sure the student ran `! npm run db:init`, then run `npm run db:seed`; start the app and request the new page to make sure it loads (for example with `curl`). If browser tools are available (Playwright), open the page and look at it at phone width too.
6. Fix whatever fails. Do not tick the item until tests pass and the page works.
7. Tick the item `- [x]` in `PROJECT.md`.
8. Tell the student, in plain words: what was built, how to see it (start the app and open http://localhost:8000/<page>), what to try, and which item is next. Suggest `/save` to share the work with the team.

## Rules

- One item per run. If an item is too big, split it into smaller items in `PROJECT.md` and build the first.
- Do not start items the student did not ask for and do not add extra features.
- If you need to change files outside the student's role area, say so first (a teammate may be editing them).
