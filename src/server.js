// Starts the app. Run with `npm run dev` (restarts on every change).
try {
  process.loadEnvFile(); // reads .env
} catch {
  // no .env file: use the defaults below
}

const { createApp } = require("./app");

const port = Number(process.env.PORT) || 8000;

createApp().listen(port, () => {
  console.log(`Running on http://localhost:${port}`);
});
