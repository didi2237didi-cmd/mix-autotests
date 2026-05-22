import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('Главная MIXIT открывается', async ({ page }) => {
  const home = new HomePage(page);

  await home.open();
  await home.assertLoaded();
});