import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: ["day-*/*.spec.ts"],
    coverage: {
      include: ["day-08/service.ts"],
      thresholds: { lines: 80, statements: 80, branches: 80, functions: 80 },
      reporter: ["text"],
    },
  },
});
