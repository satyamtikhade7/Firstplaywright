import { test, expect } from '@playwright/test';

test('Screen Shots', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const timestamp = Date.now();

    // ScreenShots

    await page.screenshot({
        path: `test-results/Screen Shots/HomePage3_${timestamp}.png`,
        fullPage: true
    });

    // Perticular Screen Shots methods

    

    const images=await page.locator(" //button[normalize-space()='START']");

    await images.screenshot({

        path: `test-results/Screen Shots/HomePage4_${timestamp}.png`,

    });





});