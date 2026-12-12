import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // 1. Where all our test files live
  testDir: './tests',

  // 2. Maximum time one single test can run (30 seconds)
  timeout: 30 * 1000,

  // 3. Maximum time expect() assertions will wait (5 seconds)
  expect: {
    timeout: 5000,
  },

  // 4. Run tests in parallel (at the same time) for speed
  fullyParallel: true,

  // 5. Retry failed tests 1 time locally, 2 times in GitHub Actions
  retries: process.env.CI ? 2 : 1,

  // 6. Generate a nice visual HTML Report after tests finish
  reporter: [['html', { open: 'never' }]],

  // 7. Shared settings for all browsers
  use: {
    // Main E-commerce website URL
    baseURL: 'https://www.saucedemo.com',

    // SauceDemo uses 'data-test' instead of 'data-testid' in its HTML!
    testIdAttribute: 'data-test',

    // Take a screenshot ONLY when a test fails
    screenshot: 'only-on-failure',

    // Record a video ONLY when a test fails
    video: 'retain-on-failure',

    // Record a full step-by-step trace when retrying a failed test
    trace: 'on-first-retry',
  },

  // 8. Browsers we want to test on
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
