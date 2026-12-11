import { pino } from "pino";
import { config } from "../config.js";

// One logger for the whole server. Never log raw HL7 text: log ids and codes.
export const logger = pino({
  // Tests stay quiet; everywhere else LOG_LEVEL decides.
  level: config.NODE_ENV === "test" ? "silent" : config.LOG_LEVEL,
  // Readable coloured lines in development, plain JSON in production.
  transport:
    config.NODE_ENV === "development" ? { target: "pino-pretty" } : undefined,
});
