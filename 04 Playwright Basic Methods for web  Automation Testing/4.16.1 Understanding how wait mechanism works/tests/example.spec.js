// @ts-check
import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
});


test.only('test2', async ({ page }) => {
  
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await page.title());

  let userName=page.locator("#username");
  let signIn=page.locator("#signInBtn");
  let cardTitles=page.locator(".card-body a");


  await userName.type("Jitendra");
  await page.locator("[type='password']").type("learning");
  await signIn.click();

  console.log(await page.locator("[style*='block']").textContent());
  expect(page.locator("[style*='block']")).toContainText('Incorrect');

  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();

  // console.log(await cardTitles.first().textContent());
  // console.log(await cardTitles.nth(1).textContent());
  console.log(await cardTitles.allTextContents());

});

