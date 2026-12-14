import express from 'express';

const VERSION = process.env.APP_VERSION || 'dev';

export function add(a, b) {
  return a + b;
}

// Strict numeric parse: rejects undefined, empty strings, and non-numbers.
function parseNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') return NaN;
  return Number(value);
}

function homePage(version) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ITSD 85 CI/CD Lab</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center;
           font-family: system-ui, sans-serif; background: #f4f6f8; color: #1f2933; }
    main { background: #fff; padding: 2.5rem 3rem; border-radius: 12px;
           box-shadow: 0 2px 12px rgba(0,0,0,.08); text-align: center; }
    h1 { margin: 0 0 .25rem; }
    .subtitle { margin: 0 0 1.5rem; color: #52606d; }
    .version { font-family: ui-monospace, monospace; background: #e4e7eb;
               padding: .15rem .5rem; border-radius: 6px; }
    .status { margin-top: 1.5rem; display: inline-flex; align-items: center; gap: .5rem; color: #52606d; }
    .dot { width: .7rem; height: .7rem; border-radius: 50%; background: #2fb344; }
  </style>
</head>
<body>
  <main>
    <!-- DEMO: edit the heading below during the CI/CD demonstration -->
    <h1>ITSD 85 - Automated Deployment Successful!</h1>
    <p class="subtitle">Automated Build, Test and Deployment</p>
    <p>Version: <span class="version">${version}</span></p>
    <div class="status"><span class="dot"></span> Application status: Running</div>
  </main>
</body>
</html>`;
}

export const app = express();

app.get('/', (req, res) => {
  res.type('html').send(homePage(VERSION));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: VERSION });
});

app.get('/api/add', (req, res) => {
  const a = parseNumber(req.query.a);
  const b = parseNumber(req.query.b);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return res.status(400).json({ error: 'Query parameters a and b must be valid numbers' });
  }
  res.json({ a, b, sum: add(a, b) });
});

export default app;
