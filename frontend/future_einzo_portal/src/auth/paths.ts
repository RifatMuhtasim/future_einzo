import type { Account } from '../api/types'

/** Where a signed-in account lands inside its school's portal. */
export function homePath(account: Account): string {
  return `/${account.school.slug}/app/${account.role === 'parent' ? 'children' : 'students'}`
}
