import { test, expect } from '@playwright/test';

test('Verify Session Storage', async ({ page }) => {

    await page.goto('https://www.facebook.com/');

    await page.evaluate(() => {

        sessionStorage.setItem('token', 'abc123');
        sessionStorage.setItem('username', 'Admin');
        sessionStorage.setItem('role', 'HR');

    });

    const username = await page.evaluate(() =>
        sessionStorage.getItem('username')
    );

    const role = await page.evaluate(() =>
        sessionStorage.getItem('role')
    );

    const token = await page.evaluate(() =>
        sessionStorage.getItem('token')
    );

    console.log(username);
    console.log(role);
    console.log(token);

    expect(username).toBe('Admin');
    expect(role).toBe('HR');
    expect(token).toBe('abc123');

});