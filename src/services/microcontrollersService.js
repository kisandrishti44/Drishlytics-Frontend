import { apiClient } from './apiClient'

export const microcontrollersService = {
  listMine: () => apiClient.get('/api/me/microcontrollers'),
  create: (payload) => apiClient.post('/api/microcontrollers', payload),
  getById: (id) => apiClient.get(`/api/microcontrollers/${id}`),
  getDevices: (id, signal) => apiClient.get(`/api/microcontrollers/${id}/devices`, { signal }),
  getDashboard: (id, historyLimit = 20, signal) => apiClient.get(`/api/microcontrollers/${id}/dashboard`, { params: { historyLimit }, signal }),
  getLatestAnalysis: (id) => apiClient.get(`/api/microcontrollers/${id}/analysis/latest`),
  getBatches: (id, limit = 20, signal) => apiClient.get(`/api/microcontrollers/${id}/batches`, { params: { limit }, signal }),
}
