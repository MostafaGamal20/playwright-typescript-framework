import { Locator, Page } from '@playwright/test';

/**
 * Wraps a grid of rows so specs can find a row by its visible text and act on
 * it, without knowing the markup. When the grid refreshes asynchronously the
 * caller can pass a refresh control and the lookup retries until the row shows.
 */
export class DataTable {
  private readonly rows: Locator;

  constructor(page: Page, rowSelector: string) {
    this.rows = page.locator(rowSelector);
  }

  get all(): Locator {
    return this.rows;
  }

  rowByText(text: string): Locator {
    return this.rows.filter({ hasText: text }).first();
  }

  async count(): Promise<number> {
    return this.rows.count();
  }

  /**
   * Finds the row containing `text` and clicks `action` inside it.
   * If the row is not there yet, clicks the refresh control and tries again.
   */
  async openRowByText(
    text: string,
    action: (row: Locator) => Locator,
    options: { refresh?: Locator; maxAttempts?: number; delayMs?: number } = {}
  ): Promise<void> {
    const maxAttempts = options.maxAttempts ?? 5;
    const delayMs = options.delayMs ?? 1000;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const row = this.rowByText(text);
      if ((await row.count()) > 0 && (await row.isVisible())) {
        await action(row).click();
        return;
      }
      if (options.refresh) {
        await options.refresh.click();
      }
      if (attempt < maxAttempts) {
        await row.page().waitForTimeout(delayMs);
      }
    }

    throw new Error(`Row containing "${text}" was not found after ${maxAttempts} attempts`);
  }

  async texts(): Promise<string[]> {
    return this.rows.allInnerTexts();
  }
}
