import { useQuery } from '@tanstack/react-query'
import { Baby, ChevronRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { studentsApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import { Avatar, ButtonLink, EmptyState, ErrorState, PageHeader, SkeletonCards, StatusBadge } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { useTenantPaths } from '../../tenant/useTenant'

/** The parent's home: each child, where their application stands, and what
 * to do next. */
export default function ChildrenHome() {
  const { account } = useAuth()
  const { t, f, gradeLabel } = useI18n()
  const paths = useTenantPaths()
  const query = useQuery({ queryKey: ['students', 'mine'], queryFn: () => studentsApi.list() })
  const base = `${paths.app}/children`

  return (
    <>
      <PageHeader
        title={f(t.parent.welcome, { name: account?.full_name.split(' ')[0] ?? '' })}
        subtitle={t.parent.subtitle}
        actions={
          query.data?.length ? (
            <ButtonLink to={`${base}/new`} icon={<Plus size={17} aria-hidden />}>
              {t.parent.addChild}
            </ButtonLink>
          ) : undefined
        }
      />
      {query.isLoading && <SkeletonCards count={2} />}
      {query.isError && <ErrorState message={errorMessage(query.error, t.common.genericError)} onRetry={() => query.refetch()} />}
      {query.data?.length === 0 && (
        <EmptyState
          title={t.parent.emptyTitle}
          icon={<Baby size={22} />}
          action={
            <ButtonLink to={`${base}/new`} icon={<Plus size={17} aria-hidden />}>
              {t.parent.addChild}
            </ButtonLink>
          }
        >
          {t.parent.emptyBody}
        </EmptyState>
      )}
      <ul className="grid gap-4 md:grid-cols-2">
        {query.data?.map((child) => {
          const status = child.admission_status ?? 'draft'
          return (
            <li key={child.id}>
              <Link
                to={`${base}/${child.id}`}
                className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <Avatar src={child.photo} name={child.full_name} size={60} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-lg font-semibold text-ink">{child.full_name}</p>
                    <p className="text-sm text-ink-muted">
                      {child.grade_level ? gradeLabel(child.grade_level) : child.requested_class ? gradeLabel(child.requested_class) : t.child.notSet}
                    </p>
                  </div>
                  <ChevronRight size={20} aria-hidden className="text-ink-subtle transition-transform group-hover:translate-x-0.5" />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                  <StatusBadge status={status} />
                  <span className="text-sm text-ink-muted">{t.parent[`next_${status}`]}</span>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
