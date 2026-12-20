import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { parentsApi } from '../../api/endpoints'
import type { ParentCreated } from '../../api/types'
import { useAuth } from '../../auth/AuthContext'
import { Button, Card, FormError, PageHeader, Select, TextInput } from '../../components/ui'
import { BLOOD_GROUPS, CLASS_OPTIONS } from '../../nav'

interface ChildRow {
  full_name: string
  date_of_birth: string
  blood_group: string
  requested_class: string
  request_admission: boolean
}

const emptyChild = (): ChildRow => ({ full_name: '', date_of_birth: '', blood_group: '', requested_class: '', request_admission: true })

/** For parents who cannot register themselves: create the parent and their
 * children together, then hand over the one-time password. */
export default function AddParentPage() {
  const { account } = useAuth()
  const queryClient = useQueryClient()
  const [parent, setParent] = useState({ full_name: '', phone: '', email: '', password: '' })
  const [children, setChildren] = useState<ChildRow[]>([emptyChild()])
  const [error, setError] = useState<string | null>(null)
  const [created, setCreated] = useState<ParentCreated | null>(null)

  const create = useMutation({
    mutationFn: () =>
      parentsApi.create({
        full_name: parent.full_name,
        phone: parent.phone || undefined,
        email: parent.email || undefined,
        password: parent.password || undefined,
        students: children.map((child) => ({
          full_name: child.full_name,
          date_of_birth: child.date_of_birth || undefined,
          blood_group: child.blood_group || undefined,
          requested_class: child.requested_class || undefined,
          request_admission: child.request_admission,
        })),
      }),
    onSuccess: (data) => {
      setCreated(data)
      setError(null)
      queryClient.invalidateQueries({ queryKey: ['students'] })
      queryClient.invalidateQueries({ queryKey: ['admissions'] })
    },
    onError: (err) => setError(errorMessage(err)),
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!parent.phone.trim() && !parent.email.trim()) {
      setError('Enter a phone number or an email address for the parent.')
      return
    }
    create.mutate()
  }

  const updateChild = (index: number, patch: Partial<ChildRow>) =>
    setChildren((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)))

  const base = `/${account?.school.slug}/app`

  if (created) {
    return (
      <>
        <PageHeader title="Parent created" />
        <Card className="max-w-2xl space-y-4">
          <p>
            <strong>{created.full_name}</strong> can now sign in with {created.phone ?? created.email}.
          </p>
          {created.temporary_password && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-4">
              <p className="text-sm text-amber-900">One-time password — shown only now. Give it to the parent; they can sign in with it.</p>
              <p className="mt-2 select-all font-mono text-xl tracking-wider">{created.temporary_password}</p>
            </div>
          )}
          <div>
            <h2 className="mb-2 font-semibold">Children</h2>
            <ul className="space-y-2">
              {created.students.map((student) => (
                <li key={student.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm">
                  <span>{student.full_name}</span>
                  <Link to={`${base}/view-as/${student.id}?mode=parent`} className="font-medium text-brand-700 hover:underline">
                    View profile
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              setCreated(null)
              setParent({ full_name: '', phone: '', email: '', password: '' })
              setChildren([emptyChild()])
            }}
          >
            Add another parent
          </Button>
        </Card>
      </>
    )
  }

  return (
    <>
      <PageHeader title="Add parent" subtitle="Register a parent and their child on their behalf." />
      <form onSubmit={submit} className="max-w-3xl space-y-6">
        <FormError message={error} />
        <Card className="space-y-4">
          <h2 className="font-semibold">Parent</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Full name" value={parent.full_name} onChange={(e) => setParent({ ...parent, full_name: e.target.value })} required />
            <TextInput label="Mobile number" type="tel" value={parent.phone} onChange={(e) => setParent({ ...parent, phone: e.target.value })} />
            <TextInput label="Email" type="email" value={parent.email} onChange={(e) => setParent({ ...parent, email: e.target.value })} />
            <TextInput label="Password" type="text" value={parent.password} onChange={(e) => setParent({ ...parent, password: e.target.value })} hint="Leave blank to generate one." autoComplete="off" />
          </div>
        </Card>

        {children.map((child, index) => (
          <Card key={index} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Child {index + 1}</h2>
              {children.length > 1 && (
                <Button variant="ghost" onClick={() => setChildren((rows) => rows.filter((_, i) => i !== index))}>
                  Remove
                </Button>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Full name" value={child.full_name} onChange={(e) => updateChild(index, { full_name: e.target.value })} required />
              <TextInput label="Date of birth" type="date" value={child.date_of_birth} onChange={(e) => updateChild(index, { date_of_birth: e.target.value })} />
              <Select label="Blood group" value={child.blood_group} onChange={(e) => updateChild(index, { blood_group: e.target.value })} placeholder="Not set" options={BLOOD_GROUPS.map((v) => ({ value: v, label: v }))} />
              <Select label="Class applying for" value={child.requested_class} onChange={(e) => updateChild(index, { requested_class: e.target.value })} placeholder="Choose a class" options={CLASS_OPTIONS} required={child.request_admission} />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={child.request_admission} onChange={(e) => updateChild(index, { request_admission: e.target.checked })} />
              Send the admission request to the queue now
            </label>
          </Card>
        ))}

        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setChildren((rows) => [...rows, emptyChild()])}>
            + Add another child
          </Button>
          <Button type="submit" busy={create.isPending}>
            Create parent
          </Button>
        </div>
      </form>
    </>
  )
}
