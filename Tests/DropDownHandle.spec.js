import { test } from '@playwright/test';
import console from 'node:console';

/*test('Select dropdown by value', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const country = page.locator("//select[@id='country']");

    await country.selectOption('Canada');

    const selectedValue = await country.inputValue();
    console.log("Selected Value:", selectedValue);

});*/

//select[@id='country']/option



/*test('Print all dropdown values', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const country = await page
        .locator("//select[@id='country']/option")
        .allTextContents();

    console.log(country);          // Prints all options
    console.log(country.length);   // Prints total number of options

});*/


/*test('Dynamic Dropdown using Loop', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');

    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');

    await page.locator('button[type="submit"]').click();

    await page.locator("//span[text()='PIM']").click();

    await page.locator("//input[@placeholder='Type for hints...']").fill('a');

    await page.waitForTimeout(10000);

    const options = page.locator("//div[@role='option']");

    const total = await options.count();

    console.log("Total Options:", total);

    for (let i = 0; i < total; i++) {

        const text = await options.nth(i).textContent();

        console.log(text);

        if (text?.includes('Peter')) {

            await options.nth(i).click();

            break;
        }
    }

});*/

// auto suggestion drop down handle 

/*test('auto suggestion handles', async ({ page }) => {

    await page.goto('https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5szpgfto9i_e&adgrpid=155259813593&hvpone=&hvptwo=&hvadid=674893540034&hvpos=&hvnetw=g&hvrand=17603020149020693555&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9303385&hvtargid=kwd-64107830&hydadcr=14452_2316413&gad_source=1');

    page.locator("(//input[@id='twotabsearchtextbox'])[1]").fill('d');

    await page.waitForSelector("//div[@class='left-pane-results-container']//span");

    const autosugg = page.locator("//div[@class='left-pane-results-container']//span");

    const count = await autosugg.count();

    console.log("Total Suggestions:", count);

    const allSuggestions = await autosugg.allTextContents();
    console.log(allSuggestions);

    for (let i = 0; i < count; i++) {

        const text = await autosugg.nth(i).textContent();

        console.log(text);


    }


});*/

/*test('search able droep downs', async ({ page }) => {

    await page.goto('https://select2.org/getting-started/basic-usage');

    await page.locator("//select[@class='js-states']").click();

    const options = page.locator("//select[@class='js-states']//option");

    const count = await options.count();

    console.log(count);

    const allvalue = await options.allTextContents();

    console.log(allvalue);

    for (let i = 0; i < 50; i++) {

        const value = await options.nth(i).textContent();

        if (value.trim() === 'Hawaii') {

            await options.nth(i).click();

            console.log("Selected:", value);

            break;
        }

    }

});*/


/*test('Generic Dropdown Selection', async ({ page }) => {

    await page.goto('https://select2.org/getting-started/basic-usage');

    const optionToSelect = "Hawaii";   // Change this to any option

    const dropdown = page.locator("//select[contains(@class,'js-states')]");
    const options = dropdown.locator("option");

    const count = await options.count();

    console.log("Total Options:", count);

    for (let i = 0; i < count; i++) {

        const text = (await options.nth(i).textContent()).trim();

        console.log(text);

        if (text === optionToSelect) {

            await dropdown.selectOption({ label: text });

            console.log("Selected:", text);

            break;
        }
    }

});*/


/*test.skip('multiple drop downs', async ({ page }) => {

    await page.goto('https://demoqa.com/select-menu');

    const Multiple = await page.locator("(//div[@class='css-13cymwt-control'])[3]");

    Multiple.click();

    //await page.locator("//input[@aria-activedescendant='react-select-4-option-1']");

    // Locate all options
    const options = page.locator("//div[contains(@id,'react-select-4-option')]");

    // Count options
    const count = await options.count();

    console.log("Total Options:", count);











});

test('Print and Select Multi Select Dropdown', async ({ page }) => {

    await page.goto('https://demoqa.com/select-menu');

    // Click the dropdown
    await page.locator("//input[@id='react-select-4-input']").click();

    // Locate all options
    const options = page.locator("//div[contains(@id,'react-select-4-option')]");

    // Count options
    const count = await options.count();

    console.log("Total Options:", count);

    // Print all option names
    for (let i = 0; i < count; i++) {

        const text = await options.nth(i).textContent();

        console.log(text);
    }



});*/
