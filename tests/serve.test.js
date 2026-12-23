import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

async function waitForServer(port) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/`);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  throw new Error('Server did not start');
}

test('static server serves safe source and rejects unsupported methods', async (context) => {
  const port = 43127;
  const child = spawn(process.execPath, ['scripts/serve.js'], {
    env: { ...process.env, PORT: String(port) },
    stdio: 'ignore'
  });
  context.after(() => child.kill());

  await waitForServer(port);
  const page = await fetch(`http://127.0.0.1:${port}/index.html`);
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-security-policy') ?? '', /frame-ancestors 'none'/);
  assert.equal(page.headers.get('x-content-type-options'), 'nosniff');

  const traversal = await fetch(`http://127.0.0.1:${port}/..%5cpackage.json`);
  assert.equal(traversal.status, 400);

  const method = await fetch(`http://127.0.0.1:${port}/index.html`, { method: 'POST' });
  assert.equal(method.status, 405);
});
