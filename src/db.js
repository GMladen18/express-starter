// The one shared database client (Prisma ORM). Only files in models/ use it.
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

module.exports = prisma;
