import { test, expect } from '@playwright/test';

test('Mouse Actions',async({page}) => {

await page.goto('https://testautomationpractice.blogspot.com/');

//drag and drop 

const source = await page.locator("//div[@id='draggable']");
const target = await page.locator("//div[@id='droppable']");

await source.dragTo(target);

//double Click 

const doubleClick = page.locator("//input[@id='field1']");

await doubleClick.dblclick();

//hover

await page.locator("//button[normalize-space()='Point Me']").hover();


//Check

await page.locator("//input[@id='sunday']").check();


//Uncheck

await page.locator("//input[@id='sunday']").uncheck();


// mouse mover 

await page.mouse.move(300, 200);

//Mouse Down 

await page.mouse.down();

//Mouse Up

await page.mouse.up();

//wheels

await page.mouse.wheel(0, 500);

//Scroll up

await page.mouse.wheel(0, -500);

//Click of the Coordinates

await page.mouse.click(400, 300);

// video recoriding code






});