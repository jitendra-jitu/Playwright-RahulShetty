import {test} from '@playwright/test';

// test("first Browser Context Playwright test",async({browser})=>{

//     const browser=await browser.newContext();
//     const page=await browser.newPage();

//     page.goto("https://rahulshettyacademy.com/loginpagePractise/");

// })


test('has title', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
});


