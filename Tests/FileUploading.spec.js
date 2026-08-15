import { test, expect } from '@playwright/test';

test('File uploading', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.locator("//input[@id='file-upload']")
        .setInputFiles("C:/Users/Satyam/Documents/Testing Study/RestAsured/RestAssured Code.docx");

    await page.locator("//input[@id='file-submit']").click();

});