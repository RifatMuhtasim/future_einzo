import { Navigate, Outlet } from 'react-router-dom'

import type { Role } from '../api/types'
import { ErrorState, LoadingState } from '../components/ui'
import { useI18n } from '../i18n/I18nContext'
import { useTenant, useTenantPaths } from '../tenant/useTenant'
import { useAuth } from './AuthContext'

/** Requires a session that belongs to the school this page is serving. A session at a
 * different school counts as signed out here: login is always per school. */
export function RequireSession() {
  const { slug } = useTenant()
  const paths = useTenantPaths()
  const { account, loading, loadError } = useAuth()
  const { t } = useI18n()
  if (loading) return <LoadingState label={t.auth.checkingSession} />
  if (loadError && !account) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <ErrorState
          message={t.auth.sessionError}
          onRetry={() => window.location.reload()}
        />
      </div>
    )
  }
  if (!account || account.school.slug !== slug) {
    return <Navigate to={paths.login} replace />
  }
  return <Outlet />
}

/** Sends accounts that may not open a screen back to their own home. This is
 * the second line of defence: the API enforces the same rule server-side. */
export function RequireRole({ roles }: { roles: Role[] }) {
  const { account } = useAuth()
  const paths = useTenantPaths()
  if (!account) return null
  if (!roles.includes(account.role)) return <Navigate to={paths.landing(account)} replace />
  return <Outlet />
}
