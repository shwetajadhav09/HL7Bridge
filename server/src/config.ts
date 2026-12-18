import { z } from "zod";

// Every environment variable the server reads, with its type and default.
// Anything that does not match stops the process at startup (fail fast).
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),
  // Required, no default: the server cannot do anything useful without a database.
  DATABASE_URL: z.url(),
});

export type Config = z.infer<typeof envSchema>;

// Pure: takes the env as an argument, so tests can pass any values they like.
export function parseConfig(env: NodeJS.ProcessEnv): Config {
  return envSchema.parse(env);
}

function loadConfig(): Config {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    console.error("Invalid environment variables:");
    console.error(z.prettifyError(result.error));
    process.exit(1);
  }
  return result.data;
}

export const config: Config = loadConfig();
