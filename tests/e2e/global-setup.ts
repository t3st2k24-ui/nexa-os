import http from 'node:http';
import { e2eEmail, e2eName, e2ePassword } from './helpers/auth';

type ApiResult = {
  status: number;
  body: unknown;
};

function apiRequest(method: string, path: string, data?: unknown): Promise<ApiResult> {
  const url = new URL(path, process.env.NEXA_E2E_API_URL || 'http://127.0.0.1:4181');
  return new Promise((resolve, reject) => {
    const body = data ? JSON.stringify(data) : undefined;
    const req = http.request(
      url,
      {
        method,
        headers: body
          ? {
              'Content-Type': 'application/json',
              'Content-Length': String(Buffer.byteLength(body)),
            }
          : {},
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          let parsed: unknown;
          try {
            parsed = raw ? JSON.parse(raw) : null;
          } catch {
            parsed = raw;
          }
          resolve({ status: res.statusCode || 0, body: parsed });
        });
      },
    );
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

export default async function globalSetup() {
  const status = await apiRequest('GET', '/api/auth/status');
  if (status.status !== 200) {
    throw new Error(`E2E backend /api/auth/status returned HTTP ${status.status}`);
  }

  const current = status.body as { initialized?: boolean };
  if (!current.initialized) {
    const setup = await apiRequest('POST', '/api/auth/setup', {
      name: e2eName,
      email: e2eEmail,
      password: e2ePassword,
      companyProfile: {
        companyName: 'E2E Company',
        segment: 'Automated tests',
      },
    });
    if (setup.status !== 200) {
      throw new Error(`E2E account setup returned HTTP ${setup.status}: ${JSON.stringify(setup.body)}`);
    }
  }
}
