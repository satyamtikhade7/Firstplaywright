import { test, expect } from '@playwright/test';

test('nested frame', async ({ page }) => {

    await page.goto('https://www.w3schools.com/html/tryit.asp?filename=tryhtml_iframe');

    const frames = page.frames();

    console.log("Total Frames:", frames.length);

    for (let i = 0; i < frames.length; i++) {

        const url = frames[i].url();

        console.log(`Frame ${i}: ${url}`);

    }

  const  mainframe = await page.mainFrame();

  console.log('main frame==>',mainframe.url());

});