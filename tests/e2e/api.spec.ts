import { test, expect } from '@playwright/test';
import { e2eEmail, e2ePassword } from './helpers/auth';

test.describe('NEXA OS API (E2E surface)', () => {
  test('GET /api/health responds ok', async ({ request }) => {
    const res = await request.get('/api/health');
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  test('GET /api/bootstrap requires authentication', async ({ request }) => {
    const res = await request.get('/api/bootstrap');
    expect(res.status()).toBe(401);
  });

  test('POST /api/auth/login returns 200 and unlocks /api/bootstrap', async ({ request }) => {
    const login = await request.post('/api/auth/login', {
      data: { email: e2eEmail, password: e2ePassword },
    });
    expect(login.status()).toBe(200);

    const status = await request.get('/api/auth/status');
    expect(status.ok()).toBeTruthy();
    const statusBody = await status.json();
    expect(statusBody.authenticated).toBe(true);

    const bootstrap = await request.get('/api/bootstrap');
    expect(bootstrap.status()).toBe(200);
    const body = await bootstrap.json();
    expect(body.contacts).toEqual(expect.any(Array));
  });
});
