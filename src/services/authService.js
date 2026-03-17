import { apiClient } from './apiClient'

export const authService = {
  signup: (payload) => apiClient.post('/auth/signup', payload),
  login: (payload) => apiClient.post('/auth/login', payload),
  verifySignupOtp: (payload) => apiClient.post('/auth/signup/verify-otp', payload),
  verifyLoginOtp: (payload) => apiClient.post('/auth/login/verify-otp', payload),
  resendSignupOtp: (payload) => apiClient.post('/auth/signup/resend-otp', payload),
  resendLoginOtp: (payload) => apiClient.post('/auth/login/resend-otp', payload),
  me: () => apiClient.get('/api/me'),
  myMicrocontrollers: () => apiClient.get('/api/me/microcontrollers'),
}
