import { test, expect } from '@playwright/test';


/*test('Xpath locators', async ({ page }) => {

    await page.goto('https://www.facebook.com/');

    const title = await page.title();
    console.log("Page Title:", title);

    // Verify the page title
    await expect(page).toHaveTitle('Facebook');

    //username locatores
    const username = await page.locator("//input[@name='email']");
    await username.fill('IloveYou Baby');

    // Password
    const pass = await page.locator("//input[@name='pass']");
    await pass.fill('IloveYou Baby');

    //Click
    const click = await page.locator("//div[@class='x1ja2u2z x78zum5 x2lah0s x1n2onr6 xl56j7k x6s0dn4 xozqiw3 x1q0g3np x972fbf x10w94by x1qhh985 x14e42zd x9f619 xtvsq51 xqbgfmv xbe3n85 x7a1id4 x1d9i5bo x1xila8y x1bumbmr xc8cyl1']");
    await click.click();



});*/

// Loctores Which gave by the playwrights

test('Loctors By playrights Methos', async ({ page }) => {

    await page.goto('https://www.facebook.com/reg/?entry_point=aymh&next=');

    //await page.waitForLoadState();

    //await page.waitForLoadState('load');

    await page.waitForLoadState('domcontentloaded');

    const title1 = await page.title();
    console.log("Page Title:", title1);

    //  Verify the page title
    await expect(page).toHaveTitle('Facebook');

    //Firstname 
    await page.getByRole('textbox', { name: 'First name' }).fill('Satyam');

    //timeOut
    await page.waitForTimeout(3000);

    //Surname
    const surname = await page.getByLabel('Surname', { exact: true });
    surname.waitFor();
    surname.fill('Satyam');

    // await page.waitForSelector(surname);



    //timeOut
    await page.waitForTimeout(3000);

});




























































































































































































