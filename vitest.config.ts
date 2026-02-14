import { defineConfig } from "vitest/config";
import { resolve } from "node:path";

export default defineConfig({
  esbuild: {
    jsx: "automatic"
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/vitest.setup.ts"],
    include: [
      "packages/**/*.spec.ts",
      "packages/**/*.spec.tsx",
      "apps/**/*.spec.ts",
      "apps/**/*.spec.tsx"
    ]
  },
  resolve: {
    alias: {
      "@project-mall/domain": resolve(__dirname, "packages/domain/src/index.ts"),
      "@project-mall/db": resolve(__dirname, "packages/db/src/index.ts"),
      "@project-mall/ui": resolve(__dirname, "packages/ui/src/index.ts")
    }
  }
});
