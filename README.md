# ITSD 85 CI/CD Lab

Minimal Node.js + Express app for demonstrating an automated build, test and deployment pipeline (Laboratory 6).

## Routes
| Route | Description |
|---|---|
| `GET /` | Homepage showing the deployed version |
| `GET /health` | `{ "status": "ok", "version": "..." }` |
| `GET /api/add?a=1&b=2` | `{ "a": 1, "b": 2, "sum": 3 }`; HTTP 400 on invalid input |

## Local development
```powershell
npm ci
npm test
npm run lint
npm start            # http://localhost:8080
$env:APP_VERSION="1.0.0"; $env:PORT=3000; npm start
```
`APP_VERSION` defaults to `dev`; `PORT` defaults to `8080`.

## Docker
```powershell
docker build --build-arg APP_VERSION=1.0.0 -t itsd85-cicd-lab:1.0.0 .
docker run -d -p 8080:8080 -e APP_VERSION=1.0.0 itsd85-cicd-lab:1.0.0

# Compose (tags the image with the version, useful for rollback)
$env:APP_VERSION="1.0.0"; docker compose up -d --build
```
Rollback: re-run a previously built tag, e.g. `$env:APP_VERSION="1.0.0"; docker compose up -d`.

## Demo tip
The page heading is the single `<h1>` in `homePage()` in `src/app.js`.
