// @ts-check
import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
});


test('test2', async ({ page }) => {
  
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await page.title());

  let userName=page.locator("#username");
  let signIn=page.locator("#signInBtn");

  await userName.type("Jitendra");
  await page.locator("[type='password']").type("xxxxxxxx");
  await signIn.click();

  console.log(await page.locator("[style*='block']").textContent());
  expect(page.locator("[style*='block']")).toContainText('Incorrect');

});

