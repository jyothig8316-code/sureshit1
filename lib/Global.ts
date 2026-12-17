//To provide TestData and objects/elements related to whole application
import { Page } from '@playwright/test';
export class Global {
        constructor(public page: Page) {
      }
    //*******************Test Data********** */
    public url      : string = "https://sureshitacademy.in/hrms/login.php";
    public username : string = "sureshit";
    public password : string = "sureshit";
    public empfirstname : string = "Sureshit";
    public emplastname : string = "Academy";
    //public SearchEmpname: string = "jyothi";
    public empFirstname: string = "Jyothi";
    //*******************Objects/Elements********** */
    //Login and Logout
    public textbox_loginame : string = "//input[@name='txtUserName']";
    public textbox_password : string = "//input[@name='txtPassword']";
    public button_login     : string = "//input[@name='Submit']";
    public link_logout      : string = "//a[text()='Logout']";

    //Add Employee
    public frame_empInfo     : string = "//iframe[@id='rightMenu']";
    public button_add        : string = "//input[@value='Add']";
    public textbox_empfirstname : string = "//input[@name='txtEmpFirstName']";
    public textbox_emplastname  : string = "//input[@name='txtEmpLastName']";
    public button_save          : string = "//input[@value='Save']";

    //Edit Employee
    public frame_empEdit     : string =      "//iframe[@id='rightMenu']";//check
    public dropdown_Empfirstname: string =   "//select[@id='loc_code']";
    public search_button: string =           "//input[@value='Search']";
    public link_EmployeeName: string =       "//tr[td[normalize-space()='14640']]//a";
    //public link_EmployeeName: string =     "//tr[td[normalize-space()='14637']]//a[normalize-space()='Kiran Gadag']";
    public edit_button : string =            "//input[@id='btnEditPers']";
    public texbox_Firstname : string =       "//input[@id='txtEmpFirstName']";
    public Editbutton_save  : string =       "//input[@id='btnEditPers']";
    
   /* //Delete Employee
    public frame3_empDelete : string =     "//iframe[@id='rightMenu']";//check
    public checkbox_delete : string =      "//input[@value='14555']";
    public button_delete : string =        "//input[@value='Delete']"; */
           
    }