Local Mock API for MANTA

This directory contains a lightweight mock API to support local frontend development.

Usage

Start the mock API server:

```bash
cd web/backend
pnpm dev
```

Endpoints

- GET /api/status — Returns the current device status (snake_case JSON)
- GET /api/config — Returns the current configuration (snake_case JSON)
- GET /api/events — Returns recent events
- POST /api/config — Accepts JSON to update configuration (returns { status: 'ok' })
- POST /api/move/up — Move motor up
- POST /api/move/down — Move motor down
- POST /api/stop — Stop motor
- POST /api/calibrate — Run calibration
- POST /api/reboot — Reboot controller
- POST /api/update — Trigger OTA update

Notes

- The server is intentionally minimal and suitable for local development and CI smoke checks.
- The frontend proxies `/api/*` requests to this server during local dev using Vite's proxy configuration.
