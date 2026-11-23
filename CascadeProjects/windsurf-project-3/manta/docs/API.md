# MANTA Motion API Documentation

## Base URL

```
http://<device-ip>/
```

## Authentication

Currently no authentication required (local network only).

## Endpoints

### GET /api/status

Get current device status.

**Response:**
```json
{
  "voltage": 24.0,
  "current": 0.5,
  "temperature": 35.0,
  "motor_state": 2,
  "wifi_connected": true,
  "firmware_version": "1.0.0",
  "hardware_version": "1.0.0",
  "last_error": 0
}
```

**Motor State Values:**
- 0: Boot
- 1: Init
- 2: Ready
- 3: MovingUp
- 4: MovingDown
- 5: Stopped
- 6: Error
- 7: SafeMode
- 8: OTA

**Error Codes:**
- 0: None
- 1: Overcurrent
- 2: Overtemperature
- 3: Timeout
- 4: LimitSwitchError
- 5: HardwareError
- 6: StorageError
- 7: NetworkError
- 8: ConfigError

---

### GET /api/config

Get current configuration.

**Response:**
```json
{
  "device": "TV Lift",
  "profile": "default",
  "voltage": 0,
  "travel_time_up": 12,
  "travel_time_down": 11,
  "current_limit": 8.0,
  "soft_start": true,
  "soft_stop": true,
  "top_limit": 0,
  "bottom_limit": 0,
  "timeout": 20
}
```

**Voltage Values:**
- 0: Auto
- 1: 12V
- 2: 24V

**Limit Switch Values:**
- 0: NC (Normally Closed)
- 1: NO (Normally Open)

---

### POST /api/config

Update configuration.

**Request Body:**
```json
{
  "device": "TV Lift",
  "profile": "default",
  "voltage": "auto",
  "travel_time_up": 12,
  "travel_time_down": 11,
  "current_limit": 8.0,
  "soft_start": true,
  "soft_stop": true,
  "top_limit": "NC",
  "bottom_limit": "NC",
  "timeout": 20
}
```

**Response:**
```json
{
  "status": "ok"
}
```

---

### POST /api/move/up

Move motor up.

**Response:**
```json
{
  "status": "ok"
}
```

---

### POST /api/move/down

Move motor down.

**Response:**
```json
{
  "status": "ok"
}
```

---

### POST /api/stop

Stop motor immediately.

**Response:**
```json
{
  "status": "ok"
}
```

---

### POST /api/calibrate

Run automatic calibration.

**Response:**
```json
{
  "status": "ok"
}
```

---

### GET /api/events

Get event history.

**Query Parameters:**
- `limit` (optional, default: 10) - Number of events to return

**Response:**
```json
[
  {
    "timestamp": 1234567890,
    "state": 2,
    "error": 0,
    "message": "Motor started"
  }
]
```

---

### POST /api/reboot

Reboot the controller.

**Response:**
```json
{
  "status": "ok"
}
```

---

### POST /api/update

Trigger OTA firmware update.

**Response:**
```json
{
  "status": "ok"
}
```

## Error Responses

All endpoints may return error responses:

```json
{
  "error": "Error message description"
}
```

## CORS

The API supports CORS for cross-origin requests from the web interface.

## Local Mock Backend

For local frontend development the repository includes a lightweight mock API server that implements the documented routes. Start it from the project root:

```bash
# Start both the mock API backend and the frontend together
pnpm dev:web
```

Alternatively start the backend only:

```bash
cd web/backend
pnpm dev
```

When running locally the frontend proxies `/api/*` to the mock backend on port `3001` so the UI functions without a physical device.
## WebSocket

WebSocket endpoint available at `ws://<device-ip>/ws` for real-time status updates.

## Rate Limiting

Currently no rate limiting implemented (local network only).

## Future Enhancements

- Authentication
- Rate limiting
- WebSocket authentication
- SSL/TLS support
- Remote cloud API
