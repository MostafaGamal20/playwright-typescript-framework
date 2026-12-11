import { expect, Locator } from '@playwright/test';

/** Uploads a local file through a file input and exposes what the page reported. */
export class FileUpload {
  constructor(
    private readonly input: Locator,
    private readonly submit: Locator
  ) {}

  async upload(filePath: string): Promise<void> {
    await this.input.setInputFiles(filePath);
    await this.submit.click();
  }

  async expectUploadedName(container: Locator, expected: string): Promise<void> {
    await expect(container).toContainText(expected);
  }
}
