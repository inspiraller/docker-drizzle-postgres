import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    // Leave baseUrl because we might want to test other api points.
    // This is a boilerplate which just currently tests drizzle studio
    // The url is determined inside the test itself.
    // baseURL: 'http://local.drizzle.studio/',
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true, // useful if using self-signed certs locally
    actionTimeout: 0,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
