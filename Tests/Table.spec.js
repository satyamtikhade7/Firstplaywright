import { test } from '@playwright/test';

test('Static table', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');


    // Header printed
    const count1 = await page.locator("((//tr)[1])//th");

    console.log(await count1.count());

    const heading = await count1.allTextContents();

    console.log(heading);

    for (let i = 0; i < await count1.count(); i++) {

        const output = await count1.nth(i).textContent();

        console.log(output);


    };

    // title headers book name
    // (//table[@name='BookTable'])//tr/td[1]

    const books = page.locator("//table[@name='BookTable']//tr/td[1]");

    console.log("Total Books:", await books.count());

    for (let i = 0; i < await books.count(); i++) {

        const bookName = await books.nth(i).textContent();

        console.log(bookName);

    }






});

