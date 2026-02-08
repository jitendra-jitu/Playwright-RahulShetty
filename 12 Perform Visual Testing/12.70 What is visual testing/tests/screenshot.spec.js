import { test, expect } from "@playwright/test";

test("ScreenShot & Visual Comparison", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:"screenshots/partialScreenshot.png"})

    await page.locator("#hide-textbox").click();
    await page.screenshot({path:"screenshots/screenshot.png"});
    await expect(page.locator("#displayed-text")).toBeHidden();
   
})


test("Visual Testing", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();

    console.log(await page.locator("#displayed-text").innerText());
    console.log(await page.locator("#displayed-text").innerHTML());
    await page.locator("#displayed-text").screenshot({path:"screenshots/partialScreenshot.png"})

    await page.locator("#hide-textbox").click();
    await page.screenshot({path:"screenshots/screenshot.png"});
    await expect(page.locator("#displayed-text")).toBeHidden();
   
})


test.only("visual",async ({page})=>{

  await page.goto("https://www.google.com");
  expect(await page.screenshot()).toMatchSnapshot('screenshots/landing.png')
    
})