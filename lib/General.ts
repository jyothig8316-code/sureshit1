
import { Global } from "./Global";
import { expect } from "@playwright/test";

export class General extends Global {

    // *************** Reusable Methods ***************

    // Open Application
    async openApplication() {

        await this.page.goto(this.url);

        console.log("Application Opened");
    }


    // Login
    async login() {

        await this.page.locator(this.textbox_loginame)
            .fill(this.username);

        await this.page.locator(this.textbox_password)
            .fill(this.password);

        await this.page.locator(this.button_login).click();

        console.log("Login completed");
    }


    // Logout
    async logout() {

        await this.page.locator(this.link_logout).click();

        console.log("Logout completed");
    }


    // Add New Employee
    async addNewEmployee() {

        const frame = this.page.frameLocator(this.frame_empInfo);

        await frame.locator(this.button_add).click();

        await frame.locator(this.textbox_empfirstname)
            .fill(this.empfirstname);

        await frame.locator(this.textbox_emplastname)
            .fill(this.emplastname);

        await frame.locator(this.button_save).click();

        console.log("New employee added");
    }


    // Edit Employee
    async editEmployee() {

        const frame = this.page.frameLocator(this.frame_empInfo);

        // Step 1: Select Employee Search Criteria
        await frame.locator(this.dropdown_Empfirstname)
            .selectOption({ label: "Emp. First Name" });

        // Step 2: Enter Employee First Name
        //await frame.locator(this.search_textbox)
        //   .fill(this.SearchEmpname);

        // Step 3: Click Search Button
        await frame.locator(this.search_button).click();

        console.log("Employee search completed");

        // Step 4: Select Employee Checkbox
        //await frame.locator(this.selectEmp).first().check();

        // Step 5: Click Employee Name
        await frame.locator(this.link_EmployeeName).click();

        console.log("Employee details opened");

        // Step 6: Click Edit Button
        await frame.locator(this.edit_button).click();

        // Step 7: Update Employee Firstname
        await frame.locator(this.texbox_Firstname)
           .fill(this.empFirstname);

        // Step 8: Save Employee Details
        await frame.locator(this.Editbutton_save).click();

        console.log("Employee details updated");
    }


    // Delete Employee
    /*async deleteEmployee() {

        const frame = this.page.frameLocator(this.frame_empInfo);

        await frame.locator(this.checkbox_delete).first().check();

        await frame.locator(this.button_delete).click();

        console.log("Employee deleted");
    }*/
   //Wait statement
   async waitStmt(){
  await this.page.waitForTimeout(3000);
  console.log("Waited for 3 seconds");
}

}
