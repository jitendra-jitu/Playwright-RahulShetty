// @ts-check
import { defineConfig, devices } from '@playwright/test';


const config = ({
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    timeout: 5 * 1000
  },

  reporter: 'html',
  use: {
    browserName: 'chromium',
    trace: 'on-first-retry',
    headless: false,
    screenshot: "on",
    video: 'retain-on-failure',
  },
});

module.exports = config;

