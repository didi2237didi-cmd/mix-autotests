import { expect, Locator, Page } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutLink = page.getByText('Выйти из личного кабинета', { exact: true });
  }

  async open() {
    await this.page.goto('/profile/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectAuthorized() {
    await expect(this.page).toHaveURL(/profile/i);
    await expect(this.page.locator('body')).toBeVisible();
  }

  async logout() {
    await expect(this.logoutLink).toBeVisible();
    await this.logoutLink.click();
  }

  async expectLoggedOut() {
    await expect(this.page.locator('body')).toContainText(
      /вход|авторизация|войти|телефон/i
    );
  }
}