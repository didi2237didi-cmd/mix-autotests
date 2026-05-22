import { expect, Locator, Page } from '@playwright/test';

export class AuthPage {
  readonly page: Page;
  readonly phoneInput: Locator;
  readonly codeInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.phoneInput = page.locator('input[type="tel"], input[name*="phone"], input[placeholder*="Тел"]');
    this.codeInput = page.locator('input[name*="code"], input[autocomplete="one-time-code"], input[inputmode="numeric"]');
  }

  async open() {
    await this.page.goto('/profile/');
  }

  async expectOpened() {
    await expect(this.page).toHaveURL(/profile|auth|login/i);
    await expect(this.phoneInput.first()).toBeVisible();
  }

  async fillPhone(phone: string) {
    await this.phoneInput.first().click();
    await this.phoneInput.first().fill(phone);
  }

  async submitPhone() {
    const continueButton = this.page.getByRole('button', { name: /получить|продолжить|войти|отправить/i }).first();
    await continueButton.click();
  }

  async fillOtp(code: string) {
    await expect(this.codeInput.first()).toBeVisible();
    await this.codeInput.first().fill(code);
  }

  async submitOtp() {
    const confirmButton = this.page.getByRole('button', { name: /подтвердить|войти|готово|продолжить/i }).first();
    await confirmButton.click();
  }

  async login(phone: string, otp: string) {
    await this.open();
    await this.expectOpened();
    await this.fillPhone(phone);
    await this.submitPhone();
    await this.fillOtp(otp);
    await this.submitOtp();
  }
}