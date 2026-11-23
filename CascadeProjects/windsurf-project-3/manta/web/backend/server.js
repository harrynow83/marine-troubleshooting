const http = require('http')

const PORT = process.env.PORT || 3001

const statusPayload = {
  voltage: 24,
  current: 0.5,
  temperature: 35,
  motor_state: 2,
  wifi_connected: true,
  firmware_version: '1.0.0',
  hardware_version: '1.0.0',
  last_error: 0,
}

const configPayload = {
  device: 'TV Lift',
  profile: 'default',
  voltage: 0,
  travel_time_up: 12,
  travel_time_down: 11,
  current_limit: 8,
  soft_start: true,
  soft_stop: true,
  top_limit: 0,
  bottom_limit: 0,
  timeout: 20,
}

const eventsPayload = [
  {
    timestamp: Math.floor(Date.now() / 1000),
    state: 2,
    error: 0,
    message: 'System ready',
  },
]

const server = http.createServer((req, res) => {
  const { method, url = '/' } = req
  const pathname = new URL(url, 'http://localhost').pathname

  const sendJson = (payload, statusCode = 200) => {
    res.writeHead(statusCode, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    })
    res.end(JSON.stringify(payload))
  }

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    })
    res.end()
    return
  }

  if (method === 'GET' && pathname === '/api/status') {
    sendJson(statusPayload)
    return
  }

  if (method === 'GET' && pathname === '/api/config') {
    sendJson(configPayload)
    return
  }

  if (method === 'GET' && pathname === '/api/events') {
    sendJson(eventsPayload)
    return
  }

  if (method === 'POST' && pathname === '/api/config') {
    sendJson({ status: 'ok' })
    return
  }

  if (method === 'POST' && pathname === '/api/move/up') {
    sendJson({ status: 'ok' })
    return
  }

  if (method === 'POST' && pathname === '/api/move/down') {
    sendJson({ status: 'ok' })
    return
  }

  if (method === 'POST' && pathname === '/api/stop') {
    sendJson({ status: 'ok' })
    return
  }

  if (method === 'POST' && pathname === '/api/calibrate') {
    sendJson({ status: 'ok' })
    return
  }

  if (method === 'POST' && pathname === '/api/reboot') {
    sendJson({ status: 'ok' })
    return
  }

  if (method === 'POST' && pathname === '/api/update') {
    sendJson({ status: 'ok' })
    return
  }

  sendJson({ error: 'Not found' }, 404)
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`MANTA mock API listening on http://localhost:${PORT}`)
})
