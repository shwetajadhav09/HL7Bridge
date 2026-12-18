import { describe, expect, it } from "vitest";
import { parseConfig } from "./config.js";

const DATABASE_URL = "postgresql://user:pass@localhost:5432/db";

describe("parseConfig", () => {
  it("uses defaults when only DATABASE_URL is set", () => {
    expect(parseConfig({ DATABASE_URL })).toEqual({
      NODE_ENV: "development",
      PORT: 3000,
      LOG_LEVEL: "info",
      DATABASE_URL,
    });
  });

  it("turns PORT from a string into a number", () => {
    expect(parseConfig({ DATABASE_URL, PORT: "8080" }).PORT).toBe(8080);
  });

  it("rejects a PORT that is not a number", () => {
    expect(() => parseConfig({ DATABASE_URL, PORT: "abc" })).toThrow();
  });

  it("rejects an unknown NODE_ENV", () => {
    expect(() => parseConfig({ DATABASE_URL, NODE_ENV: "staging" })).toThrow();
  });

  it("rejects a missing DATABASE_URL", () => {
    expect(() => parseConfig({})).toThrow();
  });

  it("rejects a DATABASE_URL that is not a URL", () => {
    expect(() => parseConfig({ DATABASE_URL: "not a url" })).toThrow();
  });
});
