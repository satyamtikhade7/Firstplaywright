import { test, expect } from '@playwright/test';

test.beforeAll(async () => {

    console.log('Browser Suite Started');

});

test.beforeEach(async ({ page }) => {

    console.log('Opening Website');

    await page.goto('https://the-internet.herokuapp.com/login');

});

test.afterEach(async () => {

    console.log('Closing Current Test');

});

test.afterAll(async () => {

    console.log('Browser Suite Finished');

});

test('Verify Title', async ({ page }) => {

    await expect(page).toHaveTitle('The Internet');

});

test('Verify Login Page', async ({ page }) => {

    await expect(page.locator('#username')).toBeVisible();

});