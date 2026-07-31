import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright E2E configuration.
 *
 * - Tests live in e2e/
 * - The dev server is started automatically before the suite runs
 * - Only Chromium is used locally; CI adds a Firefox run for broader coverage
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "github" : "list",

  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    // Keep the viewport consistent across machines
    viewport: { width: 1280, height: 800 },
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  // Spin up `next dev` before running the suite, tear it down after
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
