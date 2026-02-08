// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';


const config = ({
    testDir: './tests',
    timeout: 40 * 1000,
    expect: {
        timeout: 5 * 1000
    },
    reporter: 'html',
    projects: [
        {
            name: "webkit",
            use: {
                browserName: 'webkit',
                headless: true,
                screenshot:'on',
                trace:"on",
            },

        },
        {
            name: "chrome",
            use: {
                browserName: 'chromium',
                trace: 'on-first-retry',
                headless: true,
                screenshot:'on',
            },

        },
    ]
});

module.exports = config;

