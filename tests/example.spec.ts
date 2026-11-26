import { test, expect } from '@playwright/test';

test('Playwright公式サイトのGet startedを開ける', async ({ page }) => {
  // Playwright公式サイトを開く
  await page.goto('https://playwright.dev/');

  // ページタイトルに「Playwright」が含まれることを確認する
  await expect(page).toHaveTitle(/Playwright/);

  // 「Get started」リンクを選択する
  await page.getByRole('link', { name: 'Get started' }).click();

  // URLに「intro」が含まれることを確認する
  await expect(page).toHaveURL(/.*intro/);
});