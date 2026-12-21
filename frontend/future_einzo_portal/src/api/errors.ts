import axios from 'axios'

/** True when the request never got an answer (offline, DNS, timeout). */
export function isNetworkError(error: unknown): boolean {
  return axios.isAxiosError(error) && !error.response
}

/** DRF field errors ({"full_name": ["..."]}) as {field: first message}, so a
 * form can show each one under its own input. Anything else gives {}. */
export function fieldErrors(error: unknown): Record<string, string> {
  if (!axios.isAxiosError(error)) return {}
  const data = error.response?.data
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {}
  const out: Record<string, string> = {}
  for (const [field, value] of Object.entries(data as Record<string, unknown>)) {
    if (field === 'detail' || field === 'non_field_errors') continue
    const first = Array.isArray(value) ? value[0] : value
    if (typeof first === 'string') out[field] = first
  }
  return out
}
