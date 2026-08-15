import { test, expect } from '@playwright/test';

test.describe('Playwright Test Annotations Demo', () => {

    // Test 1 - Normal Test
    test('Google Test', async ({ page }) => {

        await page.goto('https://www.google.com');

        await expect(page).toHaveTitle(/Google/);

        console.log('Google Test Executed');

    });

    // Test 2 - Runs only this test
    test.only('Facebook Test', async ({ page }) => {

        await page.goto('https://www.facebook.com');

        await expect(page).toHaveTitle(/Facebook/);

        console.log('Facebook Test Executed');

    });

    // Test 3 - Skipped Test
    test.skip('Amazon Test', async ({ page }) => {

        await page.goto('https://www.amazon.in');

        console.log('Amazon Test');

    });

    // Test 4 - Known Bug
    test.fixme('OrangeHRM Login Test', async ({ page }) => {

        await page.goto('https://opensource-demo.orangehrmlive.com/');

        await page.locator("input[name='username']").fill('Admin');

        await page.locator("input[name='password']").fill('admin123');

        await page.locator("button[type='submit']").click();

    });

    // Test 5 - Slow Test
    test('File Upload Test', async ({ page }) => {

        test.slow();

        await page.goto('https://the-internet.herokuapp.com/upload');

        await page.locator('#file-upload')
                  .setInputFiles('TestData/sample.pdf');

        await page.locator('#file-submit').click();

        console.log('File Uploaded Successfully');

    });

});