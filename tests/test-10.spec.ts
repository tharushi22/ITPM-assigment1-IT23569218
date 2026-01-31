import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000);  

  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama iiyee gedhara giyaa');

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).first().click();

  
  await expect(page.locator('body'))
    .toContainText('මම ඊයේ ගෙදර ගියා', { timeout: 25000 });

  
  await page.getByText('මම ඊයේ ගෙදර ගියා', { exact: false }).click();

  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });

  await page.getByRole('button', { name: 'Copy' }).nth(1).click();

  await page.getByLabel('Clear').click();
});