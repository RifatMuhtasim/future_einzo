import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'

import { errorMessage } from '../api/client'
import { studentsApi } from '../api/endpoints'
import type { Student } from '../api/types'
import { BLOOD_GROUPS, CLASS_OPTIONS, classLabel } from '../nav'
import {
  Avatar,
  Button,
  Card,
  ErrorState,
  FormError,
  LoadingState,
  Select,
  StatusChip,
  TextInput,
} from './ui'

interface Props {
  studentId: string
  /** Hide school-bookkeeping fields (grade level) so staff see what the parent sees. */
  asParent?: boolean
  /** May the viewer open an admission request? Parents and owner/admin only. */
  canRequestAdmission: boolean
}

/** One student's profile: details, photo and admission status. Used by staff,
 * by parents, and by staff in "view as parent" mode. Which fields exist is
 * decided by the API per role; this only renders what it was sent. */
export default function StudentProfileEditor({ studentId, asParent, canRequestAdmission }: Props) {
  const query = useQuery({ queryKey: ['student', studentId], queryFn: () => studentsApi.get(studentId) })

  if (query.isLoading) return <LoadingState />
  if (query.isError || !query.data) {
    return <ErrorState message={errorMessage(query.error, 'This student could not be loaded.')} onRetry={() => query.refetch()} />
  }
  // Keyed by student only: remounting on every server update would wipe the
  // "Saved" message and any unsaved edits (e.g. when a photo upload finishes).
  return (
    <ProfileForm
      key={query.data.id}
      student={query.data}
      asParent={asParent}
      canRequestAdmission={canRequestAdmission}
    />
  )
}

function ProfileForm({ student, asParent, canRequestAdmission }: { student: Student; asParent?: boolean; canRequestAdmission: boolean }) {
  const queryClient = useQueryClient()
  const [form, setForm] = useState({
    full_name: student.full_name,
    date_of_birth: student.date_of_birth ?? '',
    blood_group: student.blood_group ?? '',
    requested_class: student.requested_class ?? '',
    grade_level: student.grade_level ?? '',
  })
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['student', student.id] })
    queryClient.invalidateQueries({ queryKey: ['students'] })
    queryClient.invalidateQueries({ queryKey: ['admissions'] })
  }

  const save = useMutation({
    mutationFn: () => {
      const body: Record<string, unknown> = {
        full_name: form.full_name,
        date_of_birth: form.date_of_birth || null,
        blood_group: form.blood_group,
      }
      if (student.requested_class !== undefined) body.requested_class = form.requested_class
      if (!asParent && 'grade_level' in student) body.grade_level = form.grade_level
      return studentsApi.update(student.id, body)
    },
    onSuccess: () => {
      setError(null)
      setSaved(true)
      refresh()
    },
    onError: (err) => {
      setSaved(false)
      setError(errorMessage(err))
    },
  })

  const upload = useMutation({
    mutationFn: (file: File) => {
      const data = new FormData()
      data.append('photo', file)
      return studentsApi.update(student.id, data)
    },
    onSuccess: () => {
      setError(null)
      refresh()
    },
    onError: (err) => setError(errorMessage(err, 'The photo could not be uploaded.')),
  })

  const request = useMutation({
    mutationFn: () => studentsApi.requestAdmission(student.id),
    onSuccess: () => {
      setError(null)
      refresh()
    },
    onError: (err) => setError(errorMessage(err)),
  })

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setSaved(false)
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    save.mutate()
  }

  const status = student.admission_status
  const canApply = canRequestAdmission && (status === 'draft' || status === 'rejected')

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <Card>
        <form onSubmit={submit} className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar src={student.photo} name={student.full_name} size={80} />
            <div>
              <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-100 focus-within:outline-2">
                {upload.isPending ? 'Uploading…' : student.photo ? 'Change photo' : 'Upload photo'}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  disabled={upload.isPending}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) upload.mutate(file)
                    e.target.value = ''
                  }}
                />
              </label>
              <p className="mt-1 text-xs text-slate-500">JPG or PNG, up to 5 MB.</p>
            </div>
          </div>

          <FormError message={error} />

          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Full name" value={form.full_name} onChange={set('full_name')} required />
            <TextInput label="Date of birth" type="date" value={form.date_of_birth} onChange={set('date_of_birth')} />
            <Select
              label="Blood group"
              value={form.blood_group}
              onChange={set('blood_group')}
              placeholder="Not set"
              options={BLOOD_GROUPS.map((value) => ({ value, label: value }))}
            />
            {student.requested_class !== undefined && (
              <Select
                label="Class applying for"
                value={form.requested_class}
                onChange={set('requested_class')}
                placeholder="Choose a class"
                options={CLASS_OPTIONS}
                disabled={status === 'requested'}
              />
            )}
            {!asParent && (
              <TextInput label="Current class" value={form.grade_level} onChange={set('grade_level')} hint="Set automatically when admission is accepted." />
            )}
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" busy={save.isPending}>
              Save changes
            </Button>
            {saved && <span className="text-sm text-emerald-700">Saved.</span>}
          </div>
        </form>
      </Card>

      {status !== undefined && (
        <Card className="h-fit space-y-3">
          <h2 className="font-semibold">Admission</h2>
          <StatusChip status={status} />
          {student.requested_class && <p className="text-sm text-slate-600">Applying for {classLabel(student.requested_class)}.</p>}
          {student.latest_admission?.notes && (
            <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
              <span className="font-medium">Note from school: </span>
              {student.latest_admission.notes}
            </p>
          )}
          {status === 'requested' && <p className="text-sm text-slate-600">The school is reviewing this application.</p>}
          {canApply && (
            <Button
              onClick={() => request.mutate()}
              busy={request.isPending}
              disabled={!student.requested_class}
              className="w-full"
            >
              {status === 'rejected' ? 'Apply again' : 'Request admission'}
            </Button>
          )}
          {canApply && !student.requested_class && (
            <p className="text-xs text-slate-500">Choose and save a class first.</p>
          )}
        </Card>
      )}
    </div>
  )
}
