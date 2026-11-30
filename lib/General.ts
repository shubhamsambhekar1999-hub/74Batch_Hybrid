// To provide all re-usable Functions and Methods related to whole application

import { global } from "./Global"

export class general extends global {

//User defined methods 

async openApplication() {
    await this.page.goto(this.url);
    console.log("Application Opened");
};

async login() {
    await this.page.locator(this.txt_loginname).fill(this.username);
    await this.page.locator(this.txt_password).fill(this.password);
    await this.page.locator(this.login_btn).click();
    console.log("Login Completed");
};

async logout() {
    await this.page.locator(this.logout_link).click();
    console.log("Logout Completed");
};

async addNewEmp() {
    const frame = this.page.frameLocator(this.frame_info);
    await frame.locator(this.add_btn).click();
    await frame.locator(this.textbox_firstname).fill(this.emp_firstname);
    await frame.locator(this.textbox_lastname).fill(this.emp_lastname);
    await frame.locator(this.save_btn).click();
    console.log("New Employee Added");


};

async delEmp() {

   
   const frame = this.page.frameLocator(this.frame_info);
   await frame.locator(this.checkbox).first().check();
   await frame.locator(this.del_btn).click();
   console.log("Employee Deleted")
   
};

async waitstatement() {
    await this.page.waitForTimeout(3000); // Wait for 3 second

};


}