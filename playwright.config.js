// @ts-check
const { defineConfig, devices } = require("@playwright/test");

/**
 * Safe test environment for Jobzenter.
 * - Reuses local `npm run dev` when available (non-CI).
 * - Never points at production DB / Zen / SMTP credentials.
 */
// Default to :3100 so tests do not collide with a developer `npm run dev` on :3000
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3100";
const PORT = new URL(BASE_URL).port || "3100";

const testEnv = {
  ...process.env,
  PORT,
  // Compiler admin credentials used ONLY in automated tests
  COMPILER_ADMIN_ID: process.env.E2E_COMPILER_ADMIN_ID || "e2e_admin",
  COMPILER_ADMIN_PASSWORD:
    process.env.E2E_COMPILER_ADMIN_PASSWORD || "e2e_Test_Password_NotProd!",
  COMPILER_ADMIN_TOKEN_SECRET:
    process.env.E2E_COMPILER_ADMIN_TOKEN_SECRET ||
    "e2e_token_secret_not_for_production_use",
  // Keep lead/email integrations disabled unless explicitly provided for a dedicated test env
  EXTERNAL_COURSES_API_KEY: process.env.E2E_EXTERNAL_COURSES_API_KEY || "",
  DATABASE_URL: process.env.E2E_DATABASE_URL || "",
  DB_PASSWORD: process.env.E2E_DB_PASSWORD || "",
  SMTP_HOST: "",
  SMTP_USER: "",
  SMTP_PASSWORD: "",
  ALLOW_TEST_EMAIL: "0",
};

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 2,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: process.env.CI
    ? [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    viewport: { width: 1440, height: 900 },
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    // Always boot with testEnv (no prod DB/SMTP/Zen). Set PLAYWRIGHT_REUSE_SERVER=1
    // only when a local server was already started with the same safe test env.
    command: process.env.CI
      ? `npx next start -p ${PORT}`
      : `npx next dev --webpack -p ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: process.env.PLAYWRIGHT_REUSE_SERVER === "1",
    timeout: 180_000,
    env: testEnv,
  },
});
