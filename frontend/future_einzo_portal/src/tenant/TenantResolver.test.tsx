import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { tenantApi } from '../api/endpoints'
import { newQueryClient } from '../test/fixtures'
import { HostGate } from './TenantResolver'

vi.mock('../api/endpoints', () => ({ tenantApi: { resolve: vi.fn() } }))

const school = { id: 1, name: 'Ideal School', slug: 'ideal', mode: 'kindergarten' }
const status = (code?: number) =>
  new AxiosError('x', code ? 'ERR_BAD_REQUEST' : 'ERR_NETWORK', undefined, undefined, code ? ({ status: code } as never) : undefined)

// useHostSchool retries once (about a second apart) before giving up, so error
// states appear after ~1s.
const SLOW = { timeout: 5000 }

const mount = () =>
  render(
    <QueryClientProvider client={newQueryClient()}>
      <HostGate>{(s) => <p>{s ? `school:${s.slug}` : 'shared-host'}</p>}</HostGate>
    </QueryClientProvider>,
  )

beforeEach(() => {
  // Braces matter: returning the mock from beforeEach would make vitest call it as teardown.
  vi.mocked(tenantApi.resolve).mockReset()
})

describe('HostGate', () => {
  it('asks the backend about the address the browser is on', async () => {
    vi.mocked(tenantApi.resolve).mockResolvedValue({ school })
    mount()
    await screen.findByText('school:ideal')
    expect(tenantApi.resolve).toHaveBeenCalledWith(window.location.host)
  })

  it('shows a loading state before the answer arrives', async () => {
    let answer: (value: { school: typeof school }) => void = () => {}
    vi.mocked(tenantApi.resolve).mockReturnValue(new Promise((resolve) => (answer = resolve)))
    mount()
    expect(screen.getByText('Loading…')).toBeInTheDocument()
    answer({ school }) // settle it so nothing is left pending
    expect(await screen.findByText('school:ideal')).toBeInTheDocument()
  })

  it('treats a 404 as "no school owns this address": the shared host, so the school search shows', async () => {
    vi.mocked(tenantApi.resolve).mockRejectedValue(status(404))
    mount()
    expect(await screen.findByText('shared-host')).toBeInTheDocument()
  })

  it('does NOT mistake a server failure for "no school": it shows an error with a retry', async () => {
    vi.mocked(tenantApi.resolve).mockRejectedValue(status(500))
    mount()
    expect(await screen.findByRole('alert', {}, SLOW)).toHaveTextContent(/could not reach the server/i)
    expect(screen.queryByText('shared-host')).not.toBeInTheDocument()

    vi.mocked(tenantApi.resolve).mockResolvedValue({ school })
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('school:ideal')).toBeInTheDocument()
  })

  it('shows the same error when the network is down', async () => {
    vi.mocked(tenantApi.resolve).mockRejectedValue(status())
    mount()
    expect(await screen.findByRole('alert', {}, SLOW)).toBeInTheDocument()
  })
})
