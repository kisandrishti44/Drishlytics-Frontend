import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { microcontrollersService } from '../services/microcontrollersService'

const DashboardContext = createContext(null)

export function DashboardProvider({ children }) {
  const [microcontrollers, setMicrocontrollers] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [dashboardById, setDashboardById] = useState({})
  const [devicesById, setDevicesById] = useState({})
  const [batchesById, setBatchesById] = useState({})
  const dashboardRequestsRef = useRef(new Map())
  const deviceRequestsRef = useRef(new Map())
  const batchRequestsRef = useRef(new Map())

  const cancelInFlight = useCallback((requestsRef, key) => {
    const controller = requestsRef.current.get(key)
    if (controller) {
      controller.abort()
      requestsRef.current.delete(key)
    }
  }, [])

  const loadMicrocontrollers = useCallback(async () => {
    const response = await microcontrollersService.listMine()
    const items = response.data || []
    setMicrocontrollers(items)
    setSelectedId((current) => current ?? items[0]?.id ?? null)
    return items
  }, [])

  const selectMicrocontroller = useCallback((id) => {
    setSelectedId(id ? Number(id) : null)
  }, [])

  const refreshDashboard = useCallback(async (microcontrollerId, historyLimit = 20) => {
    const requestKey = `${microcontrollerId}:${historyLimit}`
    cancelInFlight(dashboardRequestsRef, requestKey)
    const controller = new AbortController()
    dashboardRequestsRef.current.set(requestKey, controller)

    try {
      const response = await microcontrollersService.getDashboard(microcontrollerId, historyLimit, controller.signal)
      setDashboardById((current) => ({ ...current, [microcontrollerId]: response.data }))
      return response.data
    } finally {
      if (dashboardRequestsRef.current.get(requestKey) === controller) {
        dashboardRequestsRef.current.delete(requestKey)
      }
    }
  }, [cancelInFlight])

  const refreshDevices = useCallback(async (microcontrollerId) => {
    cancelInFlight(deviceRequestsRef, microcontrollerId)
    const controller = new AbortController()
    deviceRequestsRef.current.set(microcontrollerId, controller)

    try {
      const response = await microcontrollersService.getDevices(microcontrollerId, controller.signal)
      setDevicesById((current) => ({ ...current, [microcontrollerId]: response.data }))
      return response.data
    } finally {
      if (deviceRequestsRef.current.get(microcontrollerId) === controller) {
        deviceRequestsRef.current.delete(microcontrollerId)
      }
    }
  }, [cancelInFlight])

  const refreshBatches = useCallback(async (microcontrollerId, limit = 20) => {
    const requestKey = `${microcontrollerId}:${limit}`
    cancelInFlight(batchRequestsRef, requestKey)
    const controller = new AbortController()
    batchRequestsRef.current.set(requestKey, controller)

    try {
      const response = await microcontrollersService.getBatches(microcontrollerId, limit, controller.signal)
      setBatchesById((current) => ({ ...current, [microcontrollerId]: response.data }))
      return response.data
    } finally {
      if (batchRequestsRef.current.get(requestKey) === controller) {
        batchRequestsRef.current.delete(requestKey)
      }
    }
  }, [cancelInFlight])

  const mergeLiveDashboard = useCallback((microcontrollerId, patch) => {
    setDashboardById((current) => ({
      ...current,
      [microcontrollerId]: {
        ...current[microcontrollerId],
        ...patch,
      },
    }))
  }, [])

  const value = useMemo(() => ({
    microcontrollers,
    selectedId,
    selectedMicrocontroller: microcontrollers.find((item) => item.id === selectedId) ?? null,
    dashboardById,
    devicesById,
    batchesById,
    loadMicrocontrollers,
    selectMicrocontroller,
    refreshDashboard,
    refreshDevices,
    refreshBatches,
    setMicrocontrollers,
    mergeLiveDashboard,
  }), [batchesById, dashboardById, devicesById, loadMicrocontrollers, mergeLiveDashboard, microcontrollers, refreshBatches, refreshDashboard, refreshDevices, selectedId, selectMicrocontroller])

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}

export function useDashboardContext() {
  const context = useContext(DashboardContext)

  if (!context) {
    throw new Error('useDashboardContext must be used within DashboardProvider')
  }

  return context
}
