// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker } from 'node:cluster';
import { trace } from 'node:console';


const config=({
  testDir: './tests',
  retries:2,
  timeout:30*1000,
  worker:1,
  expect:{
    timeout:5*1000
  },
  reporter:'html',
  use: {
    browserName:'chromium',
    // trace: 'on-first-retry',
    // headless:false,
    screenshot:'on',
    trace:'on'
  },
});

module.exports=config;

