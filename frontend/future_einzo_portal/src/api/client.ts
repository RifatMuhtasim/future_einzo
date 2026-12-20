import axios from 'axios'

const TOKEN_STORAGE_KEY = 'future_einzo_portal_token'
export const UNAUTHORIZED_EVENT = 'portal:unauthorized'

const baseURL = import.meta.env.VITE_API_BASE_URL
if (!baseURL) {
  // Without this the requests fall back to the dev server's own origin and
  // return index.html, which surfaces much later as a confusing parse error.
  throw new Error('VITE_API_BASE_URL is not set. Copy .env.example to .env.')
}

export const apiClient = axios.create({
  baseURL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15000),
})

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function setAuthToken(token: string): void {
  localStorage.setItem(TOKEN_STORAGE_KEY, token)
}

export function clearAuthToken(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY)
}

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Token ${token}`
  }
  return config
})

// An expired or revoked token comes back as 401 on any call; tell the auth
// layer so it can drop the session instead of every screen handling it.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const url: string = error?.config?.url ?? ''
    const isLoginAttempt = url.includes('/auth/login/') || url.includes('/auth/signup/')
    if (error?.response?.status === 401 && !isLoginAttempt && getAuthToken()) {
      clearAuthToken()
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    }
    return Promise.reject(error)
  },
)

/** Flattens a DRF error body into one readable message. */
export function errorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (!axios.isAxiosError(error)) return fallback
  if (!error.response) return 'Cannot reach the server. Check your connection and try again.'
  const data = error.response.data as unknown
  if (typeof data === 'string') return fallback
  if (data && typeof data === 'object') {
    const parts: string[] = []
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      const text = Array.isArray(value) ? value.map(String).join(' ') : typeof value === 'string' ? value : null
      if (text) parts.push(key === 'detail' || key === 'non_field_errors' ? text : `${key.replace(/_/g, ' ')}: ${text}`)
    }
    if (parts.length) return parts.join(' ')
  }
  return fallback
}
