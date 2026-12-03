import { defineConfig, devices } from '@playwright/test'

const port = Number(process.env.WEBAPT_TEST_PORT ?? 3000)
const baseURL = 'http://127.0.0.1:' + port

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL, launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }, trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run start -- --hostname 0.0.0.0 --port ' + port,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 60_000,
  },
})
