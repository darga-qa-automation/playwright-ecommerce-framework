import { test, expect } from '@playwright/test';

test('TC_07 - Verify session reuse: user is already logged in @smoke', async ({ page }) => {
  // No login code here. We go straight to the products page.
  await page.goto('/inventory.html');

  await expect(page.locator('.title')).toHaveText('Products');
});