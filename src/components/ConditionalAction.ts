import { Locator } from '@playwright/test';

export interface ActionCandidate {
  name: string;
  locator: Locator;
}

/**
 * For screens that offer two mutually exclusive ways forward (finish or cancel,
 * check out or check in). Clicks whichever is actually available and says which
 * one it used, so the spec can assert the branch it expected.
 */
export class ConditionalAction {
  constructor(private readonly candidates: ActionCandidate[]) {}

  async clickFirstAvailable(): Promise<string> {
    for (const candidate of this.candidates) {
      if ((await candidate.locator.count()) === 0) {
        continue;
      }
      if ((await candidate.locator.isVisible()) && (await candidate.locator.isEnabled())) {
        await candidate.locator.click();
        return candidate.name;
      }
    }
    throw new Error(
      `None of the available actions could be used: ${this.candidates.map((c) => c.name).join(', ')}`
    );
  }
}
