"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkoutPage = void 0;
const test_1 = require("@playwright/test");
class checkoutPage {
    constructor(page) {
        this.page = page;
        this.cartItemsList = page.locator("div li");
        this.checkOut = page.locator("text='Checkout'");
    }
    async checkProductName(productName) {
        await this.cartItemsList.first().waitFor();
        let bool = this.page.locator(`h3:has-text('${productName}')`).isVisible();
        (0, test_1.expect)(bool).toBeTruthy();
    }
    async ClickCartCheckoutBtn() {
        await this.checkOut.click();
    }
}
exports.checkoutPage = checkoutPage;
