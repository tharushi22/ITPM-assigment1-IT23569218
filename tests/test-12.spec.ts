import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000);  

  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' })
    .fill('api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa');

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).first().click();

  
  await expect(page.locator('body'))
    .toContainText('අපි කෑම කන්න යනවා සහ පස්සෙ චිත්‍රපටයකුත් බලනවා', { timeout: 30000 });

  
  await page.getByText('චිත්‍රපටයකුත් බලනවා', { exact: false }).click();

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).nth(1).click();
});