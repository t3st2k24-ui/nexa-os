import { test, expect } from '@playwright/test';
import { e2eEmail, e2ePassword } from './helpers/auth';

test.describe('authentication flow', () => {
  test('logs in with the E2E account and leaves the auth gate', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.auth-gate')).toBeVisible();

    await page.locator('input[type="email"]').fill(e2eEmail);
    await page.locator('.auth-pwd-wrap input[type="password"]').fill(e2ePassword);
    await page.locator('button:has-text("Entrar no NEXA OS")').click();

    await expect(page.locator('.auth-gate')).toBeHidden();
    const status = await page.request.get('/api/auth/status');
    expect(status.ok()).toBeTruthy();
    const body = await status.json();
    expect(body.authenticated).toBe(true);
    expect(body.user?.email).toBe(e2eEmail);
  });

  test('rejects an invalid password', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.auth-gate')).toBeVisible();

    await page.locator('input[type="email"]').fill(e2eEmail);
    await page.locator('.auth-pwd-wrap input[type="password"]').fill('wrong-password-123');
    await page.locator('button:has-text("Entrar no NEXA OS")').click();

    await expect(page.locator('.auth-error')).toHaveText(/E-mail ou senha incorretos|Senha incorreta/);
    await expect(page.locator('.auth-gate')).toBeVisible();
  });
});
