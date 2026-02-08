// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';


const config = ({
  testDir: './tests',
  retries: 4,
  timeout: 30 * 1000,

  expect: {
    timeout: 5 * 1000
  },
  reporter: [
    ['html'],
    ['allure-playwright', {
      detail: true,
      resultsDir: 'allure-results',
      environmentInfo: {
        os: process.platform,
        node_version: process.version,
      }
    }]
  ],
  use: {
    browserName: 'chromium',
    // trace: 'on-first-retry',
    // headless:false,
    screenshot: 'on',
    trace: 'on'
  },
});

module.exports = config;

