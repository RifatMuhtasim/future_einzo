import axios from 'axios'

const TOKEN_STORAGE_KEY = 'future_einzo_token'

const baseURL = import.meta.env.VITE_API_BASE_URL
if (!baseURL) {
  // Without this the requests fall back to the dev server's own origin and
  // return index.html, which surfaces much later as a confusing parse error.
  throw new Error('VITE_API_BASE_URL is not set. Copy .env.example to .env.')
}

export const apiClient = axios.create({
  baseURL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15000),
  headers: { 'Content-Type': 'application/json' },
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

/** Exchanges teacher credentials for a DRF auth token. */
export async function login(username: string, password: string): Promise<string> {
  const { data } = await apiClient.post<{ token: string }>('/api/auth/token/', {
    username,
    password,
  })
  setAuthToken(data.token)
  return data.token
}
