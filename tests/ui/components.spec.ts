import { expect, test } from '../../src/fixtures/test';

test.describe('Reusable components', () => {
  test('a dropdown reports its full option list before choosing one', async ({ dropdownPage }) => {
    await dropdownPage.open();

    await dropdownPage.dropdown.expectOptions(['Please select an option', 'Option 1', 'Option 2']);

    await dropdownPage.dropdown.select('Option 2');
    await expect(dropdownPage.select).toHaveValue('2');
  });

  test('alert, confirm and prompt dialogs are answered', async ({ alertsPage }) => {
    await alertsPage.open();

    expect(await alertsPage.modal.answer(() => alertsPage.alertButton.click())).toContain(
      'I am a JS Alert'
    );
    await expect(alertsPage.result).toHaveText('You successfully clicked an alert');

    expect(
      await alertsPage.modal.answer(() => alertsPage.confirmButton.click(), 'dismiss')
    ).toContain('I am a JS Confirm');
    await expect(alertsPage.result).toHaveText('You clicked: Cancel');

    expect(
      await alertsPage.modal.answer(() => alertsPage.promptButton.click(), 'accept', 'portfolio')
    ).toContain('I am a JS prompt');
    await expect(alertsPage.result).toHaveText('You entered: portfolio');
  });

  test('an uploaded file is reported back by name', async ({ uploadPage }) => {
    await uploadPage.open();

    await uploadPage.upload.upload('tests/fixtures/upload-sample.csv');

    await expect(uploadPage.uploadedFiles).toHaveText('upload-sample.csv');
  });

  test('an element that loads late is retried until it appears', async ({
    dynamicLoadingPage
  }) => {
    await dynamicLoadingPage.open();

    await dynamicLoadingPage.waitForFinish();

    await expect(dynamicLoadingPage.finish).toHaveText('Hello World!');
  });
});
