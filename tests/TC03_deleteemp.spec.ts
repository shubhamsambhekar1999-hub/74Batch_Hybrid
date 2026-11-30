import{test} from "@playwright/test";
import { general } from "../lib/General";

test ("Regression-TC03_deleteemp", async({page})=>{

    const obj = new general(page);
    await obj.openApplication();
    await obj.waitstatement();
    await obj.login();
    await obj.waitstatement();
    await obj.delEmp();
    await obj.waitstatement();
    await obj.logout();

});