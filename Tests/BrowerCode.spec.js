const {test,expect} = require('@playwright/test');


test('Browser Code', async ({page}) => {

await page.goto('https://www.facebook.com/');

//await page.goBack();

//await page.goForward();

//await page.reload();

//await page.close();


console.log('url',page.url());
console.log('url',page.title())


});


/*test('Browser Code', async ({ browser }) => {

    // Create a new browser context
    const context = await browser.newContext();

    // First Tab
    const page1 = await context.newPage();
    await page1.goto('https://www.google.com');
    console.log("Tab 1:", await page1.title());

    // Second Tab
    const page2 = await context.newPage();
    await page2.goto('https://www.facebook.com');
    console.log("Tab 2:", await page2.title());

    // Third Tab
    const page3 = await context.newPage();
    await page3.goto('https://github.com');
    console.log("Tab 3:", await page3.title());

});*/

/*test('Open multiple tabs in one browser', async ({ page }) => {

    // Get the existing browser context
    const context = page.context();

    // Tab 1 (existing page)
    await page.goto('https://www.google.com');
    console.log("Tab 1:", await page.title());

    
    // Tab 2
    const page2 = await context.newPage();
    await page2.goto('https://www.facebook.com');
    console.log("Tab 2:", await page2.title());
   // page2.close();

    // Tab 3
    const page3 = await context.newPage();
    await page3.goto('https://github.com');
    console.log("Tab 3:", await page3.title());
   // page3.close();

    // Switch between tabs
   // await page2.bringToFront();
    //await page3.bringToFront();
    //await page.bringToFront();
   context.close();
}); */