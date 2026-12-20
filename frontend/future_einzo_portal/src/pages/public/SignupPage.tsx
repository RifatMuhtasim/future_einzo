import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { useAuth } from '../../auth/AuthContext'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import { Button, FormError, TextInput } from '../../components/ui'
import AuthLayout from './AuthLayout'

export default function SignupPage() {
  const { slug: schoolSlug } = useTenant()
  const paths = useTenantPaths()
  const { account, signup } = useAuth()
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (account && account.school.slug === schoolSlug) return <Navigate to={paths.landing(account)} replace />

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!form.email.trim() && !form.phone.trim()) {
      setError('Enter an email address or a phone number.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await signup({
        school: schoolSlug,
        full_name: form.full_name,
        email: form.email.trim() || undefined,
        phone: form.phone.trim() || undefined,
        password: form.password,
      })
    } catch (err) {
      setError(errorMessage(err, 'Could not create the account.'))
      setBusy(false)
    }
  }

  return (
    <AuthLayout title="Create a parent account">
      <form onSubmit={submit} className="space-y-4">
        <FormError message={error} />
        <TextInput label="Your full name" value={form.full_name} onChange={set('full_name')} required autoFocus />
        <TextInput
          label="Mobile number"
          type="tel"
          value={form.phone}
          onChange={set('phone')}
          autoComplete="tel"
          hint="Use a mobile number or an email address (or both)."
        />
        <TextInput label="Email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
        <TextInput
          label="Password"
          type="password"
          value={form.password}
          onChange={set('password')}
          autoComplete="new-password"
          hint="At least 8 characters; not a common password."
          required
        />
        <Button type="submit" busy={busy} className="w-full">
          Create account
        </Button>
        <p className="text-center text-sm text-slate-600">
          Already registered?{' '}
          <Link to={paths.login} className="font-medium text-brand-700 underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
