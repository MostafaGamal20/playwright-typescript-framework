import { expect, test } from '../../src/fixtures/test';
import { DEMO_USERS, PRODUCTS } from '../../src/data/users';
import { CheckoutDetails } from '../../src/pages/CheckoutFormPage';

const details: CheckoutDetails = {
  firstName: 'Mostafa',
  lastName: 'Gamal',
  postalCode: '31111'
};

test.describe('Checkout request', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(DEMO_USERS.standard.username, DEMO_USERS.standard.password);
    await inventoryPage.expectPath('/inventory.html');
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);
    await inventoryPage.cartLink.click();
    await cartPage.expectPath('/cart.html');
  });

  test('two products are submitted through the whole flow @smoke', async ({
    cartPage,
    checkoutFormPage,
    checkoutOverviewPage
  }) => {
    await expect(cartPage.table.all).toHaveCount(2);
    await cartPage.startCheckout();

    await checkoutFormPage.fill(details);
    await checkoutFormPage.submit();

    await expect(checkoutOverviewPage.summaryItems).toHaveCount(2);
    expect(await checkoutOverviewPage.itemTotal()).toMatch(/Item total: \$\d+\.\d{2}/);
    expect(await checkoutOverviewPage.total()).toMatch(/Total: \$\d+\.\d{2}/);

    expect(await checkoutOverviewPage.completeOrCancel()).toBe('finish');
    await expect(checkoutOverviewPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('the form refuses a request with no postal code', async ({
    cartPage,
    checkoutFormPage
  }) => {
    await cartPage.startCheckout();

    await checkoutFormPage.fill({ ...details, postalCode: '' });
    await checkoutFormPage.submit();

    await expect(checkoutFormPage.errorMessage).toContainText('Postal Code is required');
    await checkoutFormPage.expectPath('/checkout-step-one.html');
  });

  test('a product is removed by finding its row in the cart', async ({ cartPage }) => {
    await cartPage.removeProduct(PRODUCTS.backpack);

    await expect(cartPage.table.all).toHaveCount(1);
    await expect(cartPage.table.rowByText(PRODUCTS.bikeLight)).toBeVisible();
  });
});
