import { expect, Locator, Page } from '@playwright/test';

/**
 * Shared behaviour for every page object: navigation and URL assertions.
 * Page objects own selectors and actions; tests never touch raw selectors.
 */
export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async expectPath(expectedPath: string): Promise<void> {
    await expect
      .poll(() => new URL(this.page.url()).pathname, {
        message: `expected to land on ${expectedPath}`
      })
      .toBe(expectedPath);
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
