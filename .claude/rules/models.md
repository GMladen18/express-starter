---
paths:
  - "src/models/**/*.js"
  - "src/db.js"
  - "src/seed.js"
  - "prisma/schema.prisma"
---

# Models and database (Prisma ORM)

- The database shape lives in `prisma/schema.prisma`: one `model` per kind of thing (`model Recipe { ... }`, singular, PascalCase). Every model has `id Int @id @default(autoincrement())` and `createdAt DateTime @default(now())`. Docs: https://www.prisma.io/docs/orm/prisma-schema
- After changing `schema.prisma`, run `npm run db:init` (recreates the database; this **wipes all local data**: tell the student first). Prisma blocks this command when an AI runs it: explain what it does and ask the student to run it themselves (type `! npm run db:init`). Then `npm run db:seed`. Never touch `prisma/*.sqlite` files directly.
- One module per model in `models/`, e.g. `models/messages.js`. This is the only place the database is used: `const prisma = require("../db");`. Never create another `PrismaClient`.
- Use Prisma's normal methods only (`findMany`, `findUnique`, `create`, `update`, `delete`, `count`, with `where`, `orderBy`, `include`). No raw SQL (`$queryRaw`, `$executeRaw`) and no SQLite-only features, so the app can move to MongoDB by changing only `schema.prisma` and `DATABASE_URL`.
- Plain exported `async` functions (or functions returning the Prisma promise) with a one-line `/** ... */` comment, e.g. `getAll()`, `getById(id)`, `create(...)`, `update(...)`, `remove(id)`. No classes needed. Return plain Prisma results; `getById` returns `null` when nothing is found.
- Relations: declare them in `schema.prisma` with `@relation` (declare the "parent" model before the "child"), and load related rows with `include`.
- Every model function needs a test in `tests/models/`.
- Sample data: for every model, add a few realistic rows to `src/seed.js` (using the model functions, in the language of the app) so every page looks real. Run with `npm run db:seed` after `npm run db:init`.
