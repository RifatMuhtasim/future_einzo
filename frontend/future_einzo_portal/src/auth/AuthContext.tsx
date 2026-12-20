import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { authApi } from '../api/endpoints'
import { UNAUTHORIZED_EVENT, clearAuthToken, getAuthToken, setAuthToken } from '../api/client'
import type { Account } from '../api/types'

interface AuthState {
  account: Account | null
  /** True until the stored token has been checked against the server. */
  loading: boolean
  /** The session could not be checked (server unreachable); the token is kept. */
  loadError: boolean
  login: (school: string, identifier: string, password: string) => Promise<Account>
  signup: (body: Parameters<typeof authApi.signup>[0]) => Promise<Account>
  logout: () => Promise<void>
  /** Re-reads the signed-in account, e.g. after editing the profile. */
  refresh: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [account, setAccount] = useState<Account | null>(null)
  const [loading, setLoading] = useState(() => getAuthToken() !== null)
  const [loadError, setLoadError] = useState(false)

  // Restore the session from a stored token.
  useEffect(() => {
    if (!getAuthToken()) return
    authApi
      .me()
      .then(setAccount)
      .catch((error) => {
        // Only a 401 means the token is dead (the client interceptor has already
        // cleared it). A network error or 5xx must not sign the user out.
        if (axios.isAxiosError(error) && error.response?.status === 401) clearAuthToken()
        else setLoadError(true)
      })
      .finally(() => setLoading(false))
  }, [])

  // Any 401 elsewhere means the token died: drop the session and all cached data.
  useEffect(() => {
    const onUnauthorized = () => {
      setAccount(null)
      queryClient.clear()
    }
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
  }, [queryClient])

  const establish = useCallback(
    (result: { token: string; account: Account }) => {
      queryClient.clear() // never show the previous user's cached data
      setAuthToken(result.token)
      setAccount(result.account)
      return result.account
    },
    [queryClient],
  )

  const login = useCallback(
    async (school: string, identifier: string, password: string) =>
      establish(await authApi.login(school, identifier, password)),
    [establish],
  )
  const signup = useCallback(
    async (body: Parameters<typeof authApi.signup>[0]) => establish(await authApi.signup(body)),
    [establish],
  )
  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // The token may already be dead; the local session ends either way.
    }
    clearAuthToken()
    setAccount(null)
    queryClient.clear()
  }, [queryClient])

  const refresh = useCallback(async () => setAccount(await authApi.me()), [])

  const value = useMemo(
    () => ({ account, loading, loadError, login, signup, logout, refresh }),
    [account, loading, loadError, login, signup, logout, refresh],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}
