// Sample data, so every page looks real while you build and design it.
//
// Run with `npm run db:seed` (after `npm run db:init`).
// Add a few rows for every new feature here, using the model functions.
const prisma = require("./db");
const messages = require("./models/messages");

async function seed() {
  for (const name of ["World", "Ada", "Grace"]) {
    await messages.create(name);
  }
}

if (require.main === module) {
  seed()
    .then(() => console.log("Added sample data."))
    .finally(() => prisma.$disconnect());
}

module.exports = { seed };
