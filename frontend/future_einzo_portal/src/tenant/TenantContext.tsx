import type { ReactNode } from 'react'

import { TenantContext, type Tenant } from './useTenant'

export function TenantProvider({ tenant, children }: { tenant: Tenant; children: ReactNode }) {
  return <TenantContext.Provider value={tenant}>{children}</TenantContext.Provider>
}
