const designLab = require("./design_lab");
const hello = require("./hello");

/** Register every controller (router) here. One line per controller. */
function registerControllers(app) {
  app.use(hello.router);
  app.use(designLab.router);
}

module.exports = { registerControllers };
