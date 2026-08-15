import { test } from '@playwright/test';

/*test('Simple Alert', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async dialog => {

        console.log(dialog.message());
        console.log(dialog.type());

        const messagess = dialog.message()

        expect(messagess).toBe('I am a JS Alert');

        toBe('alert');

        const alerts = dialog.type();

        alerts.toBe('alert');

        await dialog.accept();
    });

    await page.locator('text=Click for JS Alert').click();
});*/

//Conformation Dialogs

/*test('Confirmation Alert Accept', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async dialog => {

        const Messages = await dialog.message();

        const types = await dialog.type();

        console.log(Messages);
        console.log(types);

        //await dialog.accept();

        await dialog.dismiss();

    });

    await page.locator('text=Click for JS Confirm').click();
});*/


/*test('Prompt Alert', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async dialog => {

        console.log(dialog.message());

       // await dialog.accept('Playwright');

       await dialog.dismiss();

    });

    await page.getByText('Click for JS Prompt').click();
});*/

