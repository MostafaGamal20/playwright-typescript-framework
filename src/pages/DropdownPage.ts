import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Dropdown } from '../components/Dropdown';
import { URLS } from '../data/urls';

export class DropdownPage extends BasePage {
  readonly select: Locator;
  readonly dropdown: Dropdown;

  constructor(page: Page) {
    super(page);
    this.select = page.locator('#dropdown');
    this.dropdown = Dropdown.native(this.select);
  }

  async open(): Promise<void> {
    await this.goto(`${URLS.theInternet}/dropdown`);
  }
}
