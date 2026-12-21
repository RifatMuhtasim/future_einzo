import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { ChevronRight, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { studentsApi } from '../../api/endpoints'
import type { Student } from '../../api/types'
import { useAuth } from '../../auth/AuthContext'
import { Avatar, Button, EmptyState, ErrorState, Input, PageHeader, Select, SkeletonRows, StatusBadge, Table, type Column } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { CLASS_OPTIONS, isManager } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

/** Waits until typing pauses, so a slow connection is not flooded with one request per key. */
function useDebounced<T>(value: T, ms = 300): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), ms)
    return () => window.clearTimeout(id)
  }, [value, ms])
  return debounced
}

export default function StudentsPage() {
  const { account } = useAuth()
  const { t, f, gradeLabel, formatNumber } = useI18n()
  const paths = useTenantPaths()
  const [classFilter, setClassFilter] = useState('')
  const [search, setSearch] = useState('')
  const q = useDebounced(search.trim())
  const manager = account ? isManager(account.role) : false

  const params: Record<string, string> = {}
  if (classFilter) params.class = classFilter
  if (q) params.q = q

  const query = useQuery({ queryKey: ['students', params], queryFn: () => studentsApi.list(params), placeholderData: keepPreviousData })
  const base = paths.app
  const filtered = Boolean(classFilter || search)
  const classOptions = CLASS_OPTIONS.map((option) => ({ value: option.value, label: gradeLabel(option.value) }))

  const columns: Column<Student>[] = [
    {
      key: 'name',
      header: t.students.student,
      primary: true,
      cell: (student) => (
        <Link to={`${base}/students/${student.id}`} className="flex items-center gap-3 font-semibold text-ink hover:text-accent">
          <Avatar src={student.photo} name={student.full_name} size={36} />
          <span className="min-w-0 truncate">{student.full_name}</span>
        </Link>
      ),
    },
    { key: 'class', header: t.students.classLabel, cell: (student) => <span className="text-ink">{gradeLabel(student.grade_level)}</span> },
    ...(manager
      ? [
          {
            key: 'admission',
            header: t.students.admission,
            cell: (student: Student) => (student.admission_status ? <StatusBadge status={student.admission_status} /> : t.common.none),
          },
        ]
      : []),
    { key: 'parent', header: t.students.parent, cell: (student) => <span className="text-ink-muted">{student.parent_name ?? t.common.none}</span> },
    {
      key: 'open',
      header: <span className="sr-only">{t.common.open}</span>,
      align: 'right',
      className: 'hidden sm:table-cell',
      cell: (student) => (
        <Link to={`${base}/students/${student.id}`} aria-label={`${t.common.open}: ${student.full_name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-subtle hover:bg-surface-muted hover:text-accent">
          <ChevronRight size={18} aria-hidden />
        </Link>
      ),
    },
  ]

  return (
    <>
      <PageHeader title={t.students.title} subtitle={manager ? t.students.subtitleManager : t.students.subtitleTeacher} />
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_14rem] lg:max-w-2xl">
        <Input label={t.students.searchLabel} type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.students.searchPlaceholder} />
        <Select label={t.students.classLabel} value={classFilter} onChange={(e) => setClassFilter(e.target.value)} placeholder={t.students.allClasses} options={classOptions} />
      </div>

      {query.isLoading && <SkeletonRows rows={6} />}
      {query.isError && <ErrorState message={errorMessage(query.error, t.students.loadError)} onRetry={() => query.refetch()} />}
      {query.data && query.data.length === 0 && (
        <EmptyState
          title={t.students.emptyTitle}
          icon={<Users size={22} />}
          action={
            filtered ? (
              <Button variant="secondary" onClick={() => { setSearch(''); setClassFilter('') }}>
                {t.students.clearFilters}
              </Button>
            ) : undefined
          }
        >
          {filtered ? t.students.emptyFiltered : t.students.emptyAll}
        </EmptyState>
      )}
      {query.data && query.data.length > 0 && (
        <>
          <p className="mb-2 text-sm text-ink-subtle" aria-live="polite">
            {f(t.students.count, { n: formatNumber(query.data.length) })}
          </p>
          <div className={query.isFetching ? 'opacity-70 transition-opacity' : 'transition-opacity'}>
            <Table columns={columns} rows={query.data} rowKey={(s) => s.id} caption={t.students.title} />
          </div>
        </>
      )}
    </>
  )
}
