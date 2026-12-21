import { useAuth } from '../auth/AuthContext'
import { useI18n } from '../i18n/I18nContext'
import { navFor } from '../nav'
import { ShellFrame } from './ShellFrame'

/** Shared by owner, admin and teacher. The nav comes from one role table, so
 * entries a role may not use are not rendered at all (not just disabled). */
export default function StaffShell() {
  const { account } = useAuth()
  const { t } = useI18n()
  if (!account) return null
  return <ShellFrame account={account} items={navFor(account.role)} portalLabel={t.shell.staffPortal} />
}
