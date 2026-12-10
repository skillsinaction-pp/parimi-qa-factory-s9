const { test, expect } = require('@playwright/test');

test('cancellation 72 hours before the visit succeeds', async ({ page }) => {
  await page.goto('cancel.html');
  await page.getByLabel('Hours before the visit').fill('72');
  await page.getByRole('button', { name: 'Cancel booking' }).click();
  await expect(page.getByRole('status')).toContainText('Booking cancelled');
});

