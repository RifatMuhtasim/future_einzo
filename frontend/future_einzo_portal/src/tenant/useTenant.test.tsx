import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'

import { DOMAIN_TENANT, PATH_TENANT } from '../test/fixtures'
import { TenantProvider } from './TenantContext'
import { useTenant, useTenantPaths, type Tenant } from './useTenant'

const wrapper = (tenant: Tenant) => ({ children }: { children: ReactNode }) => (
  <TenantProvider tenant={tenant}>{children}</TenantProvider>
)

describe('useTenantPaths', () => {
  it('builds root paths when the school owns the domain', () => {
    const { result } = renderHook(() => useTenantPaths(), { wrapper: wrapper(DOMAIN_TENANT) })
    expect(result.current).toMatchObject({ home: '/', login: '/login', signup: '/signup', app: '/app' })
  })

  it('prefixes every path with the slug on the shared host', () => {
    const { result } = renderHook(() => useTenantPaths(), { wrapper: wrapper(PATH_TENANT) })
    expect(result.current).toMatchObject({ home: '/ideal', login: '/ideal/login', signup: '/ideal/signup', app: '/ideal/app' })
  })

  it('lands parents on their children and staff on their dashboard', () => {
    const { result } = renderHook(() => useTenantPaths(), { wrapper: wrapper(PATH_TENANT) })
    expect(result.current.landing({ role: 'parent' })).toBe('/ideal/app/children')
    for (const role of ['owner', 'admin', 'teacher'] as const) {
      expect(result.current.landing({ role })).toBe('/ideal/app/dashboard')
    }
  })
})

describe('useTenant', () => {
  it('fails loudly outside a school route instead of building wrong links', () => {
    expect(() => renderHook(() => useTenant())).toThrow(/inside a school route/)
  })
})
