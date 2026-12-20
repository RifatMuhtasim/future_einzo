import { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { createHttpClient, errorMessage, requireBaseUrl, type HttpClient } from './http'

type Reply = { status: number; data?: unknown }

/** Replaces the network: every request is recorded, and answered with `reply`. */
function fakeNetwork(client: HttpClient, reply: Reply | ((config: InternalAxiosRequestConfig) => Reply) = { status: 200, data: {} }) {
  const seen: InternalAxiosRequestConfig[] = []
  client.apiClient.defaults.adapter = async (config) => {
    seen.push(config)
    const { status, data } = typeof reply === 'function' ? reply(config) : reply
    const response = { data, status, statusText: String(status), headers: {}, config }
    if (status >= 400) throw new AxiosError(`HTTP ${status}`, 'ERR_BAD_RESPONSE', config, undefined, response)
    return response
  }
  return seen
}

const make = (extra: Partial<Parameters<typeof createHttpClient>[0]> = {}) =>
  createHttpClient({ baseURL: 'http://api.test', tokenStorageKey: 'test_token', ...extra })

beforeEach(() => localStorage.clear())

describe('requireBaseUrl', () => {
  it('returns a configured URL', () => {
    expect(requireBaseUrl('https://api.example.com')).toBe('https://api.example.com')
  })

  it.each([undefined, ''])('fails at startup when it is %j, naming the variable to set', (value) => {
    expect(() => requireBaseUrl(value)).toThrow(/VITE_API_BASE_URL is not set/)
  })
})

describe('token storage', () => {
  it('stores, reads and clears the token under its own key', () => {
    const client = make()
    expect(client.getAuthToken()).toBeNull()
    client.setAuthToken('abc')
    expect(client.getAuthToken()).toBe('abc')
    expect(localStorage.getItem('test_token')).toBe('abc')
    client.clearAuthToken()
    expect(client.getAuthToken()).toBeNull()
  })

  it('keeps two apps\' sessions apart when they use different keys', () => {
    const portal = make({ tokenStorageKey: 'portal' })
    const offline = make({ tokenStorageKey: 'offline' })
    portal.setAuthToken('portal-token')
    expect(offline.getAuthToken()).toBeNull()
  })
})

describe('request authentication', () => {
  it('sends "Authorization: Token <key>" when signed in', async () => {
    const client = make()
    const seen = fakeNetwork(client)
    client.setAuthToken('secret')
    await client.apiClient.get('/api/auth/me/')
    expect(seen[0].headers.Authorization).toBe('Token secret')
  })

  it('sends no Authorization header when signed out', async () => {
    const client = make()
    const seen = fakeNetwork(client)
    await client.apiClient.get('/api/public/resolve-domain/')
    expect(seen[0].headers.Authorization).toBeUndefined()
  })

  it('picks up a token stored after the client was created', async () => {
    const client = make()
    const seen = fakeNetwork(client)
    await client.apiClient.get('/a')
    client.setAuthToken('later')
    await client.apiClient.get('/b')
    expect([seen[0].headers.Authorization, seen[1].headers.Authorization]).toEqual([undefined, 'Token later'])
  })

  it('uses the configured base URL and timeout (15s by default)', async () => {
    const client = make()
    const seen = fakeNetwork(client)
    await client.apiClient.get('/x')
    expect(seen[0].baseURL).toBe('http://api.test')
    expect(seen[0].timeout).toBe(15000)
    expect(make({ timeoutMs: 500 }).apiClient.defaults.timeout).toBe(500)
  })
})

describe('login', () => {
  it('posts the school with the credentials (login is always per school), stores and returns the token', async () => {
    const client = make()
    const seen = fakeNetwork(client, { status: 200, data: { token: 'new-token' } })
    const token = await client.login('ideal', 'owner@ideal.example', 'pw')
    expect(token).toBe('new-token')
    expect(client.getAuthToken()).toBe('new-token')
    expect(seen[0].url).toBe('/api/auth/login/')
    expect(JSON.parse(seen[0].data)).toEqual({ school: 'ideal', identifier: 'owner@ideal.example', password: 'pw' })
  })

  it('stores nothing when the sign-in is refused', async () => {
    const client = make()
    fakeNetwork(client, { status: 400, data: { detail: 'Invalid credentials.' } })
    await expect(client.login('ideal', 'x', 'y')).rejects.toBeDefined()
    expect(client.getAuthToken()).toBeNull()
  })
})

describe('401 handling (onUnauthorized)', () => {
  it('clears the dead token and tells the app, once', async () => {
    const onUnauthorized = vi.fn()
    const client = make({ onUnauthorized })
    fakeNetwork(client, { status: 401 })
    client.setAuthToken('expired')
    await expect(client.apiClient.get('/api/portal/students/')).rejects.toBeDefined()
    expect(client.getAuthToken()).toBeNull()
    expect(onUnauthorized).toHaveBeenCalledTimes(1)
  })

  it.each(['/api/auth/login/', '/api/auth/signup/'])('ignores a 401 from %s: wrong credentials are not an expired session', async (url) => {
    const onUnauthorized = vi.fn()
    const client = make({ onUnauthorized })
    fakeNetwork(client, { status: 401 })
    client.setAuthToken('other-session')
    await expect(client.apiClient.post(url, {})).rejects.toBeDefined()
    expect(onUnauthorized).not.toHaveBeenCalled()
    expect(client.getAuthToken()).toBe('other-session')
  })

  it('does nothing when there was no token to lose', async () => {
    const onUnauthorized = vi.fn()
    const client = make({ onUnauthorized })
    fakeNetwork(client, { status: 401 })
    await expect(client.apiClient.get('/api/auth/me/')).rejects.toBeDefined()
    expect(onUnauthorized).not.toHaveBeenCalled()
  })

  it.each([403, 404, 500, 503])('does not treat a %i as a dead session', async (status) => {
    const onUnauthorized = vi.fn()
    const client = make({ onUnauthorized })
    fakeNetwork(client, { status })
    client.setAuthToken('fine')
    await expect(client.apiClient.get('/x')).rejects.toBeDefined()
    expect(onUnauthorized).not.toHaveBeenCalled()
    expect(client.getAuthToken()).toBe('fine')
  })

  it('leaves the token alone on 401 when the app did not ask to be told (the offline app)', async () => {
    const client = make()
    fakeNetwork(client, { status: 401 })
    client.setAuthToken('kept')
    await expect(client.apiClient.get('/sync/pull')).rejects.toBeDefined()
    expect(client.getAuthToken()).toBe('kept')
  })

  it('still passes successful responses through untouched', async () => {
    const client = make({ onUnauthorized: vi.fn() })
    fakeNetwork(client, { status: 200, data: { ok: true } })
    expect((await client.apiClient.get('/x')).data).toEqual({ ok: true })
  })
})

describe('errorMessage', () => {
  const apiError = (data: unknown, status = 400) =>
    new AxiosError('x', 'ERR_BAD_REQUEST', undefined, undefined, { status, data } as never)

  it('says the server is unreachable when there was no response at all', () => {
    expect(errorMessage(new AxiosError('Network Error', 'ERR_NETWORK'))).toMatch(/cannot reach the server/i)
  })

  it('uses the fallback for non-HTTP errors', () => {
    expect(errorMessage(new Error('boom'), 'Custom fallback')).toBe('Custom fallback')
    expect(errorMessage('nope')).toMatch(/something went wrong/i)
  })

  it('shows a DRF "detail" message as-is', () => {
    expect(errorMessage(apiError({ detail: 'Not found.' }))).toBe('Not found.')
  })

  it('prefixes field errors with a readable field name', () => {
    expect(errorMessage(apiError({ full_name: ['This field is required.'], email: ['Enter a valid email address.'] }))).toBe(
      'full name: This field is required. email: Enter a valid email address.',
    )
  })

  it('does not prefix non_field_errors', () => {
    expect(errorMessage(apiError({ non_field_errors: ['Invalid credentials.'] }))).toBe('Invalid credentials.')
  })

  it('joins several messages for one field', () => {
    expect(errorMessage(apiError({ password: ['Too short.', 'Too common.'] }))).toBe('password: Too short. Too common.')
  })

  it('falls back when the body is an HTML error page or empty', () => {
    expect(errorMessage(apiError('<html>500</html>', 500), 'Fallback')).toBe('Fallback')
    expect(errorMessage(apiError({}), 'Fallback')).toBe('Fallback')
    expect(errorMessage(apiError(null), 'Fallback')).toBe('Fallback')
  })
})
