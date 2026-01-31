import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('https://www.swifttranslator.com/');

  const input = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });

  await input.click();
  await input.fill('mama kanavaa');

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).first().click();

  
  await expect(page.locator('body')).toContainText('මම කනවා', { timeout: 25000 });

  await page.getByText('මම කනවා', { exact: false }).click();

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).nth(1).click();
});