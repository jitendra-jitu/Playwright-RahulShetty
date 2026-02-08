import {test} from '@playwright/test';

test("first Browser Context Playwright test",async({browser})=>{

    const browser=await browser.newContext();
    const page=await browser.newPage();

    page.goto("https://rahulshettyacademy.com/loginpagePractise/");

})


test("first Page Playwright test",async({page})=>{

    // const browser=await browser.newContext();
    // const page=await browser.newPage();

    page.goto("https://rahulshettyacademy.com/loginpagePractise/");

})


