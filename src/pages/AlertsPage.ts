import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ModalAlert } from '../components/ModalAlert';
import { URLS } from '../data/urls';

export class AlertsPage extends BasePage {
  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;
  readonly result: Locator;
  readonly modal: ModalAlert;

  constructor(page: Page) {
    super(page);
    this.alertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.confirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
    this.promptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
    this.result = page.locator('#result');
    this.modal = new ModalAlert(page);
  }

  async open(): Promise<void> {
    await this.goto(`${URLS.theInternet}/javascript_alerts`);
  }
}
