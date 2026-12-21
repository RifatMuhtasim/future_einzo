import { createHttpClient, requireBaseUrl } from '@future-einzo/shared'

export const TOKEN_STORAGE_KEY = 'future_einzo_token'

const unauthorizedListeners = new Set<() => void>()

/** Runs `listener` after the API answered 401 to an authenticated call (the
 * shared client has already cleared the token). A network failure is never a
 * 401: no response means no listener call, so going offline cannot sign anyone
 * out. Returns an unsubscribe function. */
export function onUnauthorized(listener: () => void): () => void {
  unauthorizedListeners.add(listener)
  return () => void unauthorizedListeners.delete(listener)
}

const http = createHttpClient({
  baseURL: requireBaseUrl(import.meta.env.VITE_API_BASE_URL),
  tokenStorageKey: TOKEN_STORAGE_KEY,
  timeoutMs: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15000),
  onUnauthorized: () => unauthorizedListeners.forEach((listener) => listener()),
})

export const { apiClient, getAuthToken, setAuthToken, clearAuthToken, login } = http
