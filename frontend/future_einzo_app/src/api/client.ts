import { createHttpClient, requireBaseUrl } from '@future-einzo/shared'

const http = createHttpClient({
  baseURL: requireBaseUrl(import.meta.env.VITE_API_BASE_URL),
  tokenStorageKey: 'future_einzo_token',
  timeoutMs: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15000),
})

export const { apiClient, getAuthToken, setAuthToken, clearAuthToken, login } = http
