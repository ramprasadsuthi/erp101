import {test, expect} from '@playwright/test';

test.beforeEach('Launch the Application', async({page}) => {
    await page.goto("http://webapp.qedgetech.com/login.php");
    await page.getByRole('textbox', { name: 'User Name' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('master');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: ' Logout' })).toBeVisible();
});

test('TC-5 Verify Navigation to Stock Items', async({page}) => {
    await page.getByRole('link', { name: 'Stock Items' }).click();
    await expect(page).toHaveURL(/stock_itemslist/);
});

test('TC-6 Verify Navigation to Unit of Measurement Page', async({page}) => {
    await page.getByRole('link', { name: 'Stock Items' }).hover();
    await page.getByRole('link', { name: 'Stock Categories' }).click();
    await expect(page).toHaveURL(/stock_categorieslist/);
});

test('TC-7 Verify Navigation to Customers Page', async({page}) => {

});

test('TC-8 Verify Navigation to Suppliers Page', async({page}) => {

});