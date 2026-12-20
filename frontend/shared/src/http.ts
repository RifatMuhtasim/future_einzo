import axios, { type AxiosInstance } from 'axios'

export interface HttpClientOptions {
  baseURL: string
  /** localStorage key for the token. Each app uses its own, so the two never read each other's session. */
  tokenStorageKey: string
  timeoutMs?: number
  /** Called after a 401 on an authenticated call (never for login/signup). The
   * token has already been cleared. Omit it and a 401 leaves the token alone. */
  onUnauthorized?: () => void
}

export interface HttpClient {
  apiClient: AxiosInstance
  getAuthToken: () => string | null
  setAuthToken: (token: string) => void
  clearAuthToken: () => void
  /** Signs in to one school and stores the token. Login is always scoped to a
   * school (its slug): the same email can exist at several schools. */
  login: (school: string, identifier: string, password: string) => Promise<string>
}

/** Fails at startup rather than letting requests fall back to the dev server's
 * own origin, which returns index.html and surfaces much later as a confusing
 * parse error. Pass `import.meta.env.VITE_API_BASE_URL`. */
export function requireBaseUrl(value: string | undefined): string {
  if (!value) throw new Error('VITE_API_BASE_URL is not set. Copy .env.example to .env.')
  return value
}

export function createHttpClient({ baseURL, tokenStorageKey, timeoutMs = 15000, onUnauthorized }: HttpClientOptions): HttpClient {
  const apiClient = axios.create({ baseURL, timeout: timeoutMs })

  const getAuthToken = () => localStorage.getItem(tokenStorageKey)
  const setAuthToken = (token: string) => localStorage.setItem(tokenStorageKey, token)
  const clearAuthToken = () => localStorage.removeItem(tokenStorageKey)

  apiClient.interceptors.request.use((config) => {
    const token = getAuthToken()
    if (token) config.headers.Authorization = `Token ${token}`
    return config
  })

  if (onUnauthorized) {
    // An expired or revoked token comes back as 401 on any call; tell the app
    // so it can drop the session instead of every screen handling it.
    apiClient.interceptors.response.use(
      (response) => response,
      (error) => {
        const url: string = error?.config?.url ?? ''
        const isLoginAttempt = url.includes('/auth/login/') || url.includes('/auth/signup/')
        if (error?.response?.status === 401 && !isLoginAttempt && getAuthToken()) {
          clearAuthToken()
          onUnauthorized()
        }
        return Promise.reject(error)
      },
    )
  }

  const login = async (school: string, identifier: string, password: string) => {
    const { data } = await apiClient.post<{ token: string }>('/api/auth/login/', { school, identifier, password })
    setAuthToken(data.token)
    return data.token
  }

  return { apiClient, getAuthToken, setAuthToken, clearAuthToken, login }
}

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
