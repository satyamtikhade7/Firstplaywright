import { test, expect } from '@playwright/test';

test('frames Testing', async ({ page }) => {


    // page.setDefaultNavigationTimeout(60000);

    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frames = page.frames();



    console.log("Total Frames:", frames.length);

    for (let i = 0; i < frames.length; i++) {

        console.log(`Frame ${i}: ${frames[i].url()}`);

    }

    //b[normalize-space()='Frame Test Page']

    // frames one
    const text = await page.frameLocator("frame[src='frame_1.html']").locator("//input[@name='mytext1']");

    await text.fill('frames 1');

    const values = await text.inputValue();

    console.log(values);

    // frame2


    const text2 = await page.frameLocator("frame[src='frame_2.html']").locator("//input[@name='mytext2']");

    await text2.fill('frame 2');

    const values2 = await text2.inputValue();

    console.log(values2);


});