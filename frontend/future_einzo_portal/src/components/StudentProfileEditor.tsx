import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { Camera, CheckCircle2, Clock, FileText, XCircle } from 'lucide-react'

import { errorMessage } from '../api/client'
import { fieldErrors } from '../api/errors'
import { studentsApi } from '../api/endpoints'
import type { Student } from '../api/types'
import { useI18n } from '../i18n/I18nContext'
import { BLOOD_GROUPS, CLASS_OPTIONS } from '../nav'
import { Avatar, Button, Card, CardHeader, ErrorState, FormError, Input, Select, SkeletonForm, StatusBadge, cx, useToast } from './ui'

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
  const { t } = useI18n()
  const query = useQuery({ queryKey: ['student', studentId], queryFn: () => studentsApi.get(studentId) })

  if (query.isLoading) return <SkeletonForm fields={4} />
  if (query.isError || !query.data) {
    return <ErrorState message={errorMessage(query.error, t.child.loadError)} onRetry={() => query.refetch()} />
  }
  // Keyed by student only: remounting on every server update would wipe any
  // unsaved edits (e.g. when a photo upload finishes).
  return <ProfileForm key={query.data.id} student={query.data} asParent={asParent} canRequestAdmission={canRequestAdmission} />
}

function ProfileForm({ student, asParent, canRequestAdmission }: { student: Student; asParent?: boolean; canRequestAdmission: boolean }) {
  const queryClient = useQueryClient()
  const toast = useToast()
  const { t, f, gradeLabel } = useI18n()
  const [form, setForm] = useState({
    full_name: student.full_name,
    date_of_birth: student.date_of_birth ?? '',
    blood_group: student.blood_group ?? '',
    requested_class: student.requested_class ?? '',
    grade_level: student.grade_level ?? '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['student', student.id] })
    queryClient.invalidateQueries({ queryKey: ['students'] })
    queryClient.invalidateQueries({ queryKey: ['admissions'] })
  }

  const save = useMutation({
    mutationFn: () => {
      const body: Record<string, unknown> = {
        full_name: form.full_name.trim(),
        date_of_birth: form.date_of_birth || null,
        blood_group: form.blood_group,
      }
      if (student.requested_class !== undefined) body.requested_class = form.requested_class
      if (!asParent && 'grade_level' in student) body.grade_level = form.grade_level
      return studentsApi.update(student.id, body)
    },
    onSuccess: () => {
      setError(null)
      setErrors({})
      toast.success(t.child.savedToast)
      refresh()
    },
    onError: (err) => {
      setErrors(fieldErrors(err))
      setError(errorMessage(err, t.common.genericError))
    },
  })

  const upload = useMutation({
    mutationFn: (file: File) => {
      const data = new FormData()
      data.append('photo', file)
      return studentsApi.update(student.id, data)
    },
    onSuccess: () => {
      toast.success(t.child.photoToast)
      refresh()
    },
    onError: (err) => toast.error(errorMessage(err, t.child.photoError)),
  })

  const request = useMutation({
    mutationFn: () => studentsApi.requestAdmission(student.id),
    onSuccess: () => {
      toast.success(t.child.requestedToast)
      refresh()
    },
    onError: (err) => toast.error(errorMessage(err, t.common.genericError)),
  })

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!form.full_name.trim()) {
      setErrors({ full_name: t.common.required })
      return
    }
    save.mutate()
  }

  const status = student.admission_status
  const canApply = canRequestAdmission && (status === 'draft' || status === 'rejected')
  const dirty =
    form.full_name !== student.full_name ||
    form.date_of_birth !== (student.date_of_birth ?? '') ||
    form.blood_group !== (student.blood_group ?? '') ||
    form.requested_class !== (student.requested_class ?? '') ||
    form.grade_level !== (student.grade_level ?? '')
  const classOptions = CLASS_OPTIONS.map((o) => ({ value: o.value, label: gradeLabel(o.value) }))

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <Card>
        <form onSubmit={submit} className="space-y-6" noValidate>
          <div className="flex items-center gap-5">
            <div className="relative">
              <Avatar src={student.photo} name={student.full_name} size={88} alt={f(t.child.photoAlt, { name: student.full_name })} />
              <span aria-hidden className="absolute -right-1 -bottom-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white ring-2 ring-surface">
                <Camera size={15} />
              </span>
            </div>
            <div>
              <p className="text-xl font-semibold text-ink">{student.full_name}</p>
              <label
                className={cx(
                  'mt-2 inline-flex min-h-9 cursor-pointer items-center rounded-md border border-line-strong bg-surface px-3 text-sm font-semibold text-ink shadow-xs hover:bg-surface-muted',
                  'focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent',
                  upload.isPending && 'cursor-wait opacity-70',
                )}
              >
                {upload.isPending ? t.profile.uploading : student.photo ? t.profile.changePhoto : t.profile.uploadPhoto}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={upload.isPending}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) upload.mutate(file)
                    e.target.value = ''
                  }}
                />
              </label>
              <p className="mt-1 text-xs text-ink-subtle">{t.profile.photoHint}</p>
            </div>
          </div>

          <FormError message={error} />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input label={t.child.name} value={form.full_name} onChange={set('full_name')} error={errors.full_name} required />
            <Input label={t.child.dob} type="date" value={form.date_of_birth} onChange={set('date_of_birth')} error={errors.date_of_birth} />
            <Select label={t.child.bloodGroup} value={form.blood_group} onChange={set('blood_group')} placeholder={t.child.notSet} options={BLOOD_GROUPS.map((value) => ({ value, label: value }))} />
            {student.requested_class !== undefined && (
              <Select
                label={t.child.classApplying}
                value={form.requested_class}
                onChange={set('requested_class')}
                placeholder={t.child.chooseClass}
                options={classOptions}
                disabled={status === 'requested'}
                error={errors.requested_class}
              />
            )}
            {!asParent && (
              <Input label={t.child.currentClass} value={form.grade_level} onChange={set('grade_level')} hint={t.child.currentClassHint} />
            )}
          </div>

          <div className="flex items-center gap-3 border-t border-line pt-5">
            <Button type="submit" busy={save.isPending} disabled={!dirty}>
              {t.common.saveChanges}
            </Button>
          </div>
        </form>
      </Card>

      {status !== undefined && (
        <Card className="h-fit">
          <CardHeader title={t.child.admission} icon={<FileText size={18} />} />
          <StatusBadge status={status} />
          <AdmissionTimeline student={student} />
          {student.latest_admission?.notes && (
            <p className="mt-4 rounded-lg bg-surface-muted p-3 text-sm text-ink">
              <span className="font-medium">{t.child.noteFromSchool}: </span>
              {student.latest_admission.notes}
            </p>
          )}
          {canApply && (
            <div className="mt-5">
              <Button onClick={() => request.mutate()} busy={request.isPending} disabled={!student.requested_class} block>
                {status === 'rejected' ? t.child.applyAgain : t.child.requestAdmission}
              </Button>
              {!student.requested_class && <p className="mt-2 text-xs text-ink-subtle">{t.child.chooseClassFirst}</p>}
            </div>
          )}
        </Card>
      )}
    </div>
  )
}

function AdmissionTimeline({ student }: { student: Student }) {
  const { t, f, gradeLabel } = useI18n()
  const status = student.admission_status
  const line = {
    draft: { icon: FileText, text: t.parent.next_draft, tone: 'text-ink-muted' },
    requested: { icon: Clock, text: t.child.reviewing, tone: 'text-warning-700' },
    accepted: { icon: CheckCircle2, text: f(t.child.admittedTo, { class: gradeLabel(student.grade_level || student.requested_class) }), tone: 'text-success-700' },
    rejected: { icon: XCircle, text: t.parent.next_rejected, tone: 'text-danger-700' },
  }[status ?? 'draft']
  const Icon = line.icon
  return (
    <div className="mt-4 space-y-2 text-sm">
      {student.requested_class && status !== 'accepted' && <p className="text-ink-muted">{f(t.child.applyingFor, { class: gradeLabel(student.requested_class) })}</p>}
      <p className={cx('flex items-start gap-2', line.tone)}>
        <Icon size={17} aria-hidden className="mt-0.5 shrink-0" />
        <span>{line.text}</span>
      </p>
    </div>
  )
}
