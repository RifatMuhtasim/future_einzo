import { Outlet } from 'react-router-dom'

import { SelectSchoolScreen } from './SelectSchoolScreen'
import { SignInScreen } from './SignInScreen'
import { useSession } from './session'

/** Layout route that guards every screen under it. Signed-out users get the
 * school / sign-in flow in place of the page, so no screen or its data renders
 * without a session. Signing in then goes to Home (see SignInScreen). */
export function RequireSession() {
  const { school, signedIn } = useSession()
  if (!school) return <SelectSchoolScreen />
  if (!signedIn) return <SignInScreen />
  return <Outlet />
}
