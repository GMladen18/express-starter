const path = require("node:path");
const express = require("express");
const nunjucks = require("nunjucks");

const { registerControllers } = require("./controllers");

/** Create and configure the app (the application factory). */
function createApp() {
  const app = express();

  nunjucks.configure(path.join(__dirname, "views"), {
    autoescape: true,
    express: app,
    noCache: process.env.NODE_ENV !== "production", // see template changes on refresh
  });
  app.set("view engine", "njk");

  app.use(express.static(path.join(__dirname, "public")));
  app.use(express.urlencoded({ extended: false })); // read HTML forms
  app.use(express.json()); // read JSON sent by fetch()

  registerControllers(app);

  return app;
}

module.exports = { createApp };
