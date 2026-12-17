//To provide actual automation scripts

import { test, expect } from '@playwright/test';
import { General } from '../lib/General';

test('TC003 - Edit Employee', async ({ page }) => {

    // Create Object
    const obj = new General(page);

    // Step 1: Open Application
    await obj.openApplication();
    await obj.waitStmt();

    // Step 2: Login
    await obj.login();
    await obj.waitStmt();

    // Step 3: Edit Employee
    await obj.editEmployee();
    await obj.waitStmt();

    // Step 4: Logout
    await obj.logout();

    console.log("TC003 - Edit Employee completed successfully");

});

