import { useEffect, useMemo, useState } from 'react'
import DeviceForm from '../../components/forms/DeviceForm'
import Card from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'
import { useDashboard } from '../../hooks/useDashboard'
import { useToast } from '../../hooks/useToast'
import { useI18n } from '../../providers/I18nProvider'
import { devicesService } from '../../services/devicesService'

function DeviceManagementPage() {
  const { t } = useI18n()
  const { pushToast } = useToast()
  const { microcontrollers, selectedId, devicesById, loadMicrocontrollers, refreshDevices } = useDashboard()
  const [deviceTypes, setDeviceTypes] = useState([])
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    loadMicrocontrollers()
    devicesService.listDeviceTypes().then((response) => setDeviceTypes(response.data || []))
  }, [loadMicrocontrollers])

  useEffect(() => {
    if (selectedId) {
      refreshDevices(selectedId)
    }
  }, [refreshDevices, selectedId])

  const controllerOptions = useMemo(() => microcontrollers.map((controller) => ({ value: controller.id, label: controller.name })), [microcontrollers])
  const currentDevices = devicesById[selectedId] || []

  const handleCreate = async (payload) => {
    setBusy(true)
    try {
      await devicesService.create(payload)
      await refreshDevices(payload.microcontrollerId)
      pushToast({ tone: 'success', title: t('devices.manualCreated') })
    } catch (error) {
      pushToast({ tone: 'danger', title: error?.response?.data?.message || t('feedback.generalError') })
    } finally {
      setBusy(false)
    }
  }

  const handleProvisionDefaults = async (microcontrollerId) => {
    setBusy(true)
    try {
      await devicesService.provisionDefaults(microcontrollerId)
      await refreshDevices(microcontrollerId)
      pushToast({ tone: 'success', title: t('devices.defaultSensorsReady') })
    } catch (error) {
      pushToast({ tone: 'danger', title: error?.response?.data?.message || t('feedback.generalError') })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">{t('devices.title')}</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{t('devices.subtitle')}</p>
      </div>
      <DeviceForm controllerOptions={controllerOptions} selectedControllerId={selectedId} deviceTypes={deviceTypes} onCreate={handleCreate} onProvisionDefaults={handleProvisionDefaults} busy={busy} />
      {currentDevices.length ? (
        <Card>
          <h3 className="text-xl font-semibold text-[var(--text-primary)]">{t('common.devices')}</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {currentDevices.map((device) => (
              <div key={device.id} className="rounded-2xl border border-[var(--border-soft)] bg-[#fafcf9] p-4">
                <p className="font-semibold text-[var(--text-primary)]">{device.name}</p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{device.sensorKey}</p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{device.location}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{device.deviceType?.name} · {device.deviceType?.unit || '--'}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <EmptyState title={t('devices.noDevices')} description={t('devices.subtitle')} />
      )}
    </div>
  )
}

export default DeviceManagementPage
