import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

// Prisma CLI commands do not read .env by themselves. We use Node's built-in
// loader instead of the dotenv package. It never overwrites variables that are
// already set, so CI (which has no .env file) passes DATABASE_URL directly.
if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
