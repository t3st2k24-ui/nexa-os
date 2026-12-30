import { test, expect } from '@playwright/test';

test.describe('NEXA OS app shell', () => {
  test('loads the app and exposes the auth UI when signed out', async ({ page, request }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/NEXA OS/);

    const status = await request.get('/api/auth/status');
    expect(status.ok()).toBeTruthy();
    const body = await status.json();
    expect(body.initialized).toBe(true);

    // The E2E account was created in global-setup, so a signed-out browser shows the login card.
    await expect(page.locator('.auth-gate')).toBeVisible();
  });
});
