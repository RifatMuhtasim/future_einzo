import { useAuth } from '../auth/AuthContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import ParentShell from './ParentShell'
import StaffShell from './StaffShell'

/** Picks the shell for the signed-in role: parents get their own, everyone
 * else shares the staff shell. */
export default function AppShell() {
  const { account } = useAuth()
  useDocumentTitle(account ? `${account.school.name} · Future Einzo` : null)
  if (!account) return null
  return account.role === 'parent' ? <ParentShell /> : <StaffShell />
}
