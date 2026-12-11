import { expect, test } from '../../src/fixtures/test';
import { DEMO_USERS, PRODUCTS } from '../../src/data/users';

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(DEMO_USERS.standard.username, DEMO_USERS.standard.password);
    await inventoryPage.expectPath('/inventory.html');
  });

  test('sorting by price orders every product, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.prices();
    expect(prices.length).toBeGreaterThan(0);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('two products added from the grid show a cart badge of 2', async ({
    page,
    inventoryPage
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);

    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.cartLink.click();
    await expect(page).toHaveURL(/cart\.html$/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(2);
  });
});
