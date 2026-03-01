import { When, Then, Given } from "@cucumber/cucumber";
import { test, expect } from '@playwright/test';
import playwright from '@playwright/test';



Given('a login to Ecommerce application with {string} & {string}', async function (email, password) {

    let loginPageObj = this.POManagerObj.getLoginPage();
    await loginPageObj.goto();
    await loginPageObj.validLoginDetails(email, password);

    this.email = email
});


When('add {string} to cart', async function (productName) {

    // let productName = testData.productName;
    let dashboardPageObj = this.POManagerObj.getDashBoardPage();
    await dashboardPageObj.searchProductAndAddToCart(productName);
    await dashboardPageObj.navigateToCartPage();

});


Then('VERIFY {string} is displayed in the cart', async function (productName) {

    let checkoutPage = this.POManagerObj.getcheckoutPage();
    await checkoutPage.checkProductName(productName);
    await checkoutPage.ClickCartCheckoutBtn();

});



When('enter valid details and Place the order', async function () {

    let keyword = "ind";
    let wordToMatch = " India";

    let csv_code = "csv";
    let NameOnCard = "Gudela Jitendra";
    let couponCode = "rahulshettyacademy";

    let orderDetailsPage = this.POManagerObj.getOrderDetailsPage();
    await orderDetailsPage.searchCountryAndSelect(keyword, wordToMatch);
    await orderDetailsPage.fillingOtherOrderDetails(email, csv_code, NameOnCard, couponCode);
    await orderDetailsPage.placingOrder();
    let orderId = await orderDetailsPage.extractingOrderId();

    await dashboardPageObj.navigateToOrdersPage();

});



Then('VERIFY the order in the ordersHistory', async function () {

    let ordersHistoryPageObj = this.POManagerObj.getOrdersHistoryPage();
    await ordersHistoryPageObj.selectOrder(orderId);
    await ordersHistoryPageObj.verifyOrderId(orderId);

});


Given('a login to Ecommerce2 application with {string} & {string}', async function (email, password) {

    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());

    let userName = this.page.locator("#username");
    let signIn = this.page.locator("#signInBtn");
    let cardTitles = this.page.locator(".card-body a");

    await userName.type(email);
    await this.page.locator("[type='password']").type(password);
    //   await page.locator("[type='password']").type("Learning@830$3mK2");
    await signIn.click();




});



Then('VERIFY error messgae is displayed or not ', async function () {


    console.log(await page.locator("[style*='block']").textContent());
    expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();

});


