import {test, expect} from '@playwright/test';

const username = 'admin';
const password = 'master'

test('TC-1 Login', async({page}) => {
    await page.goto("http://webapp.qedgetech.com/login.php");
    await page.getByRole('textbox', { name: 'User Name' }).clear();
    await page.getByRole('textbox', { name: 'User Name' }).pressSequentially(username, { delay: 200 });
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/dashboard/);
    await page.getByRole('link', { name: 'Stock Items' }).hover();
    await page.getByRole('link', { name: 'Stock Categories' }).hover();
    await page.getByRole('link', { name: 'Stock Categories' }).click();
    await page.pause();
});

test('TC-2 Search', async({page}) => {
    await page.goto("http://webapp.qedgetech.com/login.php");
    await page.getByRole('textbox', { name: 'User Name' }).clear();
    await page.getByRole('textbox', { name: 'User Name' }).pressSequentially(username, { delay: 200 });
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/dashboard/);
    await page.getByRole('link', { name: 'Stock Items' }).click();
    await page.getByRole('button', { description: 'Search Panel', exact: true }).click();
    await page.getByRole('textbox', { name: 'Search' }).fill("Laptop");
    await page.pause();
    await page.keyboard.press('Enter');
    await page.pause();
});