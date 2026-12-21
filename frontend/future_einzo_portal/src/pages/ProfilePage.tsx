import { useMutation } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { Info } from 'lucide-react'

import { apiClient, errorMessage } from '../api/client'
import { useAuth } from '../auth/AuthContext'
import { Avatar, Button, Card, FormError, Input, PageHeader, cx, useToast } from '../components/ui'
import { useI18n } from '../i18n/I18nContext'

/** Every role manages their own name and photo here. Email and phone are
 * login identifiers and are changed by the school, not self-served. */
export default function ProfilePage() {
  const { account, refresh } = useAuth()
  const { t } = useI18n()
  const toast = useToast()
  const [name, setName] = useState(account?.full_name ?? '')
  const [nameError, setNameError] = useState<string | undefined>()
  const [error, setError] = useState<string | null>(null)

  const save = useMutation({
    mutationFn: (body: FormData | Record<string, unknown>) => apiClient.patch('/api/auth/me/', body),
    onSuccess: async (_, body) => {
      setError(null)
      toast.success(body instanceof FormData ? t.profile.photoSavedToast : t.profile.savedToast)
      await refresh()
    },
    onError: (err) => setError(errorMessage(err, t.common.genericError)),
  })

  if (!account) return null

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) {
      setNameError(t.common.required)
      return
    }
    save.mutate({ full_name: name.trim() })
  }

  const details: [string, string | null][] = [
    [t.profile.role, t.roles[account.role]],
    [t.profile.school, account.school.name],
    [t.profile.email, account.email],
    [t.profile.phone, account.phone],
  ]

  return (
    <>
      <PageHeader title={t.profile.title} subtitle={t.profile.subtitle} />
      <Card className="max-w-2xl">
        <div className="flex flex-wrap items-center gap-5 border-b border-line pb-6">
          <Avatar src={account.photo} name={account.full_name} size={88} />
          <div>
            <p className="text-xl font-semibold">{account.full_name}</p>
            <label
              className={cx(
                'mt-2 inline-flex min-h-9 cursor-pointer items-center rounded-md border border-line-strong bg-surface px-3 text-sm font-semibold shadow-xs hover:bg-surface-muted',
                'focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent',
              )}
            >
              {save.isPending && save.variables instanceof FormData ? t.profile.uploading : t.profile.changePhoto}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    const data = new FormData()
                    data.append('photo', file)
                    save.mutate(data)
                  }
                  e.target.value = ''
                }}
              />
            </label>
            <p className="mt-1 text-xs text-ink-subtle">{t.profile.photoHint}</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-5 pt-6" noValidate>
          <FormError message={error} />
          <Input
            label={t.profile.fullName}
            value={name}
            error={nameError}
            onChange={(e) => {
              setName(e.target.value)
              setNameError(undefined)
            }}
            autoComplete="name"
            required
          />
          <dl className="grid gap-x-6 gap-y-3 rounded-xl bg-surface-muted p-4 text-sm sm:grid-cols-[8rem_1fr]">
            {details
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-ink-subtle">{label}</dt>
                  <dd className="font-medium break-all text-ink">{value}</dd>
                </div>
              ))}
          </dl>
          <p className="flex items-start gap-2 text-xs text-ink-subtle">
            <Info size={14} aria-hidden className="mt-0.5 shrink-0" />
            {t.profile.identifierNote}
          </p>
          <Button type="submit" busy={save.isPending && !(save.variables instanceof FormData)} disabled={name.trim() === account.full_name}>
            {t.common.saveChanges}
          </Button>
        </form>
      </Card>
    </>
  )
}
