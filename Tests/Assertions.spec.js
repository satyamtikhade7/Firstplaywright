const {test,expect} = require('@playwright/test');


test('Assertions Practices',async({page})=>{

await page.goto('https://www.facebook.com/reg/?entry_point=aymh&next=');

/*const title=await page.title();


const Url=await page.url();

console.log('title=',title);

console.log('URL=',Url);

//Title
await expect(page).toHaveTitle('Facebook');

//Url
await expect(page).toHaveURL('https://www.facebook.com/');*/

//firstname

//const firstName = page.getByRole('textbox', { name: 'First name' });



//await firstName.fill('Satyam');

//await expect(firstName).toBeEmpty();

const firstName = page.getByRole('textbox', { name: 'First name' });

//await expect(firstName).toBeEmpty();

//await firstName.fill('Satyam');

//toHaveValue('Satyam')

//await expect(firstName).toHaveValue('Satyam');

  // Verify textbox is visible
    await expect(firstName).toBeVisible();

    // Verify textbox is enabled
    await expect(firstName).toBeEnabled();

    // Verify textbox is editable
    await expect(firstName).toBeEditable();

    await expect(firstName).toBeEmpty(); 

    // Fill the textbox
    await firstName.fill('Satyam');

    // Verify the entered value
    await expect(firstName).toHaveValue('Satyam');






});