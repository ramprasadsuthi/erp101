import {test, expect} from '@playwright/test';

test("Launching URL From base", async({page}) => {
    await page.goto('https://mxtalent.in//playwright-playground.html');
    console.log(page.url());
    console.log(await page.title());
    await page.getByLabel('Username').fill('admin');
    await page.getByPlaceholder('Enter password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.pause();
    await page.screenshot({path: 'screenshots/homepage.png',fullPage: false,});
});