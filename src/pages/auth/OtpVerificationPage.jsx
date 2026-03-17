import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { useI18n } from '../../providers/I18nProvider'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'

function OtpVerificationPage() {
  const { otpContext, verifyOtp, resendOtp, getApiErrorMessage } = useAuth()
  const { pushToast } = useToast()
  const { t } = useI18n()
  const navigate = useNavigate()
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)

  if (!otpContext) {
    return <Navigate to="/login" replace />
  }

  const handleVerify = async (event) => {
    event.preventDefault()
    setLoading(true)

    try {
      await verifyOtp({ otp })
      pushToast({ tone: 'success', title: otpContext.mode === 'signup' ? t('auth.signupSuccess') : t('auth.loginSuccess') })
      navigate('/dashboard', { replace: true })
    } catch (error) {
      pushToast({ tone: 'danger', title: getApiErrorMessage(error, t('feedback.generalError')) })
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    try {
      await resendOtp()
      pushToast({ tone: 'success', title: t('auth.otpResent') })
    } catch (error) {
      pushToast({ tone: 'danger', title: getApiErrorMessage(error, t('feedback.generalError')) })
    }
  }

  return (
    <Card className="w-full">
      <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">{otpContext.phoneNumber}</p>
      <h2 className="mt-3 text-3xl font-semibold text-[var(--text-primary)]">{t('auth.verifyOtp')}</h2>
      <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{t('auth.otpHelp')}</p>
      <form className="mt-8 space-y-4" onSubmit={handleVerify}>
        <Input label={t('auth.otpCode')} value={otp} onChange={(event) => setOtp(event.target.value)} maxLength={6} required />
        <Button type="submit" className="w-full" disabled={loading}>{loading ? t('common.loading') : t('auth.verifyOtp')}</Button>
      </form>
      <button className="mt-4 text-sm font-semibold text-[var(--bg-sidebar)]" onClick={handleResend}>{t('auth.resendOtp')}</button>
    </Card>
  )
}

export default OtpVerificationPage
