import {test} from "@playwright/test"
import { general } from "../lib/General";


test ("TC02_addemployee" , async({page})=>{

    const obj = new general(page);
    await obj.openApplication();
    await obj.waitstatement();
    await obj.login();
    await obj.waitstatement();
    await obj.addNewEmp();
    await obj.waitstatement();
    await obj.logout();

});