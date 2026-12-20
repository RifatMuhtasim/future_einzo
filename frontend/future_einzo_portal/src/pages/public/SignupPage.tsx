import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'

import { isNetworkError } from '../../api/errors'
import { useAuth } from '../../auth/AuthContext'
import { Button, FormError, Input } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import AuthLayout from './AuthLayout'

type Form = { full_name: string; email: string; phone: string; password: string }
type Errors = Partial<Record<keyof Form | 'contact', string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SignupPage() {
  const { slug: schoolSlug } = useTenant()
  const paths = useTenantPaths()
  const { account, signup } = useAuth()
  const { t } = useI18n()
  const [form, setForm] = useState<Form>({ full_name: '', email: '', phone: '', password: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (account && account.school.slug === schoolSlug) return <Navigate to={paths.landing(account)} replace />

  const validate = (values: Form): Errors => {
    const next: Errors = {}
    if (!values.full_name.trim()) next.full_name = t.common.required
    if (!values.email.trim() && !values.phone.trim()) next.contact = t.auth.needContact
    if (values.email.trim() && !EMAIL.test(values.email.trim())) next.email = t.auth.invalidEmail
    if (values.password.length < 8) next.password = t.auth.passwordTooShort
    return next
  }

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...form, [key]: e.target.value }
    setForm(next)
    // After the first submit, errors update as the visitor fixes them.
    if (touched) setErrors(validate(next))
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setTouched(true)
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return
    setBusy(true)
    setError(null)
    try {
      await signup({
        school: schoolSlug,
        full_name: form.full_name.trim(),
        email: form.email.trim() || undefined,
        phone: form.phone.trim() || undefined,
        password: form.password,
      })
    } catch (err) {
      setError(isNetworkError(err) ? t.common.networkError : t.auth.signupFailed)
      setBusy(false)
    }
  }

  return (
    <AuthLayout title={t.auth.signupTitle} subtitle={t.auth.signupSubtitle}>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <FormError message={error} />
        <Input label={t.auth.fullName} value={form.full_name} onChange={set('full_name')} error={errors.full_name} autoComplete="name" required autoFocus />
        <fieldset className="space-y-4">
          <legend className="sr-only">{t.auth.contactHint}</legend>
          <Input
            label={t.auth.mobile}
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={set('phone')}
            autoComplete="tel"
            error={errors.contact}
            hint={errors.contact ? undefined : t.auth.contactHint}
          />
          <Input
            label={t.auth.email}
            type="email"
            value={form.email}
            onChange={set('email')}
            autoComplete="email"
            autoCapitalize="none"
            error={errors.email}
          />
        </fieldset>
        <Input
          label={t.auth.password}
          type="password"
          value={form.password}
          onChange={set('password')}
          autoComplete="new-password"
          hint={t.auth.passwordHint}
          error={errors.password}
          required
        />
        <Button type="submit" busy={busy} block size="lg">
          {t.auth.createAccount}
        </Button>
        <p className="text-center text-sm text-ink-muted">
          {t.auth.alreadyRegistered}{' '}
          <Link to={paths.login} className="font-semibold text-accent underline-offset-4 hover:underline">
            {t.auth.signIn}
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
