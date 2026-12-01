import {test, expect} from '@playwright/test';

test.beforeEach('Launch the Application', async({page}) => {
    await page.goto("http://webapp.qedgetech.com/login.php");
});

test('TC-1 Valid Login', async({page}) => {
    await page.getByRole('textbox', { name: 'User Name' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('master');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.pause();
    await expect(page.getByRole('link', { name: ' Logout' })).toBeVisible();
});

test('TC-2 Invalid Login', async({page}) => {
  await page.getByRole('textbox', { name: 'User Name' }).fill('admin123');
  await page.getByRole('textbox', { name: 'Password' }).fill('master123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.pause();
  await expect(page.getByText('Incorrect user ID or password')).toBeVisible();
});

test('TC-3 Forgot password Screen', async({page}) => {

});

test('TC-4 Reset Button function', async({page}) => {

});