import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "../config.js";
import { PrismaClient } from "../generated/prisma/client.js";

// Prisma 7 talks to Postgres through a "driver adapter" built on the pg library.
const adapter = new PrismaPg({
  connectionString: config.DATABASE_URL,
  // Give up connecting after 5 s instead of waiting forever (pg's default).
  connectionTimeoutMillis: 5_000,
});

// One PrismaClient for the whole process. It keeps a pool of connections.
export const prisma = new PrismaClient({ adapter });

// Throws if Postgres cannot be reached. Used by GET /health.
export async function pingDatabase(): Promise<void> {
  await prisma.$queryRaw`SELECT 1`;
}
