import { test as base } from '@playwright/test';
import { AlertsPage } from '../pages/AlertsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutFormPage } from '../pages/CheckoutFormPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { DropdownPage } from '../pages/DropdownPage';
import { DynamicLoadingPage } from '../pages/DynamicLoadingPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { UploadPage } from '../pages/UploadPage';
import { PostsApi } from '../api/PostsApi';

/**
 * Custom fixtures keep specs free of setup code: a spec asks for the page
 * object or API client it needs and gets a fresh one per test.
 */
type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutFormPage: CheckoutFormPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  dropdownPage: DropdownPage;
  alertsPage: AlertsPage;
  uploadPage: UploadPage;
  dynamicLoadingPage: DynamicLoadingPage;
  postsApi: PostsApi;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutFormPage: async ({ page }, use) => {
    await use(new CheckoutFormPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  dropdownPage: async ({ page }, use) => {
    await use(new DropdownPage(page));
  },
  alertsPage: async ({ page }, use) => {
    await use(new AlertsPage(page));
  },
  uploadPage: async ({ page }, use) => {
    await use(new UploadPage(page));
  },
  dynamicLoadingPage: async ({ page }, use) => {
    await use(new DynamicLoadingPage(page));
  },
  postsApi: async ({ request }, use) => {
    await use(new PostsApi(request));
  }
});

export { expect } from '@playwright/test';
