import { test, expect } from '@playwright/test';
test('Handle JavaScript alert', async ({ page }) => {
 await page.goto('https://mxtalent.in/playwright-playground.html');

 await page.getByRole('link', { name: 'Buttons' }).click();

 await page.getByRole('button', { name: 'Submit' }).click({button:'right'});

 await page.pause();
 
});