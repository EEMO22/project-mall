import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "retain-on-failure"
  },
  webServer: [
    {
      command: "cmd /c pnpm --filter @project-mall/store dev",
      port: 3000,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000
    },
    {
      command: "cmd /c pnpm --filter @project-mall/admin dev",
      port: 3001,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000
    }
  ],
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }]
});
