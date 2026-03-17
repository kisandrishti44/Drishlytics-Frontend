import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { useI18n } from '../../providers/I18nProvider'
import { normalizePhone } from '../../lib/formatters'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'

function SignupPage() {
  const { signup, getApiErrorMessage } = useAuth()
  const { pushToast } = useToast()
  const { t } = useI18n()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phoneNumber: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      await signup({ ...form, phoneNumber: normalizePhone(form.phoneNumber) })
      pushToast({ tone: 'success', title: t('auth.otpSent') })
      navigate('/verify-otp')
    } catch (error) {
      pushToast({ tone: 'danger', title: getApiErrorMessage(error, t('feedback.generalError')) })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="w-full">
      <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">{t('auth.otpContextSignup')}</p>
      <h2 className="mt-3 text-3xl font-semibold text-[var(--text-primary)]">{t('auth.signUp')}</h2>
      <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{t('auth.signupHelp')}</p>
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <Input label={t('auth.fullName')} name="name" value={form.name} onChange={handleChange} required />
        <Input label={t('auth.email')} type="email" name="email" value={form.email} onChange={handleChange} required />
        <Input label={t('auth.phone')} name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="+919876543210" required />
        <Button type="submit" className="w-full" disabled={submitting}>{submitting ? t('common.loading') : t('auth.requestOtp')}</Button>
      </form>
      <p className="mt-6 text-sm text-[var(--text-muted)]">{t('auth.switchToLogin')} <Link className="font-semibold text-[var(--bg-sidebar)]" to="/login">{t('auth.signIn')}</Link></p>
    </Card>
  )
}

export default SignupPage
