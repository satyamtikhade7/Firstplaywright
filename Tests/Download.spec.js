import { test } from '@playwright/test';

test('Download Details', async ({ page }) => {

    await page.goto('https://demoqa.com/upload-download');

    const downloadPromise = page.waitForEvent('download');

    await page.click("#downloadButton");

    const download = await downloadPromise;

    console.log("File Name :", await download.suggestedFilename());

    console.log("Temp Path :", await download.path());

});