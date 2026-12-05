const express = require("express");

const messages = require("../models/messages");

const router = express.Router();

/** The home page: show everybody we have said hello to. */
router.get("/", async (req, res) => {
  res.render("hello/index.njk", { messages: await messages.getAll() });
});

/** Save a new name from the form, then go back to the home page. */
router.post("/add", async (req, res) => {
  const name = (req.body.name ?? "").trim();
  if (name) {
    await messages.create(name);
  }
  res.redirect("/");
});

module.exports = { router };
