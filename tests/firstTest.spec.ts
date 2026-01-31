import { test, expect } from '@playwright/test';

test('Pos_Fun_0001',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaata kohomadha?');
  await expect(outputBox).toContainText('ඔයාට කොහොමද?');
  
});
test('Pos_Fun_0002',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaa heta gedhara yanavadha?');
  await expect(outputBox).toContainText('ඔයා හෙට ගෙදර යනවද??');
  
});
