import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000);  

  await page.goto('https://www.swifttranslator.com/');

  
  await page.locator('div').filter({ hasText: 'SinglishSinhala🔁 Translate' }).nth(4).click();

  const inputBox = page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' });
  await inputBox.click();
  await inputBox.fill('kg 5k witharai.\n');

  
  await inputBox.press('ArrowUp');
  await inputBox.press('ArrowRight');
  await inputBox.press('ArrowRight');
  await inputBox.press('ArrowRight');
  await inputBox.press('ArrowRight');
  await inputBox.press('ArrowRight');

  await inputBox.fill('kg 5k vitharaayi.\n');

  await inputBox.click();

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).first().click();

  
  await expect(page.locator('body'))
    .toContainText('kg 5ක් විතරායි', { timeout: 30000 });

  
  await page.getByText('kg 5ක් විතරායි', { exact: false }).click();

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).nth(1).click();

  await page.getByLabel('Clear').click();
  await page.getByLabel('Clear').click();
});