import { useEffect, useState } from 'react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Select from '../ui/Select'

function DeviceForm({ controllerOptions, selectedControllerId, deviceTypes, onCreate, onProvisionDefaults, busy }) {
  const [form, setForm] = useState({
    microcontrollerId: selectedControllerId || '',
    name: '',
    sensorKey: '',
    location: '',
    deviceTypeId: '',
  })

  useEffect(() => {
    setForm((current) => ({ ...current, microcontrollerId: selectedControllerId || '' }))
  }, [selectedControllerId])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onCreate({
      ...form,
      microcontrollerId: Number(form.microcontrollerId),
      deviceTypeId: Number(form.deviceTypeId),
    })
    setForm((current) => ({ ...current, name: '', sensorKey: '', location: '', deviceTypeId: '' }))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Default sensor pack</h3>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Provision the backend-defined default sensor keys required for dashboard telemetry and LLM analysis.</p>
        <div className="mt-5 space-y-3">
          <Select
            label="Microcontroller"
            name="microcontrollerId"
            value={form.microcontrollerId}
            onChange={handleChange}
            options={[{ value: '', label: 'Select controller' }, ...controllerOptions]}
          />
          <Button onClick={() => onProvisionDefaults(Number(form.microcontrollerId))} disabled={!form.microcontrollerId || busy}>Provision default sensors</Button>
        </div>
      </Card>
      <Card>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Create manual device</h3>
        <form className="mt-5 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <Select
            label="Microcontroller"
            name="microcontrollerId"
            value={form.microcontrollerId}
            onChange={handleChange}
            options={[{ value: '', label: 'Select controller' }, ...controllerOptions]}
          />
          <Select
            label="Device type"
            name="deviceTypeId"
            value={form.deviceTypeId}
            onChange={handleChange}
            options={[{ value: '', label: 'Select type' }, ...deviceTypes.map((type) => ({ value: type.id, label: `${type.name} (${type.unit || '--'})` }))]}
          />
          <Input label="Device name" name="name" value={form.name} onChange={handleChange} required />
          <Input label="Sensor key" name="sensorKey" value={form.sensorKey} onChange={handleChange} required />
          <Input label="Location" name="location" value={form.location} onChange={handleChange} className="md:col-span-2" required />
          <div className="md:col-span-2"><Button type="submit" disabled={busy}>Add manual device</Button></div>
        </form>
      </Card>
    </div>
  )
}

export default DeviceForm
