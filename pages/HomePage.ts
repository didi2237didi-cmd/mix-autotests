import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/mixit\.ru/);

    const catalogLink = this.page.locator('a').filter({ hasText: 'Каталог' }).first();
    await expect(catalogLink).toBeVisible();
  }
}