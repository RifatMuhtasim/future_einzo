import { useQuery } from '@tanstack/react-query'
import { NavLink } from 'react-router-dom'

import { studentsApi } from '../api/endpoints'
import { useAuth } from '../auth/AuthContext'
import { Avatar, Skeleton, cx } from '../components/ui'
import { useI18n } from '../i18n/I18nContext'
import { PARENT_NAV } from '../nav'
import { useTenantPaths } from '../tenant/useTenant'
import { ShellFrame } from './ShellFrame'

/** The parent's shell: the same frame as staff, with their children listed
 * in the sidebar, each linking straight to that child's profile. */
export default function ParentShell() {
  const { account } = useAuth()
  const { t } = useI18n()
  if (!account) return null
  return <ShellFrame account={account} items={PARENT_NAV} portalLabel={t.shell.parentPortal} sidebarExtra={<ChildrenList />} />
}

function ChildrenList() {
  const { t } = useI18n()
  const paths = useTenantPaths()
  const children = useQuery({ queryKey: ['students', 'mine'], queryFn: () => studentsApi.list() })
  if (children.data?.length === 0) return null
  return (
    <div className="mt-6">
      <p className="px-3 pb-2 text-xs font-semibold tracking-wide text-ink-subtle uppercase">{t.shell.myChildren}</p>
      {children.isLoading && (
        <div className="space-y-2 px-3" aria-hidden>
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
      )}
      {children.isError && <p className="px-3 text-sm text-danger-700">{t.shell.childrenLoadError}</p>}
      <ul className="space-y-1">
        {children.data?.map((child) => (
          <li key={child.id}>
            <NavLink
              to={`${paths.app}/children/${child.id}`}
              className={({ isActive }) =>
                cx(
                  'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm',
                  isActive ? 'bg-accent-soft font-semibold text-accent-strong' : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                )
              }
            >
              <Avatar src={child.photo} name={child.full_name} size={28} />
              <span className="truncate">{child.full_name}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
