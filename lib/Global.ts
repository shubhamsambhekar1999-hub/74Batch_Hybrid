// To provide Test Data and Objects / Elements related to whole application

import {Page} from '@playwright/test';

export class global {
 constructor (public page : Page) {

    }

    // Login Test Data

    public url      : string = "https://ctcorphyd.com/SureshIT/login.php";
    public username : string = "sureshit";
    public password : string = "sureshit";

    // Add New Employee Test Data

    public emp_firstname : string = "Sam";
    public emp_lastname : string = "Cool"


    // Objects/Elements related to Login Page
    public txt_loginname : string = "//input[@name = 'txtUserName']";
    public txt_password  : string = "//input[@name = 'txtPassword']";
    public login_btn     : string = "//input[@name = 'Submit']";
    public logout_link   : string = "//a[text() = 'Logout']";

    // Objects/Elements related to Add/Delete New Employee
    public frame_info         : string = "#rightMenu";
    public add_btn            : string = "//input[@value= 'Add']";
    public textbox_firstname  : string = "//input[@id = 'txtEmpFirstName']";
    public textbox_lastname   : string = "//input[@id = 'txtEmpLastName']";
    public save_btn           : string = "//input[@value = 'Save']";

    public del_btn            : string = "//input[@value = 'Delete']";
    public checkbox           : string = "//input[@name = 'chkLocID[]']";
}