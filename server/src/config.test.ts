import { describe, expect, it } from "vitest";
import { parseConfig } from "./config.js";

describe("parseConfig", () => {
  it("uses defaults when nothing is set", () => {
    expect(parseConfig({})).toEqual({
      NODE_ENV: "development",
      PORT: 3000,
      LOG_LEVEL: "info",
    });
  });

  it("turns PORT from a string into a number", () => {
    expect(parseConfig({ PORT: "8080" }).PORT).toBe(8080);
  });

  it("rejects a PORT that is not a number", () => {
    expect(() => parseConfig({ PORT: "abc" })).toThrow();
  });

  it("rejects an unknown NODE_ENV", () => {
    expect(() => parseConfig({ NODE_ENV: "staging" })).toThrow();
  });
});
