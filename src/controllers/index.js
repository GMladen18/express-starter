const hello = require("./hello");

/** Register every controller (router) here. One line per controller. */
function registerControllers(app) {
  app.use(hello.router);
}

module.exports = { registerControllers };
