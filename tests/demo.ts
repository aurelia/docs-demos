import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { createServer, type AddressInfo } from 'node:net';
import path from 'node:path';
import { test as base, expect } from '@playwright/test';

export { expect };

const root = path.resolve(import.meta.dirname, '..');
const viteFolder = path.dirname(createRequire(import.meta.url).resolve('vite/package.json'));

const freePort = () => new Promise<number>((resolve, reject) => {
  const server = createServer().once('error', reject);
  server.listen(0, '127.0.0.1', () => {
    const { port } = server.address() as AddressInfo;
    server.close(() => resolve(port));
  });
});

/**
 * Starts the demo that belongs to the test file and opens it: `tests/router/redirect.spec.ts` tests `examples/router/redirect`.
 * The test fails if the demo writes a warning or an error to the console. If a message belongs to the demo, allow it:
 * `test.use({ allow: /AUR3271/ })`.
 */
export const test = base.extend<{ allow: RegExp | undefined }>({
  allow: [undefined, { option: true }],

  baseURL: async ({}, use, info) => {
    const demo = path.relative(path.join(root, 'tests'), info.file).replace(/\.spec\.ts$/, '');
    const port = await freePort();
    const vite = spawn(
      process.execPath,
      [path.join(viteFolder, 'bin/vite.js'), '--port', String(port), '--strictPort', '--host', '127.0.0.1'],
      { cwd: path.join(root, 'examples', demo), env: { ...process.env, FORCE_COLOR: '0' } },
    );
    let output = '';
    await new Promise<void>((resolve, reject) => {
      const read = (data: Buffer) => { output += data; if (output.includes('ready in')) resolve(); };
      vite.stdout.on('data', read);
      vite.stderr.on('data', read);
      vite.once('exit', () => reject(new Error(`Vite stopped: ${output}`)));
    });
    await use(`http://127.0.0.1:${port}`);
    vite.removeAllListeners('exit');
    await new Promise(resolve => { vite.once('exit', resolve); vite.kill(); });
  },

  page: async ({ page, allow }, use) => {
    // On its first start, Vite prepares the packages, reloads the page, and may write errors of its own. So this visit doesn't count.
    await page.goto('/', { waitUntil: 'networkidle' });

    const messages: string[] = [];
    page.on('pageerror', error => messages.push(`uncaught: ${error.message}`));
    page.on('console', message => {
      if (message.type() === 'error' || message.type() === 'warning') messages.push(`${message.type()}: ${message.text()}`);
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    await use(page);
    expect(messages.filter(message => !allow?.test(message))).toEqual([]);
  },
});
