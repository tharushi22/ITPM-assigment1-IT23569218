import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiy');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiye');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyen');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyenn');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyenne');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyennek');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyenneki');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyennekiy');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyennekiya');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyennekiyal');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyennekiyala');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamageharayanavaadheaneemokadhakarannethiyennekiyala');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Copy' }).first().click();
  await page.locator('div').filter({ hasText: /^මමගෙහරයනවාදේනේමොකදකරන්නෙතියෙන්නෙකියල$/ }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Copy' }).nth(1).click();
});