import { test, expect } from '@playwright/test';
test.describe('Positive Testcases', () => {

  test('My first recorded test ', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'User Name' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('master');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.pause();
  });

  test('My second one', async({page}) => {
    console.log("Testing purpose")
  });

});

test.describe('Negetive Testcases', () => {

  test('Negetie 1 ', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'User Name' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('master');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.pause();
  });

  test('Negetive 2', async({page}) => {
    console.log("Testing purpose")
  });

});

//https://github.com/ramprasadsuthi/erp101.git
//base framework
// which contains common methods, utils and others stuff
// -> copy this into your local machine(laptop)
// clone option --> git clone giturl