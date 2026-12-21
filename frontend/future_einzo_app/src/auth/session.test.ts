import { beforeEach, describe, expect, it, vi } from 'vitest'

import { apiClient, getAuthToken, setAuthToken } from '../api/client'
import { db } from '../db'
import { bodyOf, fakeNetwork, path, type Reply } from '../test/fakeNetwork'
import { loadSchool, saveSchool } from './schoolStore'
import {
  getSession,
  pendingChanges,
  refreshSession,
  removeSchool,
  selectSchool,
  signIn,
  signOut,
} from './session'

const SUNRISE = { slug: 'sunrise-kg', name: 'Sunrise Kindergarten', domain: 'localhost:5100' }
const GREEN = { slug: 'green-valley', name: 'Green Valley Primary School', domain: null }
const PASSWORD = 'Demo-pass-2026' // a made-up test value

/** A server that accepts the login and says the account has `role`. */
function server(role: string, overrides: Record<string, Reply> = {}) {
  return fakeNetwork((config) => {
    const url = path(config)
    if (overrides[url]) return overrides[url]
    if (url === '/api/auth/login/') return { status: 200, data: { token: 'tok-1' } }
    if (url === '/api/auth/me/') return { status: 200, data: { role } }
    if (url === '/api/auth/logout/') return { status: 204 }
    return { status: 200, data: {} }
  })
}

/** Lets fire-and-forget requests (the best-effort logout) reach the fake network. */
const flush = () => new Promise((resolve) => setTimeout(resolve, 0))

async function queueOne(slug = 'x') {
  await db.outbox.add({ model: 'Student', recordId: slug, payload: { id: slug }, queuedAt: new Date().toISOString() })
}

beforeEach(async () => {
  localStorage.clear()
  await db.delete()
  await db.open()
  refreshSession()
})

describe('choosing and removing the school', () => {
  it('selecting a school saves it and moves on to sign-in', () => {
    selectSchool(SUNRISE)
    expect(loadSchool()).toEqual(SUNRISE)
    expect(getSession()).toMatchObject({ school: SUNRISE, signedIn: false })
  })

  it('a token left over from before school selection is not a session', () => {
    setAuthToken('legacy')
    refreshSession()
    expect(getAuthToken()).toBeNull()
    expect(getSession().signedIn).toBe(false)
  })

  it('selecting a school never carries a session over', () => {
    saveSchool(SUNRISE)
    setAuthToken('tok')
    selectSchool(GREEN)
    expect(getAuthToken()).toBeNull()
  })

  it('removing the school clears it AND the token, and asks for a school again', async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('teacher@sunrise-kg.example', PASSWORD)
    expect(getSession().signedIn).toBe(true)

    expect(await removeSchool()).toEqual({ removed: true })

    expect(loadSchool()).toBeNull()
    expect(getAuthToken()).toBeNull()
    expect(getSession()).toMatchObject({ school: null, signedIn: false })
  })

  it('asks the server to forget the token when the school is removed', async () => {
    const seen = server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    await removeSchool()
    await flush()
    const logout = seen.find((request) => path(request) === '/api/auth/logout/')
    expect(logout?.headers.Authorization).toBe('Token tok-1')
  })

  it('warns instead of removing when signed in with unsynced changes', async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    await queueOne('a')
    await queueOne('b')

    expect(await removeSchool()).toEqual({ removed: false, pending: 2 })

    // Nothing was lost or changed.
    expect(loadSchool()).toEqual(SUNRISE)
    expect(getAuthToken()).toBe('tok-1')
    expect(getSession().signedIn).toBe(true)
    expect(await pendingChanges()).toBe(2)
  })

  it('removes once the outbox has drained', async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    await queueOne()
    expect((await removeSchool()).removed).toBe(false)
    await db.outbox.clear()
    expect(await removeSchool()).toEqual({ removed: true })
  })

  it('removes without a prompt when signed out (nothing to sign out of)', async () => {
    selectSchool(SUNRISE)
    await queueOne()
    expect(await removeSchool()).toEqual({ removed: true })
    expect(await pendingChanges()).toBe(1) // the queue itself is never discarded
  })
})

