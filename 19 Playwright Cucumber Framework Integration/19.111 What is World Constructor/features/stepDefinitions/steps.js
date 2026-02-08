import { When, Then, Given } from '@cucumber/cucumber';
import { test, expect } from '@playwright/test';  
import {playwright} from '@playwright/test';
const POManager=require('../../pages_ts/POManager');


Given('a login to Ecommerce application with {string} & {string}', async function (email, password) {

    const browser = await playwright.chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    this.POManagerObj = new POManager(page);

    // let email = testData.email;
    // let password = testData.password;

    let loginPageObj = this.POManagerObj.getLoginPage();
    await loginPageObj.goto();
    await loginPageObj.validLoginDetails(email, password);

});


When('add {string} to cart', async function (productName) {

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