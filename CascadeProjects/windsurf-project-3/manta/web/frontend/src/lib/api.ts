import { API_ENDPOINTS, type Status, type Config, type Event } from '@manta/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

const MOCK_STATUS_PAYLOAD = {
  voltage: 24,
  current: 0.5,
  temperature: 35,
  motor_state: 2,
  wifi_connected: true,
  firmware_version: '1.0.0',
  hardware_version: '1.0.0',
  last_error: 0,
}

const MOCK_CONFIG_PAYLOAD = {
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

const MOCK_EVENTS_PAYLOAD = [
  {
    timestamp: Math.floor(Date.now() / 1000),
    state: 2,
    error: 0,
    message: 'System ready',
  },
]

export function normalizeStatus(payload: Record<string, unknown>): Status {
  return {
    voltage: Number(payload.voltage ?? 0),
    current: Number(payload.current ?? 0),
    temperature: Number(payload.temperature ?? 0),
    motorState: Number(payload.motorState ?? payload.motor_state ?? 2),
    wifiConnected: Boolean(payload.wifiConnected ?? payload.wifi_connected ?? true),
    firmwareVersion: String(payload.firmwareVersion ?? payload.firmware_version ?? '1.0.0'),
    hardwareVersion: String(payload.hardwareVersion ?? payload.hardware_version ?? '1.0.0'),
    lastError: Number(payload.lastError ?? payload.last_error ?? 0),
  }
}

export function normalizeConfig(payload: Record<string, unknown>): Config {
  return {
    device: String(payload.device ?? 'MANTA Motion'),
    profile: String(payload.profile ?? 'default'),
    voltage: Number(payload.voltage ?? 0),
    travelTimeUp: Number(payload.travelTimeUp ?? payload.travel_time_up ?? 0),
    travelTimeDown: Number(payload.travelTimeDown ?? payload.travel_time_down ?? 0),
    currentLimit: Number(payload.currentLimit ?? payload.current_limit ?? 0),
    softStart: Boolean(payload.softStart ?? payload.soft_start ?? false),
    softStop: Boolean(payload.softStop ?? payload.soft_stop ?? false),
    topLimit: Number(payload.topLimit ?? payload.top_limit ?? 0),
    bottomLimit: Number(payload.bottomLimit ?? payload.bottom_limit ?? 0),
    timeout: Number(payload.timeout ?? 20),
  }
}

function normalizeEvent(payload: Record<string, unknown>): Event {
  return {
    timestamp: Number(payload.timestamp ?? Math.floor(Date.now() / 1000)),
    state: Number(payload.state ?? payload.motor_state ?? 2),
    error: Number(payload.error ?? payload.last_error ?? 0),
    message: String(payload.message ?? 'No event'),
  }
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  private shouldUseMockData() {
    return import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_API !== 'false'
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`)
      }

      const payload = await response.json()
      return this.normalizePayload<T>(endpoint, payload)
    } catch (error) {
      if (this.shouldUseMockData()) {
        return this.getMockPayload<T>(endpoint)
      }

      throw error
    }
  }

  private normalizePayload<T>(endpoint: string, payload: unknown): T {
    if (endpoint === API_ENDPOINTS.STATUS) {
      return normalizeStatus(payload as Record<string, unknown>) as T
    }

    if (endpoint === API_ENDPOINTS.CONFIG) {
      return normalizeConfig(payload as Record<string, unknown>) as T
    }

    if (endpoint === API_ENDPOINTS.EVENTS || endpoint.startsWith(`${API_ENDPOINTS.EVENTS}?`)) {
      const events = Array.isArray(payload) ? payload : []
      return events.map((event) => normalizeEvent(event as Record<string, unknown>)) as T
    }

    return payload as T
  }

  private getMockPayload<T>(endpoint: string): T {
    if (endpoint === API_ENDPOINTS.STATUS) {
      return normalizeStatus(MOCK_STATUS_PAYLOAD) as T
    }

    if (endpoint === API_ENDPOINTS.CONFIG) {
      return normalizeConfig(MOCK_CONFIG_PAYLOAD) as T
    }

    if (endpoint === API_ENDPOINTS.EVENTS || endpoint.startsWith(`${API_ENDPOINTS.EVENTS}?`)) {
      return MOCK_EVENTS_PAYLOAD as T
    }

    return { status: 'ok' } as T
  }

  async getStatus(): Promise<Status> {
    return this.request<Status>(API_ENDPOINTS.STATUS)
  }

  async getConfig(): Promise<Config> {
    return this.request<Config>(API_ENDPOINTS.CONFIG)
  }

  async updateConfig(config: Config): Promise<{ status: string }> {
    return this.request(API_ENDPOINTS.CONFIG, {
      method: 'POST',
      body: JSON.stringify(config),
    })
  }

  async moveUp(): Promise<{ status: string }> {
    return this.request(API_ENDPOINTS.MOVE_UP, {
      method: 'POST',
    })
  }

  async moveDown(): Promise<{ status: string }> {
    return this.request(API_ENDPOINTS.MOVE_DOWN, {
      method: 'POST',
    })
  }

  async stop(): Promise<{ status: string }> {
    return this.request(API_ENDPOINTS.STOP, {
      method: 'POST',
    })
  }

  async calibrate(): Promise<{ status: string }> {
    return this.request(API_ENDPOINTS.CALIBRATE, {
      method: 'POST',
    })
  }

  async getEvents(limit: number = 10): Promise<Event[]> {
    return this.request<Event[]>(`${API_ENDPOINTS.EVENTS}?limit=${limit}`)
  }

  async reboot(): Promise<{ status: string }> {
    return this.request(API_ENDPOINTS.REBOOT, {
      method: 'POST',
    })
  }

  async update(): Promise<{ status: string }> {
    return this.request(API_ENDPOINTS.UPDATE, {
      method: 'POST',
    })
  }
}

export const apiClient = new ApiClient()
