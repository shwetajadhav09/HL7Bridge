import express, { type Express } from "express";
import { pingDatabase } from "./shared/db.js";
import { logger } from "./shared/logger.js";

// Builds the Express app without starting it, so tests can use it directly.
export function createApp(): Express {
  const app = express();

  // Do not advertise "X-Powered-By: Express" to clients.
  app.disable("x-powered-by");

  // Liveness + database check. Render calls this to decide if the app is healthy.
  app.get("/health", async (_req, res) => {
    try {
      await pingDatabase();
      res.json({ status: "ok" });
    } catch (error) {
      logger.warn({ err: error }, "Health check failed: database unreachable");
      res.status(503).json({ status: "error" });
    }
  });

  return app;
}
