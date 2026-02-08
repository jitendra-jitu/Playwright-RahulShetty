import { test, expect } from "@playwright/test";

test.only("ScreenShot & Visual Comparison", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:"screenshots/partialScreenshot.png"})

    await page.locator("#hide-textbox").click();
    await page.screenshot({path:"screenshots/screenshot.png"});
    await expect(page.locator("#displayed-text")).toBeHidden();
   
})