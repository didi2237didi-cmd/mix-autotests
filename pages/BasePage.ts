import { expect, Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async goto(path: string) {
    await this.page.goto(path);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectUrlContains(value: string | RegExp) {
    await expect(this.page).toHaveURL(value);
  }

  async expectBodyContainsText(pattern: RegExp) {
    await expect(this.page.locator('body')).toContainText(pattern);
  }
}