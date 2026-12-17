//To provide actual automation scripts
import { test } from '@playwright/test';
import { General } from '../lib/General';

//Adding @Filter
test('@Regression_TC002 - Add Employee', async ({ page }) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.waitStmt();
    await obj.login();
    await obj.waitStmt();
    await obj.addNewEmployee();
    await obj.waitStmt();
    await obj.logout();
   
});