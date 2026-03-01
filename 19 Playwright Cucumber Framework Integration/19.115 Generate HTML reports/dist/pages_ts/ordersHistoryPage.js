"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ordersHistoryPage = void 0;
const test_1 = require("@playwright/test");
class ordersHistoryPage {
    constructor(page) {
        this.page = page;
        this.tableBody = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.orderIdDetails = page.locator(".col-text");
    }
    async selectOrder(orderId) {
        await this.tableBody.waitFor();
        const rowCount = await this.rows.count();
        for (let i = 0; i < rowCount; i++) {
            const rowOrderId = await this.rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await this.rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }
    async verifyOrderId(orderId) {
        const orderIdDetails = await this.orderIdDetails.textContent();
        (0, test_1.expect)(orderId === null || orderId === void 0 ? void 0 : orderId.includes(orderIdDetails)).toBeTruthy();
    }
}
exports.ordersHistoryPage = ordersHistoryPage;
