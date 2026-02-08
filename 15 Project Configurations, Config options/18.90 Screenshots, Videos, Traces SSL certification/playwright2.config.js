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
                headless: false,
                screenshot:'on',
                trace:"on",
                ...devices["iPhone 11 Pro Max"]
            },

        },
        {
            name: "chrome",
            use: {
                browserName: 'chromium',
                trace: 'on-first-retry',
                headless: false,
                screenshot:'on',
                ignoreHttpsErrors:true,
                // viewport:{
                //     width:720,
                //     height:720,
                // }
            },

        },
    ]
});

module.exports = config;

// npx playwright test --config playwright2.config.js --project=webkit
