import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { DataTable } from '../components/DataTable';

export class CartPage extends BasePage {
  readonly table: DataTable;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.table = new DataTable(page, '[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async removeProduct(productName: string): Promise<void> {
    await this.table.openRowByText(productName, (row) =>
      row.getByRole('button', { name: /remove/i })
    );
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
