import { test as base } from '@playwright/test';
import { DragAndDropPage } from '../pages/DragAndDropPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { ObjectsApi } from '../api/ObjectsApi';

/**
 * Custom fixtures keep specs free of setup code: a spec asks for the page
 * object or API client it needs and gets a fresh one per test.
 */
type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  dragAndDropPage: DragAndDropPage;
  objectsApi: ObjectsApi;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  dragAndDropPage: async ({ page }, use) => {
    await use(new DragAndDropPage(page));
  },
  objectsApi: async ({ request }, use) => {
    await use(new ObjectsApi(request));
  }
});

export { expect } from '@playwright/test';
