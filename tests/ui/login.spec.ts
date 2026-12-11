import { expect, test } from '../../src/fixtures/test';
import { DEMO_USERS } from '../../src/data/users';

test.describe('Login', () => {
  test('standard user lands on the product list @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(DEMO_USERS.standard.username, DEMO_USERS.standard.password);

    await inventoryPage.expectPath('/inventory.html');
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user is refused with a clear message', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(DEMO_USERS.lockedOut.username, DEMO_USERS.lockedOut.password);

    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
    await loginPage.expectPath('/');
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(DEMO_USERS.invalid.username, DEMO_USERS.invalid.password);

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
  });
});
