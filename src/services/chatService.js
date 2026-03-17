import { apiClient } from './apiClient'

function buildMessageFormData(payload) {
  const formData = new FormData()
  formData.append('query', payload.query)

  if (payload.image) {
    formData.append('image', payload.image)
  }

  return formData
}

export const chatService = {
  createSession: (payload) => apiClient.post('/api/chats', payload),
  listSessions: () => apiClient.get('/api/chats'),
  getSession: (sessionId) => apiClient.get(`/api/chats/${sessionId}`),
  deleteSession: (sessionId) => apiClient.delete(`/api/chats/${sessionId}`),
  getMessages: (sessionId) => apiClient.get(`/api/chats/${sessionId}/messages`),
  sendSessionMessage: (sessionId, payload) => apiClient.post(`/api/chats/${sessionId}/messages`, buildMessageFormData(payload), {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  chatAdhoc: (payload) => apiClient.post('/api/ai/chat', buildMessageFormData(payload), {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getMessageImageUrl: (messageId) => `${apiClient.defaults.baseURL}/api/chats/messages/${messageId}/image`,
}
