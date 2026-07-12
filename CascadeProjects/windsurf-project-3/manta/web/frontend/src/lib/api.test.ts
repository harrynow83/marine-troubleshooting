import { describe, expect, it } from 'vitest'
import { normalizeConfig, normalizeStatus } from './api'

describe('API normalization', () => {
  it('maps snake_case status payloads to the frontend status shape', () => {
    const normalized = normalizeStatus({
      voltage: 24,
      current: 0.5,
      temperature: 35,
      motor_state: 2,
      wifi_connected: true,
      firmware_version: '1.0.0',
      hardware_version: '1.0.0',
      last_error: 0,
    })

    expect(normalized).toMatchObject({
      voltage: 24,
      current: 0.5,
      temperature: 35,
      motorState: 2,
      wifiConnected: true,
      firmwareVersion: '1.0.0',
      hardwareVersion: '1.0.0',
      lastError: 0,
    })
  })

  it('maps snake_case config payloads to the frontend config shape', () => {
    const normalized = normalizeConfig({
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
    })

    expect(normalized).toMatchObject({
      device: 'TV Lift',
      profile: 'default',
      voltage: 0,
      travelTimeUp: 12,
      travelTimeDown: 11,
      currentLimit: 8,
      softStart: true,
      softStop: true,
      topLimit: 0,
      bottomLimit: 0,
      timeout: 20,
    })
  })
})
