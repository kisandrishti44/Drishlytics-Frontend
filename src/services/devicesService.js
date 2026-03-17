import { apiClient } from './apiClient'

export const devicesService = {
  list: (microcontrollerId) => apiClient.get('/api/devices', { params: microcontrollerId ? { microcontrollerId } : {} }),
  create: (payload) => apiClient.post('/api/devices', payload),
  listDeviceTypes: () => apiClient.get('/api/device-types'),
  provisionDefaults: (microcontrollerId) => apiClient.post(`/api/microcontrollers/${microcontrollerId}/devices/default-sensors`),
}
