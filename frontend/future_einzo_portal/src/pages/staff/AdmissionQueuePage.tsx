import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Check, ClipboardList, Mail, Phone, X } from 'lucide-react'

import { errorMessage } from '../../api/client'
import { admissionsApi } from '../../api/endpoints'
import type { AdmissionRequest } from '../../api/types'
import { Avatar, Button, Card, ConfirmDialog, EmptyState, ErrorState, PageHeader, Select, SkeletonRows, StatusBadge, TextArea, cx, useToast } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { CLASS_OPTIONS } from '../../nav'

type Decision = 'accepted' | 'rejected'

export default function AdmissionQueuePage() {
  const { t, gradeLabel } = useI18n()
  const [status, setStatus] = useState('pending')
  const [classFilter, setClassFilter] = useState('')
  const params: Record<string, string> = {}
  if (status) params.status = status
  if (classFilter) params.requested_class = classFilter

  const query = useQuery({ queryKey: ['admissions', params], queryFn: () => admissionsApi.list(params) })
  const tabs = [
    { value: 'pending', label: t.admissions.pending },
    { value: 'accepted', label: t.admissions.accepted },
    { value: 'rejected', label: t.admissions.rejected },
    { value: '', label: t.common.all },
  ]

  return (
    <>
      <PageHeader title={t.admissions.title} subtitle={t.admissions.subtitle} />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div role="group" aria-label={t.admissions.statusFilter} className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.value || 'all'}
              type="button"
              aria-pressed={status === tab.value}
              onClick={() => setStatus(tab.value)}
              className={cx(
                'min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors',
                status === tab.value ? 'bg-accent text-white' : 'bg-surface text-ink-muted ring-1 ring-line hover:text-ink',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <Select
          label={t.students.classLabel}
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          placeholder={t.students.allClasses}
          options={CLASS_OPTIONS.map((o) => ({ value: o.value, label: gradeLabel(o.value) }))}
          className="sm:w-56"
        />
      </div>

      {query.isLoading && <SkeletonRows rows={3} />}
      {query.isError && <ErrorState message={errorMessage(query.error, t.admissions.loadError)} onRetry={() => query.refetch()} />}
      {query.data?.length === 0 && (
        <EmptyState title={t.admissions.emptyTitle} icon={<ClipboardList size={22} />}>
          {t.admissions.emptyBody}
        </EmptyState>
      )}
      <ul className="space-y-4">
        {query.data?.map((request) => (
          <li key={request.id}>
            <RequestCard request={request} />
          </li>
        ))}
      </ul>
    </>
  )
}

function RequestCard({ request }: { request: AdmissionRequest }) {
  const queryClient = useQueryClient()
  const toast = useToast()
  const { t, f, gradeLabel, formatDate } = useI18n()
  const [confirm, setConfirm] = useState<Decision | null>(null)
  const [notes, setNotes] = useState('')

  const decide = useMutation({
    mutationFn: (decision: Decision) => admissionsApi.decide(request.id, decision, notes),
    onSuccess: (_, decision) => {
      setConfirm(null)
      toast.success(decision === 'accepted' ? f(t.admissions.acceptedToast, { name: request.student_name }) : t.admissions.rejectedToast)
      queryClient.invalidateQueries({ queryKey: ['admissions'] })
      queryClient.invalidateQueries({ queryKey: ['students'] })
    },
    onError: (err) => toast.error(errorMessage(err, t.common.genericError)),
  })

  const className = gradeLabel(request.requested_class)
  return (
    <Card>
      <div className="flex flex-wrap items-start gap-4">
        <Avatar src={request.student_photo} name={request.student_name} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-ink">{request.student_name}</h2>
            <StatusBadge status={request.status} />
          </div>
          <p className="mt-0.5 text-sm text-ink-muted">
            {f(t.admissions.applyingFor, { class: className })}
            {request.blood_group && <> · {f(t.admissions.bloodGroup, { group: request.blood_group })}</>}
            {' · '}
            {f(t.admissions.applied, { date: formatDate(request.created_at) })}
          </p>
          {request.parent && (
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted">
              <span>
                <span className="text-ink-subtle">{t.admissions.parentLabel}:</span> <span className="font-medium text-ink">{request.parent.full_name}</span>
              </span>
              {request.parent.phone && (
                <a href={`tel:${request.parent.phone}`} className="inline-flex items-center gap-1 hover:text-accent">
                  <Phone size={14} aria-hidden /> {request.parent.phone}
                </a>
              )}
              {request.parent.email && (
                <a href={`mailto:${request.parent.email}`} className="inline-flex items-center gap-1 break-all hover:text-accent">
                  <Mail size={14} aria-hidden /> {request.parent.email}
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {request.status === 'pending' ? (
        <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" icon={<X size={17} aria-hidden />} onClick={() => setConfirm('rejected')}>
            {t.admissions.reject}
          </Button>
          <Button icon={<Check size={17} aria-hidden />} onClick={() => setConfirm('accepted')}>
            {t.admissions.accept}
          </Button>
        </div>
      ) : (
        <p className="mt-4 border-t border-line pt-3 text-sm text-ink-muted">
          {request.decided_by_name
            ? f(t.admissions.decided, { name: request.decided_by_name, date: formatDate(request.decided_at) })
            : f(t.admissions.decidedNoName, { date: formatDate(request.decided_at) })}
          {request.notes && (
            <span className="mt-2 block rounded-lg bg-surface-muted p-3 text-ink">
              <span className="font-medium">{t.admissions.note}:</span> {request.notes}
            </span>
          )}
        </p>
      )}

      <ConfirmDialog
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        onConfirm={() => confirm && decide.mutate(confirm)}
        busy={decide.isPending}
        tone={confirm === 'accepted' ? 'primary' : 'danger'}
        title={confirm === 'accepted' ? f(t.admissions.acceptTitle, { name: request.student_name }) : t.admissions.rejectTitle}
        description={
          confirm === 'accepted'
            ? f(t.admissions.acceptBody, { name: request.student_name, class: className })
            : f(t.admissions.rejectBody, { name: request.student_name })
        }
        confirmLabel={confirm === 'accepted' ? t.admissions.accept : t.admissions.reject}
      >
        <TextArea label={t.admissions.noteLabel} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} />
      </ConfirmDialog>
    </Card>
  )
}
