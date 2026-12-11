import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Unit tests sit next to their file in src/; integration tests live in test/.
    include: ["src/**/*.test.ts", "test/**/*.test.ts"],
    env: { NODE_ENV: "test" },
  },
});