describe('signing in', () => {
  it("sends the saved school's slug with the identifier and password, in the body", async () => {
    const seen = server('teacher')
    selectSchool(SUNRISE)

    const result = await signIn('  teacher@sunrise-kg.example ', PASSWORD)

    expect(result).toEqual({ ok: true })
    const login = seen[0]
    expect(path(login)).toBe('/api/auth/login/')
    expect(login.method).toBe('post')
    expect(bodyOf(login)).toEqual({
      school: 'sunrise-kg',
      identifier: 'teacher@sunrise-kg.example',
      password: PASSWORD,
    })
    // The password never travels in the URL.
    expect(login.params).toBeUndefined()
    expect(`${login.baseURL}${login.url}`).not.toContain(PASSWORD)
  })

  it('stores the token the way the shared client does, and signs in', async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    expect(getAuthToken()).toBe('tok-1')
    expect(localStorage.getItem('future_einzo_token')).toBe('tok-1')
    expect(getSession()).toMatchObject({ signedIn: true, notice: null })
  })

  it.each(['teacher', 'admin', 'owner'])('lets a %s in', async (role) => {
    server(role)
    selectSchool(SUNRISE)
    expect(await signIn('a@x.example', PASSWORD)).toEqual({ ok: true })
  })

  it('refuses a parent: the token is cleared, the server is told, and the notice is set', async () => {
    const seen = server('parent')
    selectSchool(SUNRISE)

    const result = await signIn('parent@sunrise-kg.example', PASSWORD)

    expect(result).toEqual({ ok: false, reason: 'notStaff' })
    await flush()
    expect(getAuthToken()).toBeNull()
    expect(getSession()).toMatchObject({ signedIn: false, notice: 'notStaff' })
    expect(loadSchool()).toEqual(SUNRISE) // the school stays
    const logout = seen.find((request) => path(request) === '/api/auth/logout/')
    expect(logout?.headers.Authorization).toBe('Token tok-1') // the parent token is revoked
  })

  it("shows the server's generic message as-is for a bad login", async () => {
    server('teacher', { '/api/auth/login/': { status: 401, data: { detail: 'Invalid credentials.' } } })
    selectSchool(SUNRISE)
    expect(await signIn('t@x.example', 'wrong')).toEqual({
      ok: false,
      reason: 'invalid',
      message: 'Invalid credentials.',
    })
    expect(getAuthToken()).toBeNull()
    expect(getSession().notice).toBeNull() // a bad password is not an "expired session"
  })

  it('turns a 429 into a wait, using the number in the server message', async () => {
    server('teacher', {
      '/api/auth/login/': {
        status: 429,
        data: { detail: 'Request was throttled. Expected available in 38 seconds.' },
      },
    })
    selectSchool(SUNRISE)
    expect(await signIn('t@x.example', PASSWORD)).toEqual({
      ok: false,
      reason: 'throttled',
      retryAfterSeconds: 38,
    })
  })

  it('prefers the Retry-After header, and copes with none at all', async () => {
    selectSchool(SUNRISE)
    server('teacher', { '/api/auth/login/': { status: 429, headers: { 'retry-after': '12' } } })
    expect(await signIn('t@x.example', PASSWORD)).toMatchObject({ reason: 'throttled', retryAfterSeconds: 12 })
    server('teacher', { '/api/auth/login/': { status: 429 } })
    expect(await signIn('t@x.example', PASSWORD)).toMatchObject({ reason: 'throttled', retryAfterSeconds: null })
  })

  it('reports no connection as offline, not as a wrong password', async () => {
    server('teacher', { '/api/auth/login/': 'network-error' })
    selectSchool(SUNRISE)
    expect(await signIn('t@x.example', PASSWORD)).toEqual({ ok: false, reason: 'offline' })
    expect(getSession().signedIn).toBe(false)
  })

  it('does not keep a token if the account lookup after login fails', async () => {
    server('teacher', { '/api/auth/me/': 'network-error' })
    selectSchool(SUNRISE)
    expect(await signIn('t@x.example', PASSWORD)).toEqual({ ok: false, reason: 'offline' })
    expect(getAuthToken()).toBeNull()
  })

  it('fails cleanly, with no session left behind, if the local database errors after login', async () => {
    const seen = server('teacher')
    selectSchool(SUNRISE)
    vi.spyOn(db.syncMeta, 'get').mockRejectedValue(new Error('storage blocked'))

    expect(await signIn('t@x.example', PASSWORD)).toEqual({ ok: false, reason: 'unknown' })

    expect(getAuthToken()).toBeNull()
    expect(getSession().signedIn).toBe(false)
    await flush()
    expect(seen.some((request) => path(request) === '/api/auth/logout/')).toBe(true)
  })

  it('cannot sign in with no school chosen', async () => {
    const seen = server('teacher')
    expect(await signIn('t@x.example', PASSWORD)).toMatchObject({ ok: false })
    expect(seen).toHaveLength(0)
  })
})

