import { test } from '@playwright/test';

test('Найти элемент выхода на странице профиля', async ({ page }) => {
  await page.goto('/profile/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);

  const candidates = page.locator('a, button, [role="button"], span, div');
  const count = await candidates.count();

  console.log(`Всего кандидатов: ${count}`);

  for (let i = 0; i < Math.min(count, 300); i++) {
    const el = candidates.nth(i);
    const text = (await el.innerText().catch(() => '')).trim();
    const visible = await el.isVisible().catch(() => false);

    if (visible && text) {
      console.log(`[${i}] ${text}`);
    }
  }

  await page.pause();
});