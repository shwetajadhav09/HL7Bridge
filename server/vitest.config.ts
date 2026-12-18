import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Unit tests sit next to their file in src/; integration tests live in test/.
    include: ["src/**/*.test.ts", "test/**/*.test.ts"],
    // Test files share one database, so run them one at a time.
    fileParallelism: false,
    env: {
      NODE_ENV: "test",
      // Tests always use the separate test database, never the dev one.
      DATABASE_URL:
        process.env["TEST_DATABASE_URL"] ??
        "postgresql://hl7bridge:hl7bridge@localhost:5432/hl7bridge_test",
    },
  },
});
