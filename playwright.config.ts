import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    // UI: inicia sesión una vez y guarda la sesión para el resto de los tests.
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      use: { baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'chromium',
      testDir: './tests/e2e',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'firefox',
      testDir: './tests/e2e',
      dependencies: ['setup'],
      use: { ...devices['Desktop Firefox'], baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'mobile',
      testDir: './tests/e2e',
      dependencies: ['setup'],
      grep: /@smoke/,
      use: { ...devices['Pixel 7'], baseURL: 'https://www.saucedemo.com' },
    },
    // API: sin navegador.
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: 'https://restful-booker.herokuapp.com' },
    },
  ],
});
