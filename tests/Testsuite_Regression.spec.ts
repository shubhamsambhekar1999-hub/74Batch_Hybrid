import {test} from "@playwright/test";
import { general } from "../lib/General";

test.describe("Regression", async()=>{

    test('Regression-TC01_login-logout', async({page})=> {
     
        //Test Steps
    
        // to execute methods we need to create object to the class
        const obj = new general(page); 
    
       await obj.openApplication();
       await obj.login();
       await obj.logout();
    
    
    });

    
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


});