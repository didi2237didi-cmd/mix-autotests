import { test as base } from '@playwright/test';
import { AuthPage } from '../../pages/AuthPage';
import { ProfilePage } from '../../pages/ProfilePage';

type Pages = {
  authPage: AuthPage;
  profilePage: ProfilePage;
};

export const test = base.extend<Pages>({
  authPage: async ({ page }, use) => {
    await use(new AuthPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
});

export { expect } from '@playwright/test';