import { defineConfig, devices } from '@playwright/test'

/**
 * End-to-end tests for the demo (Batch 1, 14 Dec 2026).
 *
 * `npm run test:e2e` starts the dev server on its own port and runs every file
 * in tests/e2e in Chromium. Each test starts from an empty localStorage, so the
 * demo begins from the seed every time.
 *
 * First run on a new machine: `npx playwright install chromium` (once).
 * PW_CHROMIUM_PATH is optional: it points at an already-installed Chromium,
 * which is how the tests run in Claude's workspace. Leave it unset normally.
 */
const PORT = 5199

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  timeout: 60_000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run dev -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/demo`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
