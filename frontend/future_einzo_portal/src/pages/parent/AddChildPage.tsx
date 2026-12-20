import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { studentsApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import { Button, Card, FormError, PageHeader, Select, TextInput } from '../../components/ui'
import { BLOOD_GROUPS, CLASS_OPTIONS } from '../../nav'

export default function AddChildPage() {
  const { account } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [form, setForm] = useState({ full_name: '', date_of_birth: '', blood_group: '', requested_class: '' })
  const [error, setError] = useState<string | null>(null)

  const create = useMutation({
    mutationFn: (requestAdmission: boolean) =>
      studentsApi.create({
        full_name: form.full_name,
        date_of_birth: form.date_of_birth || null,
        blood_group: form.blood_group,
        requested_class: form.requested_class,
        request_admission: requestAdmission,
      }),
    onSuccess: (student) => {
      queryClient.invalidateQueries({ queryKey: ['students'] })
      navigate(`/${account?.school.slug}/app/children/${student.id}`)
    },
    onError: (err) => setError(errorMessage(err)),
  })

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    create.mutate(true)
  }

  return (
    <>
      <PageHeader title="Add a child" subtitle="You can add a photo on the next screen." />
      <Card className="max-w-2xl">
        <form onSubmit={submit} className="space-y-5">
          <FormError message={error} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Child's full name" value={form.full_name} onChange={set('full_name')} required autoFocus />
            <TextInput label="Date of birth" type="date" value={form.date_of_birth} onChange={set('date_of_birth')} />
            <Select label="Blood group" value={form.blood_group} onChange={set('blood_group')} placeholder="Not set" options={BLOOD_GROUPS.map((v) => ({ value: v, label: v }))} />
            <Select label="Class applying for" value={form.requested_class} onChange={set('requested_class')} placeholder="Choose a class" options={CLASS_OPTIONS} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" busy={create.isPending && create.variables === true} disabled={!form.requested_class}>
              Request admission
            </Button>
            <Button
              variant="secondary"
              busy={create.isPending && create.variables === false}
              disabled={create.isPending || !form.full_name}
              onClick={() => { setError(null); create.mutate(false) }}
            >
              Save as draft
            </Button>
          </div>
          {!form.requested_class && <p className="text-xs text-slate-500">Choose a class to request admission now, or save as a draft and decide later.</p>}
        </form>
      </Card>
    </>
  )
}
