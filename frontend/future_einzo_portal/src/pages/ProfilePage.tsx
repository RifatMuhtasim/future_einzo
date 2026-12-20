import { useMutation } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'

import { errorMessage } from '../api/client'
import { apiClient } from '../api/client'
import { useAuth } from '../auth/AuthContext'
import { Avatar, Button, Card, FormError, PageHeader, TextInput } from '../components/ui'

/** Every role manages their own name and photo here. Email and phone are
 * login identifiers and are changed by the school, not self-served. */
export default function ProfilePage() {
  const { account, refresh } = useAuth()
  const [name, setName] = useState(account?.full_name ?? '')
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const save = useMutation({
    mutationFn: (body: FormData | Record<string, unknown>) => apiClient.patch('/api/auth/me/', body),
    onSuccess: async () => {
      setError(null)
      setSaved(true)
      await refresh()
    },
    onError: (err) => {
      setSaved(false)
      setError(errorMessage(err))
    },
  })

  if (!account) return null

  const submit = (event: FormEvent) => {
    event.preventDefault()
    save.mutate({ full_name: name })
  }

  return (
    <>
      <PageHeader title="My profile" />
      <Card className="max-w-xl space-y-5">
        <div className="flex items-center gap-4">
          <Avatar src={account.photo} name={account.full_name} size={80} />
          <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-100">
            Change photo
            <input
              type="file"
              accept="image/*"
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
        </div>
        <form onSubmit={submit} className="space-y-4">
          <FormError message={error} />
          <TextInput label="Full name" value={name} onChange={(e) => { setName(e.target.value); setSaved(false) }} required />
          <dl className="grid grid-cols-[6rem_1fr] gap-y-1 text-sm text-slate-600">
            <dt>Role</dt>
            <dd className="capitalize">{account.role}</dd>
            <dt>School</dt>
            <dd>{account.school.name}</dd>
            {account.email && (<><dt>Email</dt><dd>{account.email}</dd></>)}
            {account.phone && (<><dt>Phone</dt><dd>{account.phone}</dd></>)}
          </dl>
          <div className="flex items-center gap-3">
            <Button type="submit" busy={save.isPending}>Save</Button>
            {saved && <span className="text-sm text-emerald-700">Saved.</span>}
          </div>
        </form>
      </Card>
    </>
  )
}
