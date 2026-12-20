import { Navigate, Outlet } from 'react-router-dom'

import type { Role } from '../api/types'
import { ErrorState, LoadingState } from '../components/ui'
import { useTenant, useTenantPaths } from '../tenant/useTenant'
import { useAuth } from './AuthContext'

/** Requires a session that belongs to the school this page is serving. A session at a
 * different school counts as signed out here: login is always per school. */
export function RequireSession() {
  const { slug } = useTenant()
  const paths = useTenantPaths()
  const { account, loading, loadError } = useAuth()
  if (loading) return <LoadingState label="Checking your session…" />
  if (loadError && !account) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <ErrorState
          message="We could not reach the server to check your session. Your sign-in is kept; check your connection and try again."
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
