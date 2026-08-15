import { test, expect } from '@playwright/test';
import users from '../utils/users.json';

for (const user of users) {

    test(`OrangeHRM Login - ${user.username}`, async ({ page }) => {

        await page.goto('https://opensource-demo.orangehrmlive.com/');

        await page.locator("input[name='username']").fill(user.username);

        await page.locator("input[name='password']").fill(user.password);

        await page.locator("button[type='submit']").click();

        // Assertion can be added here
    });

}