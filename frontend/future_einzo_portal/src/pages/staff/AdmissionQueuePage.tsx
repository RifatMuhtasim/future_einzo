import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { errorMessage } from '../../api/client'
import { admissionsApi } from '../../api/endpoints'
import type { AdmissionRequest } from '../../api/types'
import { Avatar, Button, Card, EmptyState, ErrorState, FormError, LoadingState, PageHeader, Select, StatusChip, TextArea } from '../../components/ui'
import { CLASS_OPTIONS, classLabel } from '../../nav'

export default function AdmissionQueuePage() {
  const [status, setStatus] = useState('pending')
  const [classFilter, setClassFilter] = useState('')
  const params: Record<string, string> = {}
  if (status) params.status = status
  if (classFilter) params.requested_class = classFilter

  const query = useQuery({ queryKey: ['admissions', params], queryFn: () => admissionsApi.list(params) })

  return (
    <>
      <PageHeader title="Admission queue" subtitle="Review applications for your school." />
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:max-w-xl">
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="All"
          options={[
            { value: 'pending', label: 'Pending' },
            { value: 'accepted', label: 'Accepted' },
            { value: 'rejected', label: 'Rejected' },
          ]}
        />
        <Select label="Class" value={classFilter} onChange={(e) => setClassFilter(e.target.value)} placeholder="All classes" options={CLASS_OPTIONS} />
      </div>

      {query.isLoading && <LoadingState />}
      {query.isError && <ErrorState message={errorMessage(query.error, 'The queue could not be loaded.')} onRetry={() => query.refetch()} />}
      {query.data?.length === 0 && <EmptyState title="Nothing here">No applications match these filters.</EmptyState>}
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
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)

  const decide = useMutation({
    mutationFn: (decision: 'accepted' | 'rejected') => admissionsApi.decide(request.id, decision, notes),
    onSuccess: () => {
      setError(null)
      queryClient.invalidateQueries({ queryKey: ['admissions'] })
      queryClient.invalidateQueries({ queryKey: ['students'] })
    },
    onError: (err) => setError(errorMessage(err)),
  })

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar src={request.student_photo} name={request.student_name} size={56} />
          <div>
            <p className="text-lg font-semibold">{request.student_name}</p>
            <p className="text-sm text-slate-600">
              Applying for <strong>{classLabel(request.requested_class)}</strong>
              {request.blood_group && <> · Blood group {request.blood_group}</>}
            </p>
            {request.parent && (
              <p className="text-sm text-slate-600">
                Parent: {request.parent.full_name}
                {request.parent.phone && <> · {request.parent.phone}</>}
                {request.parent.email && <> · {request.parent.email}</>}
              </p>
            )}
            <p className="text-xs text-slate-500">Applied {new Date(request.created_at).toLocaleDateString()}</p>
          </div>
        </div>
        <StatusChip status={request.status} />
      </div>

      {request.status === 'pending' ? (
        <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
          <FormError message={error} />
          <TextArea label="Note to the parent (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} />
          <div className="flex gap-2">
            <Button onClick={() => decide.mutate('accepted')} busy={decide.isPending && decide.variables === 'accepted'} disabled={decide.isPending}>
              Accept
            </Button>
            <Button variant="danger" onClick={() => decide.mutate('rejected')} busy={decide.isPending && decide.variables === 'rejected'} disabled={decide.isPending}>
              Reject
            </Button>
          </div>
        </div>
      ) : (
        <p className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-600">
          Decided{request.decided_by_name && <> by {request.decided_by_name}</>}
          {request.decided_at && <> on {new Date(request.decided_at).toLocaleDateString()}</>}.
          {request.notes && <> Note: {request.notes}</>}
        </p>
      )}
    </Card>
  )
}
