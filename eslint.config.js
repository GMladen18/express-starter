const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  { ignores: ["node_modules/"] },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: { sourceType: "commonjs", globals: globals.node },
  },
  {
    files: ["src/public/js/**/*.js"],
    languageOptions: { sourceType: "script", globals: globals.browser },
  },
  {
    files: [".claude/hooks/**/*.mjs"],
    languageOptions: { sourceType: "module", globals: globals.node },
  },
];
