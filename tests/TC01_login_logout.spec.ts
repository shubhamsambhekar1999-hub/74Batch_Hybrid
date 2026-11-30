import {test} from '@playwright/test';
import { general } from '../lib/General';

test('Regression-TC01_login-logout', async({page})=> {
 
    //Test Steps

    // to execute methods we need to create object to the class
    const obj = new general(page); 

   await obj.openApplication();
   await obj.login();
   await obj.logout();


});