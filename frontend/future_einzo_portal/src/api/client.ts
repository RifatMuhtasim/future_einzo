import { createHttpClient, errorMessage, requireBaseUrl } from '@future-einzo/shared'

export const UNAUTHORIZED_EVENT = 'portal:unauthorized'

const http = createHttpClient({
  baseURL: requireBaseUrl(import.meta.env.VITE_API_BASE_URL),
  tokenStorageKey: 'future_einzo_portal_token',
  timeoutMs: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15000),
  // The auth layer listens for this and drops the session, instead of every
  // screen handling an expired token itself.
  onUnauthorized: () => window.dispatchEvent(new Event(UNAUTHORIZED_EVENT)),
})

export const { apiClient, getAuthToken, setAuthToken, clearAuthToken } = http
export { errorMessage }
