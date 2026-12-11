import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { FileUpload } from '../components/FileUpload';
import { URLS } from '../data/urls';

export class UploadPage extends BasePage {
  readonly uploadedFiles: Locator;
  readonly upload: FileUpload;

  constructor(page: Page) {
    super(page);
    this.uploadedFiles = page.locator('#uploaded-files');
    this.upload = new FileUpload(page.locator('#file-upload'), page.locator('#file-submit'));
  }

  async open(): Promise<void> {
    await this.goto(`${URLS.theInternet}/upload`);
  }
}
