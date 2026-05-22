import path from 'path';
import { test as setup, expect } from '@playwright/test';

const authFile = path.join(__dirname, '../../playwright/.auth/user.json');

setup('Сохранить авторизованную сессию вручную', async ({ page }) => {
  await page.goto('/profile/');

  await page.pause();

  await expect(page).toHaveURL(/profile/i);
  await page.context().storageState({ path: authFile });
})