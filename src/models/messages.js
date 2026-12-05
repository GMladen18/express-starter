const prisma = require("../db");

/** Return every message, newest first. */
function getAll() {
  return prisma.message.findMany({ orderBy: [{ createdAt: "desc" }, { id: "desc" }] });
}

/** Save a new message. */
function create(name) {
  return prisma.message.create({ data: { name } });
}

module.exports = { getAll, create };
