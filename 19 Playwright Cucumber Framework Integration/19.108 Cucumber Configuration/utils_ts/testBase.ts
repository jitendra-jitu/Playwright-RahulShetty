
// utils/testBase.js
import { test as base } from "@playwright/test";


interface TestDataForOrder {
    productName: string;
    email: string;
    password: string;
}

export const customTestBase = base.extend<{testDataForOrder:TestDataForOrder}>({
  testDataForOrder: {
    productName: "ZARA COAT 3",
    email: "gudelajitendra987@gmail.com",
    password: "Manny@037"
  }
});
