import express, { type Express } from "express";

// Builds the Express app without starting it, so tests can use it directly.
export function createApp(): Express {
  const app = express();

  // Do not advertise "X-Powered-By: Express" to clients.
  app.disable("x-powered-by");

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  return app;
}
