import { BrowserContext, expect, Page } from '@playwright/test';

export class SessionHelper {
  static async hasSessionCookies(context: BrowserContext): Promise<boolean> {
    const cookies = await context.cookies();
    return cookies.length > 0;
  }

  static async expectGuestAfterReload(page: Page) {
    await page.reload();
    await expect(page.locator('body')).toContainText(/авторизация|войти|телефон/i);
  }

  static async openFreshProfileAndExpectGuest(page: Page) {
    await page.goto('/profile/');
    await expect(page.locator('body')).toContainText(/авторизация|войти|телефон/i);
  }
}