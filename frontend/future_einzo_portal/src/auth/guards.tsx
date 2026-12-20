import { Navigate, Outlet, useParams } from 'react-router-dom'

import type { Role } from '../api/types'
import { ErrorState, LoadingState } from '../components/ui'
import { useAuth } from './AuthContext'
import { homePath } from './paths'

/** Requires a session that belongs to the school in the URL. A session at a
 * different school counts as signed out here: login is always per school. */
export function RequireSession() {
  const { schoolSlug = '' } = useParams()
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
  if (!account || account.school.slug !== schoolSlug) {
    return <Navigate to={`/${schoolSlug}/login`} replace />
  }
  return <Outlet />
}

/** Sends accounts that may not open a screen back to their own home. This is
 * the second line of defence: the API enforces the same rule server-side. */
export function RequireRole({ roles }: { roles: Role[] }) {
  const { account } = useAuth()
  if (!account) return null
  if (!roles.includes(account.role)) return <Navigate to={homePath(account)} replace />
  return <Outlet />
}
