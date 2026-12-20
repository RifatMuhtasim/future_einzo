import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { studentsApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import { Avatar, Card, EmptyState, ErrorState, LoadingState, PageHeader, Select, StatusChip, TextInput } from '../../components/ui'
import { CLASS_OPTIONS, isManager } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

export default function StudentsPage() {
  const { account } = useAuth()
  const paths = useTenantPaths()
  const [classFilter, setClassFilter] = useState('')
  const [search, setSearch] = useState('')
  const manager = account ? isManager(account.role) : false

  const params: Record<string, string> = {}
  if (classFilter) params.class = classFilter
  if (search.trim()) params.q = search.trim()

  const query = useQuery({ queryKey: ['students', params], queryFn: () => studentsApi.list(params) })
  const base = paths.app

  return (
    <>
      <PageHeader title="Students" subtitle={manager ? 'Everyone enrolled or applying at your school.' : 'Students at your school.'} />
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:max-w-xl">
        <TextInput label="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Start typing a name" />
        <Select label="Class" value={classFilter} onChange={(e) => setClassFilter(e.target.value)} placeholder="All classes" options={CLASS_OPTIONS} />
      </div>

      {query.isLoading && <LoadingState />}
      {query.isError && <ErrorState message={errorMessage(query.error, 'Students could not be loaded.')} onRetry={() => query.refetch()} />}
      {query.data && query.data.length === 0 && (
        <EmptyState title="No students found">{classFilter || search ? 'Try clearing the filters.' : 'Students appear here once they are added or admitted.'}</EmptyState>
      )}
      {query.data && query.data.length > 0 && (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Class</th>
                {manager && <th className="px-4 py-3">Admission</th>}
                <th className="px-4 py-3">Parent</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {query.data.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <Link to={`${base}/students/${student.id}`} className="flex items-center gap-3 font-medium text-brand-800 hover:underline">
                      <Avatar src={student.photo} name={student.full_name} size={32} />
                      {student.full_name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{student.grade_level || '—'}</td>
                  {manager && <td className="px-4 py-3">{student.admission_status && <StatusChip status={student.admission_status} />}</td>}
                  <td className="px-4 py-3 text-slate-600">{student.parent_name ?? '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <Link to={`${base}/students/${student.id}`} className="text-brand-700 hover:underline">
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  )
}
