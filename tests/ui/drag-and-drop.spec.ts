import { expect, test } from '../../src/fixtures/test';

test.describe('Drag and drop', () => {
  test('dragging column A onto column B swaps them', async ({ dragAndDropPage }) => {
    await dragAndDropPage.open();
    expect(await dragAndDropPage.headerOf('A')).toBe('A');
    expect(await dragAndDropPage.headerOf('B')).toBe('B');

    await dragAndDropPage.dragColumnAToColumnB();

    await expect(dragAndDropPage.columnA.locator('header')).toHaveText('B');
    await expect(dragAndDropPage.columnB.locator('header')).toHaveText('A');
  });
});
