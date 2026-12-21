import { errorMessage, type Account, type Role } from '@future-einzo/shared'
import { isAxiosError } from 'axios'
import { useSyncExternalStore } from 'react'

import {
  apiClient,
  clearAuthToken,
  getAuthToken,
  login,
  onUnauthorized,
  TOKEN_STORAGE_KEY,
} from '../api/client'
import { claimDeviceForSchool, pendingChanges } from './deviceData'
import { clearSchool, loadSchool, SCHOOL_STORAGE_KEY, saveSchool, type School } from './schoolStore'

/** Roles that may use the offline app. Parents use the school's portal. */
export const STAFF_ROLES: readonly Role[] = ['teacher', 'admin', 'owner']

/** Why the sign-in screen is showing something above the form. Kept in memory
 * only: it explains the last thing that happened, not a saved setting. */
export type Notice = 'expired' | 'notStaff'

export interface SessionState {
  school: School | null
  /** True only with a saved school AND a token. The token is trusted without a
   * network call, so a returning user opens straight to Home, even offline;
   * the server decides when it has expired (a 401, handled below). */
  signedIn: boolean
  notice: Notice | null
}

export type SignInResult =
  | { ok: true }
  /** Wrong details. `message` is the server's own generic text, shown as-is. */
  | { ok: false; reason: 'invalid'; message: string }
  | { ok: false; reason: 'throttled'; retryAfterSeconds: number | null }
  | { ok: false; reason: 'offline' }
  | { ok: false; reason: 'notStaff' }
  | { ok: false; reason: 'deviceBusy'; ownerSlug: string }
  | { ok: false; reason: 'unknown' }

export type RemoveSchoolResult = { removed: true } | { removed: false; pending: number }

function readState(notice: Notice | null = null): SessionState {
  const school = loadSchool()
  const token = getAuthToken()
  // A token without a school belongs to no known school (e.g. a leftover from
  // before school selection existed); never treat it as a session.
  if (token && !school) clearAuthToken()
  return { school, signedIn: Boolean(school && token), notice }
}

let state: SessionState = readState()
const listeners = new Set<() => void>()

function update(patch: Partial<SessionState>) {
  state = { ...state, ...patch }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}
/** The current state outside React (tests, event handlers). */
export const getSession = () => state

export function useSession(): SessionState {
  return useSyncExternalStore(subscribe, getSession, getSession)
}

/** Re-reads the school and token from storage (another tab changed them). */
export function refreshSession() {
  const next = readState(state.notice)
  state = next
  listeners.forEach((listener) => listener())
}

// A 401 on any authenticated call: the shared client already cleared the token.
onUnauthorized(() => {
  if (state.signedIn) update({ signedIn: false, notice: 'expired' })
})

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key === SCHOOL_STORAGE_KEY || event.key === TOKEN_STORAGE_KEY) {
      refreshSession()
    }
  })
}

/** Saves the chosen school and moves on to sign-in. */
export function selectSchool(school: School) {
  clearAuthToken() // a session never carries over from one school to another
  saveSchool(school)
  update({ school, signedIn: false, notice: null })
}

/** Asks the server to forget a token. Best effort and never awaited: it must
 * not delay or block signing out, and offline it simply cannot be done (the
 * token then expires on its own after 30 days). The header is explicit because
 * the local token is cleared before the request is actually sent. */
function revokeToken(token: string) {
  apiClient
    .post('/api/auth/logout/', null, { headers: { Authorization: `Token ${token}` } })
    .catch(() => undefined)
}

function endSession() {
  const token = getAuthToken()
  if (token) revokeToken(token)
  clearAuthToken()
}

/** Signs out but keeps the school: the next sign-in asks only for email/phone and password. */
export function signOut() {
  endSession()
  update({ signedIn: false, notice: null })
}

/** Local changes still waiting to reach the server. */
export { pendingChanges }

/** Forgets the school and signs out. Refuses while signed in with unsynced
 * changes, so queued work is never lost silently; the caller warns the user
 * and may offer to sync first. */
export async function removeSchool(): Promise<RemoveSchoolResult> {
  if (state.signedIn) {
    const pending = await pendingChanges()
    if (pending > 0) return { removed: false, pending }
  }
  endSession()
  clearSchool()
  update({ school: null, signedIn: false, notice: null })
  return { removed: true }
}

/** Signs in to the saved school with an email or phone number and a password. */
export async function signIn(identifier: string, password: string): Promise<SignInResult> {
  const school = state.school
  if (!school) return { ok: false, reason: 'unknown' }

  let token: string
  try {
    token = await login(school.slug, identifier.trim(), password)
  } catch (error) {
    return failure(error)
  }

  // login() stored the token. Ask who it belongs to before keeping it.
  let account: Account
  try {
    account = (await apiClient.get<Account>('/api/auth/me/')).data
  } catch (error) {
    revokeToken(token)
    clearAuthToken()
    return failure(error)
  }

  if (!STAFF_ROLES.includes(account.role)) {
    revokeToken(token)
    clearAuthToken()
    update({ signedIn: false, notice: 'notStaff' })
    return { ok: false, reason: 'notStaff' }
  }

  let claim: Awaited<ReturnType<typeof claimDeviceForSchool>>
  try {
    claim = await claimDeviceForSchool(school.slug)
  } catch {
    // The local database failed (storage full or blocked): do not leave a
    // session behind that cannot sync, and do not leave the form spinning.
    revokeToken(token)
    clearAuthToken()
    return { ok: false, reason: 'unknown' }
  }
  if (!claim.ok) {
    revokeToken(token)
    clearAuthToken()
    return { ok: false, reason: 'deviceBusy', ownerSlug: claim.ownerSlug }
  }

  update({ signedIn: true, notice: null })
  return { ok: true }
}

function failure(error: unknown): SignInResult {
  if (!isAxiosError(error)) return { ok: false, reason: 'unknown' }
  // No response at all: offline, timed out or unreachable. Never a bad login.
  if (!error.response) return { ok: false, reason: 'offline' }
  const { status } = error.response
  if (status === 429) return { ok: false, reason: 'throttled', retryAfterSeconds: retryAfter(error) }
  if (status === 400 || status === 401) return { ok: false, reason: 'invalid', message: errorMessage(error) }
  return { ok: false, reason: 'unknown' }
}

/** Seconds until the throttle lifts: the Retry-After header when the browser
 * lets us read it, otherwise the number in DRF's "Expected available in N seconds." */
function retryAfter(error: { response?: { headers?: unknown; data?: unknown } }): number | null {
  const headers = error.response?.headers as Record<string, unknown> | undefined
  const header = Number(headers?.['retry-after'])
  if (Number.isFinite(header) && header > 0) return Math.ceil(header)
  const detail = (error.response?.data as { detail?: unknown } | undefined)?.detail
  const match = typeof detail === 'string' ? /(\d+)\s*second/i.exec(detail) : null
  return match ? Number(match[1]) : null
}
