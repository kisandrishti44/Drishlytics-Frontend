import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { useI18n } from '../../providers/I18nProvider'
import { normalizePhone } from '../../lib/formatters'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'

function LoginPage() {
  const { login, getApiErrorMessage } = useAuth()
  const { pushToast } = useToast()
  const { t } = useI18n()
  const navigate = useNavigate()
  const [phoneNumber, setPhoneNumber] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      await login({ phoneNumber: normalizePhone(phoneNumber) })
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
      <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">{t('auth.otpContextLogin')}</p>
      <h2 className="mt-3 text-3xl font-semibold text-[var(--text-primary)]">{t('auth.signIn')}</h2>
      <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{t('auth.loginHelp')}</p>
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <Input label={t('auth.phone')} value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} placeholder="+919876543210" required />
        <Button type="submit" className="w-full" disabled={submitting}>{submitting ? t('common.loading') : t('auth.requestOtp')}</Button>
      </form>
      <p className="mt-6 text-sm text-[var(--text-muted)]">{t('auth.switchToSignup')} <Link className="font-semibold text-[var(--bg-sidebar)]" to="/signup">{t('auth.signUp')}</Link></p>
    </Card>
  )
}

export default LoginPage
