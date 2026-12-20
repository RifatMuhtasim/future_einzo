import { createContext, useContext } from 'react'

import type { Account } from '../api/types'

export interface Tenant {
  /** The school this page is serving. */
  slug: string
  /** '' when the school owns the address (www.idealschool.com/login);
   * '/<slug>' on the shared portal host (portal.example/<slug>/login). */
  base: string
  /** True when the school was identified by the address it is served from. */
  byDomain: boolean
}

export const TenantContext = createContext<Tenant | null>(null)

export function useTenant(): Tenant {
  const tenant = useContext(TenantContext)
  if (!tenant) throw new Error('useTenant must be used inside a school route')
  return tenant
}

/** Every in-app link is built from here, so the same pages work on a school's
 * own domain and on the shared host. */
export function useTenantPaths() {
  const { base } = useTenant()
  const app = `${base}/app`
  return {
    home: base || '/',
    login: `${base}/login`,
    signup: `${base}/signup`,
    app,
    /** Where a signed-in account lands. */
    landing: (account: Pick<Account, 'role'>) => `${app}/${account.role === 'parent' ? 'children' : 'dashboard'}`,
  }
}
