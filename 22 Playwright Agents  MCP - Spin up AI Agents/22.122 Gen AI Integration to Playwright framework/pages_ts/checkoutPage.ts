import { test, expect, Locator } from '@playwright/test';
import { Page } from '@playwright/test';

export class checkoutPage{

    page:Page;
    cartItemsList: Locator;
    checkOut: Locator;



    constructor(page:Page){
        this.page=page;  
        this.cartItemsList=page.locator("div li");
        this.checkOut=page.locator("text='Checkout'");
    }

    async checkProductName(productName:string){
        await this.cartItemsList.first().waitFor();
        let bool = this.page.locator(`h3:has-text('${productName}')`).isVisible();
        expect(bool).toBeTruthy();
    }

    async ClickCartCheckoutBtn(){
        await this.checkOut.click();
    }

}