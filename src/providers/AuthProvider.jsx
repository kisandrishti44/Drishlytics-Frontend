import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'
import { getApiErrorMessage, setAuthToken, setUnauthorizedHandler } from '../services/apiClient'

const AuthContext = createContext(null)
const tokenKey = 'drishlytics.token'
const otpKey = 'drishlytics.otpContext'

function loadOtpContext() {
  try {
    return JSON.parse(sessionStorage.getItem(otpKey))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey))
  const [user, setUser] = useState(null)
  const [initializing, setInitializing] = useState(Boolean(localStorage.getItem(tokenKey)))
  const [otpContext, setOtpContextState] = useState(() => loadOtpContext())

  const persistToken = useCallback((nextToken) => {
    setToken(nextToken)
    if (nextToken) {
      localStorage.setItem(tokenKey, nextToken)
      setAuthToken(nextToken)
    } else {
      localStorage.removeItem(tokenKey)
      setAuthToken(null)
    }
  }, [])

  const setOtpContext = useCallback((contextValue) => {
    setOtpContextState(contextValue)
    if (contextValue) {
      sessionStorage.setItem(otpKey, JSON.stringify(contextValue))
    } else {
      sessionStorage.removeItem(otpKey)
    }
  }, [])

  const clearAuth = useCallback(() => {
    persistToken(null)
    setUser(null)
    setOtpContext(null)
  }, [persistToken, setOtpContext])

  const hydrateUser = useCallback(async (tokenOverride) => {
    const activeToken = tokenOverride ?? token

    if (!activeToken) {
      setInitializing(false)
      return null
    }

    try {
      setInitializing(true)
      setAuthToken(activeToken)
      const response = await authService.me()
      setUser(response.data)
      return response.data
    } catch {
      clearAuth()
      return null
    } finally {
      setInitializing(false)
    }
  }, [clearAuth, token])

  useEffect(() => {
    setUnauthorizedHandler(() => clearAuth())
    if (token) {
      setAuthToken(token)
      hydrateUser(token)
    } else {
      setInitializing(false)
    }
  }, [clearAuth, hydrateUser, token])

  const signup = useCallback(async (payload) => {
    const response = await authService.signup(payload)
    setOtpContext({ mode: 'signup', phoneNumber: payload.phoneNumber, name: payload.name, email: payload.email })
    return response.data
  }, [setOtpContext])

  const login = useCallback(async (payload) => {
    const response = await authService.login(payload)
    setOtpContext({ mode: 'login', phoneNumber: payload.phoneNumber })
    return response.data
  }, [setOtpContext])

  const verifyOtp = useCallback(async ({ otp }) => {
    if (!otpContext) {
      throw new Error('OTP context missing.')
    }

    const payload = { phoneNumber: otpContext.phoneNumber, otp }
    const response = otpContext.mode === 'signup'
      ? await authService.verifySignupOtp(payload)
      : await authService.verifyLoginOtp(payload)

    persistToken(response.data.token)
    setOtpContext(null)
    await hydrateUser(response.data.token)
    return response.data
  }, [hydrateUser, otpContext, persistToken, setOtpContext])

  const resendOtp = useCallback(async () => {
    if (!otpContext) {
      throw new Error('OTP context missing.')
    }

    const payload = { phoneNumber: otpContext.phoneNumber }
    const response = otpContext.mode === 'signup'
      ? await authService.resendSignupOtp(payload)
      : await authService.resendLoginOtp(payload)

    return response.data
  }, [otpContext])

  const value = useMemo(() => ({
    token,
    user,
    otpContext,
    initializing,
    isAuthenticated: Boolean(token && user),
    signup,
    login,
    verifyOtp,
    resendOtp,
    hydrateUser,
    logout: clearAuth,
    setOtpContext,
    getApiErrorMessage,
  }), [clearAuth, hydrateUser, initializing, login, otpContext, resendOtp, setOtpContext, signup, token, user, verifyOtp])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }

  return context
}
