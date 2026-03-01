import { Locator, Page } from "@playwright/test";

export class loginPage{
    page: Page;
    loginEmail: Locator;
    loginuserPassword: Locator;
    loginBtn: Locator;

    constructor(page:Page){
        
        this.page=page;
        this.loginEmail = page.locator("#userEmail");
        this.loginuserPassword = page.locator("#userPassword");
        this.loginBtn = page.locator("#login");  
    }

    async goto(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLoginDetails(email:string,password:string){

        await this.loginEmail.fill(email);
        await this.loginuserPassword.fill(password);
        await this.loginBtn.click();
    }



}