describe('signing out', () => {
  it('clears the token but keeps the school, so the next sign-in skips school selection', async () => {
    const seen = server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)

    signOut()

    expect(getAuthToken()).toBeNull()
    expect(loadSchool()).toEqual(SUNRISE)
    expect(getSession()).toMatchObject({ school: SUNRISE, signedIn: false, notice: null })
    await flush()
    expect(seen.some((request) => path(request) === '/api/auth/logout/')).toBe(true)
  })

  it('works offline: the failed server call changes nothing', async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    server('teacher', { '/api/auth/logout/': 'network-error' })
    signOut()
    expect(getSession().signedIn).toBe(false)
  })

  it('keeps unsynced changes for the next sign-in', async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    await queueOne()
    signOut()
    expect(await pendingChanges()).toBe(1)
  })
})

describe('401 versus network failure on a signed-in session', () => {
  async function signedIn() {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    expect(getSession().signedIn).toBe(true)
  }

  it('a 401 signs the user out with a "please sign in again" notice and keeps the school', async () => {
    await signedIn()
    fakeNetwork(() => ({ status: 401, data: { detail: 'Invalid token.' } }))

    await expect(apiClient.get('/sync/pull')).rejects.toThrow()

    expect(getAuthToken()).toBeNull()
    expect(getSession()).toMatchObject({ school: SUNRISE, signedIn: false, notice: 'expired' })
  })

  it('a network failure never signs the user out', async () => {
    await signedIn()
    fakeNetwork(() => 'network-error')

    await expect(apiClient.get('/sync/pull')).rejects.toThrow()
    await expect(apiClient.post('/sync/push', { changes: [] })).rejects.toThrow()

    expect(getAuthToken()).toBe('tok-1')
    expect(getSession()).toMatchObject({ signedIn: true, notice: null })
  })

  it('a server error (5xx) never signs the user out either', async () => {
    await signedIn()
    fakeNetwork(() => ({ status: 503 }))
    await expect(apiClient.get('/sync/pull')).rejects.toThrow()
    expect(getSession().signedIn).toBe(true)
  })

  it('reopening the app offline keeps the user signed in (token and school are all that is read)', async () => {
    await signedIn()
    const seen = fakeNetwork(() => 'network-error')
    refreshSession() // what a fresh page load does
    expect(getSession()).toMatchObject({ school: SUNRISE, signedIn: true })
    expect(seen).toHaveLength(0) // no network call is needed to open
  })
})

describe('data on a shared device', () => {
  it("clears another school's local data when a different school signs in and nothing is queued", async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    await db.students.put({ id: 's1', fullName: 'Rina', school: 'sunrise', updatedAt: 'x' } as never)
    await db.syncMeta.put({ key: 'lastPulledAt', value: '2026-01-01T00:00:00Z' })
    signOut()

    selectSchool(GREEN)
    expect(await signIn('t@green.example', PASSWORD)).toEqual({ ok: true })

    expect(await db.students.count()).toBe(0)
    expect(await db.syncMeta.get('lastPulledAt')).toBeUndefined() // so the pull starts from scratch
  })

  it('keeps everything when the same school signs in again', async () => {
    server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    await db.students.put({ id: 's1', fullName: 'Rina', school: 'sunrise', updatedAt: 'x' } as never)
    signOut()
    await signIn('t@x.example', PASSWORD)
    expect(await db.students.count()).toBe(1)
  })

  it("refuses to sign in to another school while the first school's changes are unsynced", async () => {
    const seen = server('teacher')
    selectSchool(SUNRISE)
    await signIn('t@x.example', PASSWORD)
    await queueOne()
    signOut()

    selectSchool(GREEN)
    const result = await signIn('t@green.example', PASSWORD)

    expect(result).toEqual({ ok: false, reason: 'deviceBusy', ownerSlug: 'sunrise-kg' })
    expect(getAuthToken()).toBeNull()
    expect(await pendingChanges()).toBe(1) // the queued work survives
    await flush()
    expect(seen.filter((request) => path(request) === '/api/auth/logout/')).toHaveLength(2)
  })
})
