import {test, expect} from '@playwright/test';

test.beforeEach('Launch the Application', async({page}) => {
    await page.goto("http://webapp.qedgetech.com/login.php");
    await page.getByRole('textbox', { name: 'User Name' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('master');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: ' Logout' })).toBeVisible();
});

test('TC-11 Adding new stock Item', async({page}) => {
    await page.getByRole('link', { name: 'Stock Items' }).click();
    await expect(page).toHaveURL(/stock_itemslist/);
   // await page.pause();
    await page.locator("(//span[@data-caption='Add'])[1]").click();
    await page.pause();
});

