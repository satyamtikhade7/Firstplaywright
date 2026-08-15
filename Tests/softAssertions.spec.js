import { test, expect } from '@playwright/test';

test('Facebook Registration - Soft Assertions', async ({ page }) => {

    await page.goto('https://www.facebook.com/reg/?entry_point=aymh&next=');

    // Page Assertions
    await expect.soft(page).toHaveTitle(/Facebook/);
    await expect.soft(page).toHaveURL(/facebook/);

    // First Name
    const firstName = page.getByLabel('First name');
    await expect.soft(firstName).toBeVisible();
    await expect.soft(firstName).toBeEnabled();
    await expect.soft(firstName).toBeEditable();

    // Surname
    const surname = page.getByLabel('Surname');
    await expect.soft(surname).toBeVisible();
    await expect.soft(surname).toBeEnabled();
    await expect.soft(surname).toBeEditable();

    // Mobile Number
    const mobile = page.getByLabel('Mobile number or email address');
    await expect.soft(mobile).toBeVisible();
    await expect.soft(mobile).toBeEditable();

    // Password
    const password = page.getByLabel('New password');
    await expect.soft(password).toBeVisible();
    await expect.soft(password).toBeEditable();

    // Sign Up Button
    const signUp = page.getByRole('button', { name: 'Sign Up' });
    await expect.soft(signUp).toBeVisible();
    await expect.soft(signUp).toBeEnabled();

    console.log("All Soft Assertions Executed");

});