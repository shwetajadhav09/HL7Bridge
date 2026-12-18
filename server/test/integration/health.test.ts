import request from "supertest";
import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import { createApp } from "../../src/app.js";
import { prisma } from "../../src/shared/db.js";

describe("GET /health", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("returns 200 with status ok when Postgres is reachable", async () => {
    const response = await request(createApp()).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("returns 503 when Postgres is unreachable", async () => {
    // Pretend the database is down: make the SELECT 1 query fail.
    vi.spyOn(prisma, "$queryRaw").mockRejectedValue(
      new Error("connect ECONNREFUSED"),
    );

    const response = await request(createApp()).get("/health");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({ status: "error" });
  });
});
