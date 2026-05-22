import { test, expect } from '@playwright/test';

test('Выход из аккаунта очищает сессию', async ({ page }) => {
  // 1. Открываем страницу профиля уже С АВТОРИЗОВАННОЙ сессией
  await page.goto('https://mixit.ru/profile/');
  await page.waitForLoadState('domcontentloaded');

  // 2. Ищем ссылку "Выйти из личного кабинета"
  const logoutLink = page.getByText('Выйти из личного кабинета', { exact: true });
  await expect(logoutLink).toBeVisible();

  // 3. Кликаем по выходу
  await logoutLink.click();

  // 4. Проверяем, что мы теперь на странице входа (есть текст про вход)
  await expect(page.locator('body')).toContainText(/вход|авторизация|войти|телефон/i);

  // 5. Обновляем страницу — проверяем, что авторизация не вернулась сама
  await page.reload();
  await expect(page.locator('body')).toContainText(/вход|авторизация|войти|телефон/i);

  // 6. Ещё раз явно идём на /profile/ — всё равно должны быть гостем
  await page.goto('https://mixit.ru/profile/');
  await expect(page.locator('body')).toContainText(/вход|авторизация|войти|телефон/i);
});