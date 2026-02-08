// @ts-check
import { test, expect } from '@playwright/test';

test.only('01 Login Practice', async ({ page }) => {
  
  // page.route("**/*.{jpg,png,jpeg}",route=>route.abort());

  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await page.title());

  let userName=page.locator("#username");
  let signIn=page.locator("#signInBtn");
  let cardTitles=page.locator(".card-body a");


  page.on("request",request=>console.log(request.url()));
  page.on("response",response=>console.log(response.url(),response.status()));

  await userName.type("jitendra");
  await page.locator("[type='password']").type("Learning@830$3mK2");
//   await page.locator("[type='password']").type("Learning@830$3mK2");
  await signIn.click();

  console.log(await page.locator("[style*='block']").textContent());
  expect(page.locator("[style*='block']")).toContainText('Incorrect');

  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();

   // await page.waitForLoadState('networkidle');
  // 'networkidle' - DISCOURAGED consider operation to be finished when there are no network connections for at least 500 ms. Don't use this method for testing, rely on web assertions to assess readiness instead.

  await cardTitles.first().waitFor();

  // console.log(await cardTitles.first().textContent());
  // console.log(await cardTitles.nth(1).textContent());
  console.log(await cardTitles.allTextContents());
  await page.pause();

});




test('02 Login Practice', async ({ page }) => {
  
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // @ts-ignore
    let userName=page.locator("#username");
    // @ts-ignore
    let signIn=page.locator("#signInBtn");
    let documentLink=page.locator("[href*='documents-request']");

    const userTypeDropDown=page.locator("select.form-control");
    await userTypeDropDown.selectOption("consult");

    await page.locator("input[value='user']").click();
    console.log(await page.locator("input[value='user']").isChecked());
    await expect(page.locator("input[value='user']")).toBeChecked();

    await page.locator("#okayBtn").click();
    await page.locator("#terms").check();
    await expect(page.locator("#terms")).toBeChecked();

    await page.locator("#terms").uncheck();
    // expect(await page.locator("#terms").isChecked()).toBeFalsy();
    expect(page.locator("#terms")).not.toBeChecked();

    expect(documentLink).toHaveAttribute("class","blinkingText");
    
    // await page.pause();


});




test("03 child window handle",async({browser})=>{

    let context=await browser.newContext();
    let page=await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    let userName=page.locator("#username");
    let documentLink=page.locator("[href*='documents-request']");


    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ])

    let redText=await newPage.locator(".red").textContent();
    console.log(redText);

    // @ts-ignore
    const arrText=redText.split("@");
    // @ts-ignore
    const domain=arrText[1].split(" ")[0];
    console.log(domain);
 
    await userName.fill(domain);
        
    // textContent() → Gets the text inside normal elements like <div>, <span>, <p>
    console.log(await newPage.locator(".red").textContent());
    // inputValue() → Gets the current value typed inside an <input> , <textarea>, <select> (sometimes)
    console.log(await page.locator("#username").inputValue());
    
    // await page.pause();

})






