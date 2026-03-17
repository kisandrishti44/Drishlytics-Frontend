import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8002'

let unauthorizedHandler = null

export const apiClient = axios.create({
  baseURL,
  timeout: 20000,
})

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler
}

export function setAuthToken(token) {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete apiClient.defaults.headers.common.Authorization
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status

    if (status === 401 && unauthorizedHandler) {
      unauthorizedHandler(error)
    }

    return Promise.reject(error)
  },
)

export function getApiErrorMessage(error, fallback = 'Request failed.') {
  return error?.response?.data?.message || error?.message || fallback
}

export const API_BASE_URL = baseURL
