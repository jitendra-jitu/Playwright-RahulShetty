import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Male");
    await page.locator('.form-group input[name="name"]').fill('Gudela Jitendra');
    await page.locator('.form-group input[name="email"]').fill('jitu@gmail.com');
    
    await page.getByPlaceholder("Password").type("jitu@234");
    // await page.locator('[type="submit"]').click();
    await page.getByRole("button", { name: 'Submit' }).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();


    await page.getByRole("link",{name:"shop"}).click();
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();
    


    // await page.pause();

})