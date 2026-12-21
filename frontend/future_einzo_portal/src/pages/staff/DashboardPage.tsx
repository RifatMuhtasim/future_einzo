import { useQuery } from '@tanstack/react-query'
import { GRADE_LEVELS } from '@future-einzo/shared'
import { ArrowRight, ClipboardList, Globe, Layers, UserPlus, Users } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { admissionsApi, studentsApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import { Avatar, ButtonLink, Card, CardHeader, EmptyState, ErrorState, PageHeader, Skeleton, SkeletonCards, StatusBadge } from '../../components/ui'
import { errorMessage } from '../../api/client'
import { useI18n } from '../../i18n/I18nContext'
import { gradeValue } from '../../i18n/strings'
import { isManager } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

/** Staff home: the few numbers that matter today, and the next things to do.
 * Built only from existing endpoints (students, pending admissions). */
export default function DashboardPage() {
  const { account } = useAuth()
  const { t, f, formatNumber, gradeLabel, formatDate } = useI18n()
  const paths = useTenantPaths()
  const manager = account ? isManager(account.role) : false
  const students = useQuery({ queryKey: ['students', {}], queryFn: () => studentsApi.list() })
  const pending = useQuery({
    queryKey: ['admissions', { status: 'pending' }],
    queryFn: () => admissionsApi.list({ status: 'pending' }),
    enabled: manager,
  })

  const [hour] = useState(() => new Date().getHours())
  const greeting = hour < 12 ? t.dashboard.greetingMorning : hour < 17 ? t.dashboard.greetingAfternoon : t.dashboard.greetingEvening
  const firstName = account?.full_name.split(' ')[0] ?? ''

  // Enrolled = admitted (managers see admission status; for teachers every listed student is enrolled).
  const enrolled = (students.data ?? []).filter((s) => !s.admission_status || s.admission_status === 'accepted')
  const byClass = GRADE_LEVELS.map((grade) => ({
    value: grade.value as string,
    count: enrolled.filter((s) => gradeValue(s.grade_level) === grade.value).length,
  }))
  const unassigned = enrolled.filter((s) => !gradeValue(s.grade_level)).length
  const rows = [...byClass.filter((row) => row.count > 0), ...(unassigned ? [{ value: '', count: unassigned }] : [])]
  const max = Math.max(1, ...rows.map((row) => row.count))

  return (
    <>
      <PageHeader title={`${greeting}, ${firstName}`} subtitle={manager ? t.dashboard.subtitleManager : t.dashboard.subtitleTeacher} />

      {students.isError && (
        <div className="mb-6">
          <ErrorState message={errorMessage(students.error, t.students.loadError)} onRetry={() => students.refetch()} />
        </div>
      )}

      {students.isLoading ? (
        <SkeletonCards count={manager ? 3 : 2} className="mb-6" />
      ) : (
        students.data && (
          <div className={`mb-6 grid gap-4 sm:grid-cols-2 ${manager ? 'lg:grid-cols-3' : ''}`}>
            <StatTile icon={<Users size={20} />} label={t.dashboard.totalStudents} value={formatNumber(enrolled.length)} to={`${paths.app}/students`} />
            {manager && (
              <StatTile
                icon={<ClipboardList size={20} />}
                label={t.dashboard.pendingApplications}
                value={pending.data ? formatNumber(pending.data.length) : '…'}
                to={`${paths.app}/admissions`}
                highlight={Boolean(pending.data?.length)}
              />
            )}
            <StatTile icon={<Layers size={20} />} label={t.dashboard.classes} value={formatNumber(byClass.filter((r) => r.count > 0).length)} />
          </div>
        )
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader title={t.dashboard.byClass} icon={<Layers size={18} />} />
          {students.isLoading && (
            <div className="space-y-4" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-6 w-full" />
              ))}
            </div>
          )}
          {students.data && rows.length === 0 && <p className="text-sm text-ink-muted">{t.students.emptyAll}</p>}
          {rows.length > 0 && (
            // One series: one hue (the school's accent), values as text, no legend.
            <ul className="space-y-3.5">
              {rows.map((row) => (
                <li key={row.value || 'none'} className="grid grid-cols-[7rem_1fr_2.5rem] items-center gap-3 text-sm sm:grid-cols-[9rem_1fr_3rem]">
                  <span className="truncate text-ink-muted">{row.value ? gradeLabel(row.value) : t.dashboard.noClass}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-surface-muted" aria-hidden>
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${(row.count / max) * 100}%` }} />
                  </span>
                  <span className="text-right font-semibold text-ink tabular-nums">{formatNumber(row.count)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="space-y-6">
          {manager && (
            <Card>
              <CardHeader
                title={t.dashboard.needsAttention}
                icon={<ClipboardList size={18} />}
                actions={
                  pending.data?.length ? (
                    <Link to={`${paths.app}/admissions`} className="text-sm font-semibold text-accent hover:underline">
                      {t.dashboard.reviewAll}
                    </Link>
                  ) : undefined
                }
              />
              {pending.isLoading && <Skeleton className="h-16 w-full" />}
              {pending.isError && <ErrorState message={errorMessage(pending.error, t.admissions.loadError)} onRetry={() => pending.refetch()} />}
              {pending.data?.length === 0 && <EmptyState title={t.dashboard.noPending} />}
              {pending.data && pending.data.length > 0 && (
                <ul className="-mx-2 divide-y divide-line">
                  {pending.data.slice(0, 5).map((request) => (
                    <li key={request.id}>
                      <Link to={`${paths.app}/admissions`} className="flex items-center gap-3 rounded-lg px-2 py-3 hover:bg-surface-muted">
                        <Avatar src={request.student_photo} name={request.student_name} size={36} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-ink">{request.student_name}</span>
                          <span className="block text-xs text-ink-subtle">
                            {gradeLabel(request.requested_class)} · {formatDate(request.created_at)}
                          </span>
                        </span>
                        <StatusBadge status={request.status} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          )}

          <Card>
            <CardHeader title={t.dashboard.quickActions} />
            <div className="grid gap-2">
              <ButtonLink to={`${paths.app}/students`} variant="secondary" icon={<Users size={17} aria-hidden />} className="justify-start">
                {t.dashboard.viewStudents}
              </ButtonLink>
              {manager && (
                <>
                  <ButtonLink to={`${paths.app}/add-parent`} variant="secondary" icon={<UserPlus size={17} aria-hidden />} className="justify-start">
                    {t.nav.addParent}
                  </ButtonLink>
                  <ButtonLink to={`${paths.app}/school-page`} variant="secondary" icon={<Globe size={17} aria-hidden />} className="justify-start">
                    {t.nav.schoolPage}
                  </ButtonLink>
                </>
              )}
            </div>
            {students.data && (
              <p className="mt-4 text-xs text-ink-subtle">{f(t.dashboard.studentsCount, { n: formatNumber(students.data.length) })}</p>
            )}
          </Card>
        </div>
      </div>
    </>
  )
}

function StatTile({ icon, label, value, to, highlight }: { icon: ReactNode; label: string; value: string; to?: string; highlight?: boolean }) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink-muted">{label}</span>
        <span aria-hidden className={`flex h-9 w-9 items-center justify-center rounded-lg ${highlight ? 'bg-sun-100 text-sun-700' : 'bg-accent-soft text-accent'}`}>
          {icon}
        </span>
      </div>
      <p className="mt-3 flex items-end justify-between text-3xl font-bold tracking-tight text-ink tabular-nums">
        {value}
        {to && <ArrowRight size={18} aria-hidden className="mb-1.5 text-ink-subtle transition-transform group-hover:translate-x-0.5" />}
      </p>
    </>
  )
  const cls = 'group block rounded-xl border border-line bg-surface p-5 shadow-xs'
  return to ? (
    <Link to={to} className={`${cls} transition-shadow hover:shadow-md`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}
