import { QueryClientProvider } from '@tanstack/react-query'
import { act, render, screen, waitFor } from '@testing-library/react'
import { AxiosError } from 'axios'
import { useEffect } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { UNAUTHORIZED_EVENT, getAuthToken, setAuthToken } from '../api/client'
import { authApi } from '../api/endpoints'
import { makeAccount, newQueryClient } from '../test/fixtures'
import { AuthProvider, useAuth } from './AuthContext'

vi.mock('../api/endpoints', () => ({
  authApi: { me: vi.fn(), login: vi.fn(), signup: vi.fn(), logout: vi.fn() },
}))

const httpError = (status?: number) =>
  new AxiosError('failed', status ? 'ERR_BAD_RESPONSE' : 'ERR_NETWORK', undefined, undefined, status ? ({ status } as never) : undefined)

let auth: ReturnType<typeof useAuth>
function Probe() {
  const value = useAuth()
  useEffect(() => {
    auth = value // exposed to the tests so they can call login/logout
  })
  return <p>{value.loading ? 'loading' : value.account ? `in:${value.account.role}` : value.loadError ? 'load-error' : 'out'}</p>
}

function mount(queryClient = newQueryClient()) {
  render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Probe />
      </AuthProvider>
    </QueryClientProvider>,
  )
  return queryClient
}

beforeEach(() => {
  vi.mocked(authApi.me).mockReset()
  vi.mocked(authApi.login).mockReset()
  vi.mocked(authApi.logout).mockReset()
})

describe('restoring a session on load', () => {
  it('stays signed out, without calling the server, when there is no stored token', () => {
    mount()
    expect(screen.getByText('out')).toBeInTheDocument()
    expect(authApi.me).not.toHaveBeenCalled()
  })

  it('restores the account from a valid stored token', async () => {
    setAuthToken('good')
    vi.mocked(authApi.me).mockResolvedValue(makeAccount('owner'))
    mount()
    expect(screen.getByText('loading')).toBeInTheDocument()
    expect(await screen.findByText('in:owner')).toBeInTheDocument()
  })

  it('drops a token the server rejects with 401', async () => {
    setAuthToken('expired')
    vi.mocked(authApi.me).mockRejectedValue(httpError(401))
    mount()
    expect(await screen.findByText('out')).toBeInTheDocument()
    expect(getAuthToken()).toBeNull()
  })

  it.each([
    ['the network is down', undefined],
    ['the server errors (500)', 500],
    ['the gateway is unavailable (503)', 503],
  ])('keeps the token and reports a load error when %s (a blip must not log users out)', async (_label, status) => {
    setAuthToken('still-good')
    vi.mocked(authApi.me).mockRejectedValue(httpError(status))
    mount()
    expect(await screen.findByText('load-error')).toBeInTheDocument()
    expect(getAuthToken()).toBe('still-good')
  })
})

describe('signing in and out', () => {
  it('stores the token, sets the account and clears the previous user\'s cached data', async () => {
    const queryClient = newQueryClient()
    queryClient.setQueryData(['students'], ['previous user data'])
    vi.mocked(authApi.login).mockResolvedValue({ token: 'new-token', expires_at: '', account: makeAccount('parent') })
    mount(queryClient)

    await act(async () => {
      await auth.login('ideal', 'parent@ideal.example', 'pw')
    })

    expect(authApi.login).toHaveBeenCalledWith('ideal', 'parent@ideal.example', 'pw')
    expect(getAuthToken()).toBe('new-token')
    expect(screen.getByText('in:parent')).toBeInTheDocument()
    expect(queryClient.getQueryData(['students'])).toBeUndefined()
  })

  it('does not store a token when sign-in fails', async () => {
    vi.mocked(authApi.login).mockRejectedValue(httpError(400))
    mount()
    await act(async () => {
      await expect(auth.login('ideal', 'x', 'y')).rejects.toBeDefined()
    })
    expect(getAuthToken()).toBeNull()
    expect(screen.getByText('out')).toBeInTheDocument()
  })

  it('signs out locally even when the server call fails (the token may already be dead)', async () => {
    setAuthToken('t')
    vi.mocked(authApi.me).mockResolvedValue(makeAccount('teacher'))
    vi.mocked(authApi.logout).mockRejectedValue(httpError(401))
    const queryClient = mount()
    await screen.findByText('in:teacher')
    queryClient.setQueryData(['students'], ['cached'])

    await act(async () => {
      await auth.logout()
    })

    expect(getAuthToken()).toBeNull()
    expect(screen.getByText('out')).toBeInTheDocument()
    expect(queryClient.getQueryData(['students'])).toBeUndefined()
  })
})

describe('a token dying mid-session', () => {
  it('ends the session and clears cached data when any request reports 401', async () => {
    setAuthToken('t')
    vi.mocked(authApi.me).mockResolvedValue(makeAccount('admin'))
    const queryClient = mount()
    await screen.findByText('in:admin')
    queryClient.setQueryData(['admissions'], ['cached'])

    act(() => {
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    })

    await waitFor(() => expect(screen.getByText('out')).toBeInTheDocument())
    expect(queryClient.getQueryData(['admissions'])).toBeUndefined()
  })
})
