import { Page } from '@playwright/test';

export type DialogDecision = 'accept' | 'dismiss';

/**
 * Handles the two kinds of interruption a workflow throws at a test: a native
 * browser dialog (alert, confirm, prompt) and an in-page modal that has to be
 * acknowledged before the flow continues.
 *
 * Native dialogs are answered through a trigger so the listener is attached
 * before the click that opens the dialog, which is the only reliable order.
 */
export class ModalAlert {
  constructor(private readonly page: Page) {}

  /** Runs `trigger`, answers the dialog it opens, and returns the dialog message. */
  async answer(
    trigger: () => Promise<void>,
    decision: DialogDecision = 'accept',
    promptText?: string
  ): Promise<string> {
    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 10000 });
    // The click cannot finish while a dialog is open, so it is not awaited here.
    void trigger().catch(() => undefined);
    const dialog = await dialogPromise;
    const message = dialog.message();
    if (decision === 'accept') {
      await dialog.accept(promptText);
    } else {
      await dialog.dismiss();
    }
    return message;
  }

  /** Clicks the confirm control of an in-page modal and returns its text. */
  async confirmModal(modal: ModalSelector): Promise<string> {
    const body = this.page.locator(modal.text);
    const text = ((await body.textContent()) ?? '').trim();
    await this.page.locator(modal.confirmButton).click();
    await body.waitFor({ state: 'hidden' }).catch(() => undefined);
    return text;
  }
}

export interface ModalSelector {
  text: string;
  confirmButton: string;
}
