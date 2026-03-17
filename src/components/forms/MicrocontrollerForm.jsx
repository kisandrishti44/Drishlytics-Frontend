import { useState } from 'react'
import { useI18n } from '../../providers/I18nProvider'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Input from '../ui/Input'

const initialState = {
  name: '',
  serialNumber: '',
  crop: '',
  soilType: '',
  location: '',
}

function MicrocontrollerForm({ onSubmit, submitting = false }) {
  const { t } = useI18n()
  const [form, setForm] = useState(initialState)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onSubmit(form)
    setForm(initialState)
  }

  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-[var(--text-primary)]">{t('controllers.provisionTitle')}</h3>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{t('controllers.provisionCopy')}</p>
      </div>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <Input label={t('controllers.name')} name="name" value={form.name} onChange={handleChange} required />
        <Input label={t('controllers.serialNumber')} name="serialNumber" value={form.serialNumber} onChange={handleChange} required />
        <Input label={t('common.crop')} name="crop" value={form.crop} onChange={handleChange} required />
        <Input label={t('common.soilType')} name="soilType" value={form.soilType} onChange={handleChange} required />
        <Input label={t('common.location')} name="location" value={form.location} onChange={handleChange} hint={t('controllers.locationHint')} className="md:col-span-2" required />
        <div className="md:col-span-2">
          <Button type="submit" disabled={submitting}>{submitting ? t('common.loading') : t('controllers.addController')}</Button>
        </div>
      </form>
    </Card>
  )
}

export default MicrocontrollerForm
