import { test, expect } from '@playwright/test';

test.skip('Login and Save Storage State', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Enter Username
    await page.locator('#user-name').fill('standard_user');

    // Enter Password
    await page.locator('#password').fill('secret_sauce');

    // Click Login
    await page.locator('#login-button').click();

    // Verify Login
    await expect(page).toHaveURL(/inventory.html/);

    // Save Storage State
    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

    console.log('Storage State Saved Successfully');
});

test('Inventory Page', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/inventory.html');

    await expect(page.locator('.title')).toHaveText('Products');

});