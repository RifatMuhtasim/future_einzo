import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { fieldErrors } from '../../api/errors'
import { studentsApi } from '../../api/endpoints'
import { Button, Card, FormError, Input, PageHeader, Select, useToast } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { BLOOD_GROUPS, CLASS_OPTIONS } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

export default function AddChildPage() {
  const paths = useTenantPaths()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const toast = useToast()
  const { t, gradeLabel } = useI18n()
  const [form, setForm] = useState({ full_name: '', date_of_birth: '', blood_group: '', requested_class: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)

  const create = useMutation({
    mutationFn: (requestAdmission: boolean) =>
      studentsApi.create({
        full_name: form.full_name.trim(),
        date_of_birth: form.date_of_birth || null,
        blood_group: form.blood_group,
        requested_class: form.requested_class,
        request_admission: requestAdmission,
      }),
    onSuccess: (student, requestAdmission) => {
      queryClient.invalidateQueries({ queryKey: ['students'] })
      toast.success(requestAdmission ? t.child.requestedToast : t.child.savedToast)
      navigate(`${paths.app}/children/${student.id}`)
    },
    onError: (err) => {
      setErrors(fieldErrors(err))
      setError(errorMessage(err, t.common.genericError))
    },
  })

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const send = (requestAdmission: boolean) => {
    const found: Record<string, string> = {}
    if (!form.full_name.trim()) found.full_name = t.parent.nameRequired
    if (requestAdmission && !form.requested_class) found.requested_class = t.parent.classRequired
    setErrors(found)
    setError(null)
    if (Object.keys(found).length) return
    create.mutate(requestAdmission)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    send(true)
  }

  return (
    <>
      <PageHeader title={t.parent.addTitle} subtitle={t.parent.addSubtitle} back={{ to: `${paths.app}/children`, label: t.nav.children }} />
      <Card className="max-w-2xl">
        <form onSubmit={submit} className="space-y-6" noValidate>
          <FormError message={error} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label={t.child.fullName} value={form.full_name} onChange={set('full_name')} error={errors.full_name} required autoFocus className="sm:col-span-2" />
            <Input label={t.child.dob} type="date" value={form.date_of_birth} onChange={set('date_of_birth')} error={errors.date_of_birth} optionalLabel />
            <Select label={t.child.bloodGroup} value={form.blood_group} onChange={set('blood_group')} placeholder={t.child.notSet} options={BLOOD_GROUPS.map((v) => ({ value: v, label: v }))} />
            <Select
              label={t.child.classApplying}
              value={form.requested_class}
              onChange={set('requested_class')}
              placeholder={t.child.chooseClass}
              options={CLASS_OPTIONS.map((o) => ({ value: o.value, label: gradeLabel(o.value) }))}
              error={errors.requested_class}
              hint={t.parent.draftHint}
              className="sm:col-span-2"
            />
          </div>
          <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row">
            <Button type="submit" size="lg" busy={create.isPending && create.variables === true} disabled={create.isPending}>
              {t.child.requestAdmission}
            </Button>
            <Button variant="secondary" size="lg" busy={create.isPending && create.variables === false} disabled={create.isPending} onClick={() => send(false)}>
              {t.parent.saveDraft}
            </Button>
          </div>
        </form>
      </Card>
    </>
  )
}
