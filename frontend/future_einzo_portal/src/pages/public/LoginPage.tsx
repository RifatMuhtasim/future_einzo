import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { useAuth } from '../../auth/AuthContext'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import { Button, FormError, TextInput } from '../../components/ui'
import AuthLayout from './AuthLayout'

export default function LoginPage() {
  const { slug: schoolSlug } = useTenant()
  const paths = useTenantPaths()
  const { account, login } = useAuth()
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
      setError(errorMessage(err, 'Could not sign in.'))
      setBusy(false)
    }
  }

  return (
    <AuthLayout title="Sign in">
      <form onSubmit={submit} className="space-y-4">
        <FormError message={error} />
        <TextInput
          label="Email or phone number"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          autoComplete="username"
          required
          autoFocus
        />
        <TextInput
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <Button type="submit" busy={busy} className="w-full">
          Sign in
        </Button>
        <p className="text-center text-sm text-slate-600">
          New parent?{' '}
          <Link to={paths.signup} className="font-medium text-brand-700 underline">
            Create an account to apply
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
