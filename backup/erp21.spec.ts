import { test, expect } from '@playwright/test';

  test('My first recorded test ', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'User Name' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('master');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.pause();
    await page.getByRole('link', { name: 'Stock Items' }).click();
    await page.getByRole('button', { description: 'Search Panel', exact: true }).click();
    await page.getByRole('textbox', { name: 'Search' }).pressSequentially('Dell Laptop', {delay: 300});
    await page.getByRole('textbox', { name: 'Search' }).press('Enter');
    await page.pause();
  });