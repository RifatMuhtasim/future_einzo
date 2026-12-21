import { isAxiosError } from 'axios'

import { apiClient } from '../api/client'
import type { School } from './schoolStore'

export type LookupFailure = 'notFound' | 'offline' | 'throttled' | 'server'

export type LookupResult =
  | { ok: true; school: School; address: string | null }
  | { ok: false; reason: LookupFailure }

/** Turns what the user typed into the school's address name: "Sunrise KG" -> "sunrise-kg". */
export function toSlug(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, '-')
}

/** Looks a school up the way the portal's FindSchool does: the public,
 * unauthenticated page endpoint, addressed by the school's slug. There is no
 * name-search endpoint; the slug is the "name" schools publish. */
export async function findSchool(query: string): Promise<LookupResult> {
  const slug = toSlug(query)
  if (!slug) return { ok: false, reason: 'notFound' }
  try {
    const { data } = await apiClient.get<unknown>(
      `/api/public/schools/${encodeURIComponent(slug)}/page/`,
    )
    return parsePage(data)
  } catch (error) {
    if (!isAxiosError(error)) return { ok: false, reason: 'server' }
    if (!error.response) return { ok: false, reason: 'offline' }
    if (error.response.status === 404) return { ok: false, reason: 'notFound' }
    if (error.response.status === 429) return { ok: false, reason: 'throttled' }
    return { ok: false, reason: 'server' }
  }
}

function parsePage(data: unknown): LookupResult {
  const page = (data ?? {}) as { school?: Record<string, unknown>; domain?: unknown }
  const { slug, name, address } = page.school ?? {}
  // An HTML error page or a changed payload must not become a saved school.
  if (typeof slug !== 'string' || !slug || typeof name !== 'string' || !name) {
    return { ok: false, reason: 'server' }
  }
  return {
    ok: true,
    school: { slug, name, domain: typeof page.domain === 'string' && page.domain ? page.domain : null },
    address: typeof address === 'string' && address ? address : null,
  }
}
