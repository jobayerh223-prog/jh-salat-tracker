const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./server');

let server;
let baseUrl;

test.before(async () => {
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('serves index.html at /', async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.match(text, /JH Salat Tracker/);
});

test('serves subpages and brand stylesheet under /pages', async () => {
  for (const p of ['/pages/sura.html', '/pages/dua.html', '/pages/words.html', '/pages/brand.css']) {
    const res = await fetch(`${baseUrl}${p}`);
    assert.equal(res.status, 200, `Expected 200 for ${p}`);
  }
});

test('serves APK download with Android package MIME type', async () => {
  const res = await fetch(`${baseUrl}/JH-Salat-Tracker.apk`, { method: 'HEAD' });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') || '', /application\/vnd\.android\.package-archive/);
});

test('does not expose server source or package metadata', async () => {
  for (const p of ['/server.js', '/package.json', '/server.test.js']) {
    const res = await fetch(`${baseUrl}${p}`);
    assert.equal(res.status, 404, `Expected 404 for ${p}`);
  }
});
