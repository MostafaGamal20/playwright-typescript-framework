import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URLS } from '../data/urls';

export class DynamicLoadingPage extends BasePage {
  readonly startButton: Locator;
  readonly finish: Locator;

  constructor(page: Page) {
    super(page);
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.finish = page.locator('#finish');
  }

  async open(): Promise<void> {
    await this.goto(`${URLS.theInternet}/dynamic_loading/2`);
  }

  /**
   * The element only appears after a request completes, and the page offers a
   * reload control, so this retries with a reload instead of one long wait.
   */
  async waitForFinish(maxAttempts = 3): Promise<void> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      await this.startButton.click();
      try {
        await this.finish.waitFor({ state: 'visible', timeout: 8000 });
        return;
      } catch {
        await this.page.reload();
      }
    }
    throw new Error(`Element #finish did not appear after ${maxAttempts} attempts`);
  }
}
