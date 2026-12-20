import { useState, type FormEvent } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'

import { isNetworkError } from '../../api/errors'
import { useAuth } from '../../auth/AuthContext'
import { Button, FormError, Input } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import AuthLayout from './AuthLayout'

export default function LoginPage() {
  const { slug: schoolSlug } = useTenant()
  const paths = useTenantPaths()
  const { account, login } = useAuth()
  const { t } = useI18n()
  const [search] = useSearchParams()
  // The footer's "Teacher login" adds ?as=staff: the same form, minus the parent sign-up prompt.
  const forStaff = search.get('as') === 'staff'
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (account && account.school.slug === schoolSlug) return <Navigate to={paths.landing(account)} replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await login(schoolSlug, identifier, password)
    } catch (err) {
      // One message for every refusal: never say which of the two was wrong.
      setError(isNetworkError(err) ? t.common.networkError : t.auth.loginFailed)
      setBusy(false)
    }
  }

  return (
    <AuthLayout title={t.auth.signInTitle} subtitle={t.auth.signInSubtitle}>
      <form onSubmit={submit} className="space-y-5" noValidate={false}>
        <FormError message={error} />
        <Input
          label={t.auth.identifier}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          autoComplete="username"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          autoFocus
        />
        <Input
          label={t.auth.password}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <Button type="submit" busy={busy} block size="lg">
          {t.auth.signIn}
        </Button>
        {!forStaff && (
          <p className="rounded-lg bg-surface-muted px-4 py-3 text-center text-sm text-ink-muted">
            {t.auth.newParent}{' '}
            <Link to={paths.signup} className="font-semibold text-accent underline-offset-4 hover:underline">
              {t.auth.createAccountToApply}
            </Link>
          </p>
        )}
      </form>
    </AuthLayout>
  )
}
