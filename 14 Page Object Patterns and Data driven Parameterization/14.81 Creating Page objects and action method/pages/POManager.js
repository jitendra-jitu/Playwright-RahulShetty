import { dashBoardPage } from "./dashBoardPage";
import { loginPage } from "./loginPage";

export class POManager{
    constructor(page){
        this.page=page;
        this.loginPage=new loginPage(this.page);
        this.dashBoardPage=new dashBoardPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashBoardPage(){
        return this.dashBoardPage;
    }
}
