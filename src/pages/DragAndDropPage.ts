import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URLS } from '../data/urls';

export class DragAndDropPage extends BasePage {
  readonly columnA: Locator;
  readonly columnB: Locator;

  constructor(page: Page) {
    super(page);
    this.columnA = page.locator('#column-a');
    this.columnB = page.locator('#column-b');
  }

  async open(): Promise<void> {
    await this.goto(`${URLS.theInternet}/drag_and_drop`);
  }

  async headerOf(column: 'A' | 'B'): Promise<string> {
    const target = column === 'A' ? this.columnA : this.columnB;
    return (await target.locator('header').innerText()).trim();
  }

  /**
   * The page uses native HTML5 drag events, which a plain mouse move does not
   * fire, so the events are dispatched with a shared DataTransfer object.
   */
  async dragColumnAToColumnB(): Promise<void> {
    await this.columnA.evaluate((source, targetSelector) => {
      const target = document.querySelector(targetSelector);
      if (!target) {
        throw new Error(`drag target ${targetSelector} not found`);
      }
      const dataTransfer = new DataTransfer();
      const fire = (element: Element, type: string): void => {
        element.dispatchEvent(new DragEvent(type, { dataTransfer, bubbles: true }));
      };
      fire(source, 'dragstart');
      fire(target, 'dragenter');
      fire(target, 'dragover');
      fire(target, 'drop');
      fire(source, 'dragend');
    }, '#column-b');
  }
}
