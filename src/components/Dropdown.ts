import { expect, Locator } from '@playwright/test';

/**
 * Two dropdown flavours behind one API: a native <select> and a custom widget
 * built from divs, which is what most enterprise apps ship.
 */
export class Dropdown {
  constructor(private readonly control: Locator) {}

  static native(select: Locator): Dropdown {
    return new Dropdown(select);
  }

  async select(value: string): Promise<void> {
    const tagName = await this.control.evaluate((el) => el.tagName.toLowerCase());
    if (tagName === 'select') {
      await this.control.selectOption(value);
      return;
    }
    await this.control.click();
    await this.control.page().locator('[role="option"]', { hasText: value }).first().click();
  }

  async options(): Promise<string[]> {
    const tagName = await this.control.evaluate((el) => el.tagName.toLowerCase());
    if (tagName === 'select') {
      return this.control.locator('option').allInnerTexts();
    }
    await this.control.click();
    const items = await this.control.page().locator('[role="option"]').allInnerTexts();
    await this.control.page().keyboard.press('Escape');
    return items;
  }

  async expectOptions(expected: string[]): Promise<void> {
    await expect.poll(async () => (await this.options()).map((o) => o.trim())).toEqual(expected);
  }
}
