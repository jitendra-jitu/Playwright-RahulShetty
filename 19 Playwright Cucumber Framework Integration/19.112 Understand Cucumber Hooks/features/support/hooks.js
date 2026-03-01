import { After, Before, Given, Status } from '@cucumber/cucumber';
import {POManager} from '../../pages_ts/POManager';

Before(async function () {

    const browser = await playwright.chromium.launch({
        headless: true
    });

    const context = await browser.newContext();
    this.page = await context.newPage();
    this.POManagerObj = new POManager(this.page);

});


BeforeStep({tags: "@foo"}, function () {
  // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async  function ({result}) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path:"screenshots/screenshot1.png"})
  }
});


After(async function () {
    console.log("last step...");
});