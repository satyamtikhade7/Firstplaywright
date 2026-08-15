import { test } from '@playwright/test';


test('Google', async ({ page }) => {
    await page.goto('https://www.google.com');
    console.log('Google Test');
});

test('Facebook', async ({ page }) => {
    await page.goto('https://www.facebook.com');
    console.log('Facebook Test');
});

test('Amazon', async ({ page }) => {
    await page.goto('https://www.amazon.in');
    console.log('Amazon Test');
});