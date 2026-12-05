const fs = require("node:fs");
const path = require("node:path");
const express = require("express");

const router = express.Router();

const LAB_FOLDER = path.join(__dirname, "..", "views", "design_lab");
const VARIANTS = ["a", "b", "c"];
const TOPIC_NAME = /^[a-z0-9-]+$/;

/** Every design being compared is a folder in views/design_lab/. */
function getTopics() {
  if (!fs.existsSync(LAB_FOLDER)) {
    return [];
  }
  return fs
    .readdirSync(LAB_FOLDER, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && TOPIC_NAME.test(entry.name))
    .map((entry) => entry.name)
    .sort();
}

/** The design options (a, b, c) that exist for one topic. */
function getVariants(topic) {
  return VARIANTS.filter((v) => fs.existsSync(path.join(LAB_FOLDER, topic, `${v}.njk`)));
}

/** The design lab is a tool for the team, never part of the real site. */
router.use("/design-lab", (req, res, next) => {
  if (process.env.NODE_ENV === "production") {
    return res.status(404).send("Not Found");
  }
  next();
});

/** List every page or section that has design options to compare. */
router.get("/design-lab", (req, res) => {
  res.render("design_lab/index.njk", { topics: getTopics() });
});

/** Show the design options for one page or section next to each other. */
router.get("/design-lab/:topic", (req, res) => {
  const { topic } = req.params;
  if (!getTopics().includes(topic)) {
    return res.status(404).send("Not Found");
  }
  res.render("design_lab/compare.njk", { topic, variants: getVariants(topic) });
});

/** Show one design option as a full page. */
router.get("/design-lab/:topic/:variant", (req, res) => {
  const { topic, variant } = req.params;
  if (!getTopics().includes(topic) || !getVariants(topic).includes(variant)) {
    return res.status(404).send("Not Found");
  }
  res.render(`design_lab/${topic}/${variant}.njk`);
});

module.exports = { router, LAB_FOLDER };
