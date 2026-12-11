import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ConditionalAction } from '../components/ConditionalAction';

export class CheckoutOverviewPage extends BasePage {
  readonly summaryItems: Locator;
  readonly subtotalLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.summaryItems = page.locator('[data-test="inventory-item"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('#finish');
    this.cancelButton = page.locator('#cancel');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  /** Finish and Cancel are mutually exclusive, so one helper decides which one applies. */
  async completeOrCancel(): Promise<string> {
    const action = new ConditionalAction([
      { name: 'finish', locator: this.finishButton },
      { name: 'cancel', locator: this.cancelButton }
    ]);
    return action.clickFirstAvailable();
  }

  async itemTotal(): Promise<string> {
    return ((await this.subtotalLabel.textContent()) ?? '').trim();
  }

  async total(): Promise<string> {
    return ((await this.totalLabel.textContent()) ?? '').trim();
  }
}
