//To provide actual automation scripts 
import { test } from '@playwright/test';
import { General } from '../lib/General';

//test describe
test.describe('Regression TestSuite',()=>{
test('TC001 - Login and Logout', async ({ page }) => {
    let  obj = new General(page);

    await obj.openApplication();
    await obj.waitStmt();
    await obj.login();
    await obj.waitStmt();
    await obj.logout();
});

test('TC002 - Add Employee', async ({ page }) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.waitStmt();
    await obj.login();
    await obj.waitStmt();
    await obj.addNewEmployee();
    await obj.waitStmt();
    await obj.logout();
    
});
});