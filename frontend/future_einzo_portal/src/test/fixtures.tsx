import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'

import type { Account, Role } from '../api/types'
import { TenantProvider } from '../tenant/TenantContext'
import type { Tenant } from '../tenant/useTenant'

/** A school served by its own domain: no slug in the URL. */
export const DOMAIN_TENANT: Tenant = { slug: 'ideal', base: '', byDomain: true }
/** A school reached by path on the shared portal host. */
export const PATH_TENANT: Tenant = { slug: 'ideal', base: '/ideal', byDomain: false }

export function makeAccount(role: Role = 'teacher', schoolSlug = 'ideal'): Account {
  return {
    id: `acct-${role}`,
    role,
    full_name: `Test ${role}`,
    email: `${role}@${schoolSlug}.example`,
    phone: null,
    photo: null,
    school: { id: 1, name: `${schoolSlug} school`, slug: schoolSlug, mode: 'kindergarten' },
  }
}

export function newQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
}

/** Renders inside a router at `path`, in the given tenant (and a query client). */
export function renderInTenant(ui: ReactElement, { path = '/', tenant = DOMAIN_TENANT }: { path?: string; tenant?: Tenant } = {}) {
  return render(
    <QueryClientProvider client={newQueryClient()}>
      <MemoryRouter initialEntries={[path]}>
        <TenantProvider tenant={tenant}>{ui}</TenantProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}
