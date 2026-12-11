import { createApp } from "./app.js";
import { config } from "./config.js";
import { logger } from "./shared/logger.js";

const app = createApp();

app.listen(config.PORT, (error) => {
  // Express 5 passes startup errors (such as a port already in use) here.
  if (error) {
    logger.fatal({ err: error }, "Server failed to start");
    process.exit(1);
  }
  logger.info(
    { port: config.PORT, env: config.NODE_ENV },
    "HL7Bridge server listening",
  );
});
