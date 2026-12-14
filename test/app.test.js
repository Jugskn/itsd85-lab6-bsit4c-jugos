import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { app, add } from '../src/app.js';

let server;
let base;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

test('add() returns the sum of two numbers', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1, 1), 0);
});

test('GET /health returns status ok and a version', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, 'ok');
  assert.equal(typeof body.version, 'string');
});

test('GET /api/add sums valid input and rejects invalid input', async () => {
  const ok = await fetch(`${base}/api/add?a=2&b=3.5`);
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).sum, 5.5);

  const bad = await fetch(`${base}/api/add?a=abc&b=1`);
  assert.equal(bad.status, 400);
  const missing = await fetch(`${base}/api/add?a=1`);
  assert.equal(missing.status, 400);
});
