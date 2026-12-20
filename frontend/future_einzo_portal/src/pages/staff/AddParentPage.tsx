import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { Check, Copy, KeyRound, Plus, Trash2, UserRound } from 'lucide-react'

import { errorMessage } from '../../api/client'
import { fieldErrors } from '../../api/errors'
import { parentsApi } from '../../api/endpoints'
import type { ParentCreated } from '../../api/types'
import { Avatar, Button, ButtonLink, Card, CardHeader, Checkbox, FormError, Input, PageHeader, Select, useToast } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { BLOOD_GROUPS, CLASS_OPTIONS } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

interface ChildRow {
  full_name: string
  date_of_birth: string
  blood_group: string
  requested_class: string
  request_admission: boolean
}

const emptyChild = (): ChildRow => ({ full_name: '', date_of_birth: '', blood_group: '', requested_class: '', request_admission: true })
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Errors = Record<string, string>

/** For parents who cannot register themselves: create the parent and their
 * children together, then hand over the one-time password. */
export default function AddParentPage() {
  const paths = useTenantPaths()
  const queryClient = useQueryClient()
  const toast = useToast()
  const { t, f, gradeLabel } = useI18n()
  const [parent, setParent] = useState({ full_name: '', phone: '', email: '', password: '' })
  const [children, setChildren] = useState<ChildRow[]>([emptyChild()])
  const [errors, setErrors] = useState<Errors>({})
  const [error, setError] = useState<string | null>(null)
  const [created, setCreated] = useState<ParentCreated | null>(null)
  const [copied, setCopied] = useState(false)

  const validate = (): Errors => {
    const next: Errors = {}
    if (!parent.full_name.trim()) next.full_name = t.common.required
    if (!parent.phone.trim() && !parent.email.trim()) next.contact = t.auth.needContact
    if (parent.email.trim() && !EMAIL.test(parent.email.trim())) next.email = t.auth.invalidEmail
    if (parent.password && parent.password.length < 8) next.password = t.auth.passwordTooShort
    children.forEach((child, i) => {
      if (!child.full_name.trim()) next[`child-${i}-name`] = t.parent.nameRequired
      if (child.request_admission && !child.requested_class) next[`child-${i}-class`] = t.parent.classRequired
    })
    return next
  }

  const create = useMutation({
    mutationFn: () =>
      parentsApi.create({
        full_name: parent.full_name.trim(),
        phone: parent.phone.trim() || undefined,
        email: parent.email.trim() || undefined,
        password: parent.password || undefined,
        students: children.map((child) => ({
          full_name: child.full_name.trim(),
          date_of_birth: child.date_of_birth || undefined,
          blood_group: child.blood_group || undefined,
          requested_class: child.requested_class || undefined,
          request_admission: child.request_admission,
        })),
      }),
    onSuccess: (data) => {
      setCreated(data)
      setError(null)
      toast.success(t.addParent.createdToast)
      queryClient.invalidateQueries({ queryKey: ['students'] })
      queryClient.invalidateQueries({ queryKey: ['admissions'] })
      window.scrollTo(0, 0)
    },
    onError: (err) => {
      setErrors(fieldErrors(err))
      setError(errorMessage(err, t.common.genericError))
    },
  })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) {
      setError(null)
      return
    }
    create.mutate()
  }

  const updateChild = (index: number, patch: Partial<ChildRow>) =>
    setChildren((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)))

  const base = paths.app
  const classOptions = CLASS_OPTIONS.map((o) => ({ value: o.value, label: gradeLabel(o.value) }))

  if (created) {
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(created.temporary_password ?? '')
        setCopied(true)
      } catch {
        // Clipboard blocked: the password stays selectable on screen.
      }
    }
    return (
      <>
        <PageHeader title={t.addParent.createdTitle} />
        <Card className="max-w-2xl space-y-6">
          <div className="flex items-center gap-4">
            <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full bg-success-50 text-success-700">
              <Check size={24} />
            </span>
            <p className="text-ink">{f(t.addParent.canSignIn, { name: created.full_name, id: created.phone ?? created.email ?? '' })}</p>
          </div>
          {created.temporary_password && (
            <div className="rounded-xl border border-warning-700/30 bg-warning-50 p-5">
              <p className="flex items-center gap-2 text-sm font-medium text-warning-700">
                <KeyRound size={16} aria-hidden />
                {t.addParent.oneTimePassword}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <code className="rounded-lg bg-surface px-4 py-2 font-mono text-xl tracking-wider text-ink select-all">{created.temporary_password}</code>
                <Button variant="secondary" size="sm" icon={copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} onClick={copy}>
                  {copied ? t.common.copied : t.common.copy}
                </Button>
              </div>
            </div>
          )}
          <div>
            <h2 className="mb-2 font-semibold">{t.addParent.children}</h2>
            <ul className="divide-y divide-line rounded-xl border border-line">
              {created.students.map((student) => (
                <li key={student.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                  <span className="flex items-center gap-3 font-medium">
                    <Avatar name={student.full_name} size={32} />
                    {student.full_name}
                  </span>
                  <ButtonLink to={`${base}/view-as/${student.id}?mode=parent`} variant="ghost" size="sm">
                    {t.addParent.viewProfile}
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </div>
          <Button
            variant="secondary"
            icon={<Plus size={17} aria-hidden />}
            onClick={() => {
              setCreated(null)
              setCopied(false)
              setErrors({})
              setParent({ full_name: '', phone: '', email: '', password: '' })
              setChildren([emptyChild()])
            }}
          >
            {t.addParent.addAnotherParent}
          </Button>
        </Card>
      </>
    )
  }

  return (
    <>
      <PageHeader title={t.addParent.title} subtitle={t.addParent.subtitle} />
      <form onSubmit={submit} className="max-w-3xl space-y-6" noValidate>
        <FormError message={error} />
        <Card>
          <CardHeader title={t.addParent.parentSection} icon={<UserRound size={18} />} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label={t.addParent.fullName} value={parent.full_name} onChange={(e) => setParent({ ...parent, full_name: e.target.value })} error={errors.full_name} required />
            <Input
              label={t.auth.mobile}
              type="tel"
              inputMode="tel"
              value={parent.phone}
              onChange={(e) => setParent({ ...parent, phone: e.target.value })}
              error={errors.contact ?? errors.phone}
              hint={errors.contact ? undefined : t.auth.contactHint}
            />
            <Input label={t.auth.email} type="email" value={parent.email} onChange={(e) => setParent({ ...parent, email: e.target.value })} error={errors.email} />
            <Input
              label={t.addParent.password}
              type="text"
              value={parent.password}
              onChange={(e) => setParent({ ...parent, password: e.target.value })}
              hint={t.addParent.passwordHint}
              error={errors.password}
              autoComplete="off"
              optionalLabel
            />
          </div>
        </Card>

        {children.map((child, index) => (
          <Card key={index}>
            <CardHeader
              title={f(t.addParent.childSection, { n: index + 1 })}
              icon={<span className="text-sm font-bold">{index + 1}</span>}
              actions={
                children.length > 1 ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Trash2 size={16} aria-hidden />}
                    aria-label={f(t.addParent.removeChild, { n: index + 1 })}
                    onClick={() => setChildren((rows) => rows.filter((_, i) => i !== index))}
                  >
                    {t.common.remove}
                  </Button>
                ) : undefined
              }
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label={t.child.name} value={child.full_name} onChange={(e) => updateChild(index, { full_name: e.target.value })} error={errors[`child-${index}-name`]} required />
              <Input label={t.child.dob} type="date" value={child.date_of_birth} onChange={(e) => updateChild(index, { date_of_birth: e.target.value })} optionalLabel />
              <Select label={t.child.bloodGroup} value={child.blood_group} onChange={(e) => updateChild(index, { blood_group: e.target.value })} placeholder={t.child.notSet} options={BLOOD_GROUPS.map((v) => ({ value: v, label: v }))} />
              <Select
                label={t.child.classApplying}
                value={child.requested_class}
                onChange={(e) => updateChild(index, { requested_class: e.target.value })}
                placeholder={t.child.chooseClass}
                options={classOptions}
                error={errors[`child-${index}-class`]}
              />
            </div>
            <Checkbox className="mt-5" label={t.addParent.requestNow} checked={child.request_admission} onChange={(e) => updateChild(index, { request_admission: e.target.checked })} />
          </Card>
        ))}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button variant="secondary" icon={<Plus size={17} aria-hidden />} onClick={() => setChildren((rows) => [...rows, emptyChild()])}>
            {t.addParent.addAnother}
          </Button>
          <Button type="submit" busy={create.isPending} size="lg">
            {t.addParent.create}
          </Button>
        </div>
      </form>
    </>
  )
}
