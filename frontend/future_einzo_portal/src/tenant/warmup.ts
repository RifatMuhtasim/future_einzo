import type { QueryClient } from '@tanstack/react-query'

import { pageApi } from '../api/endpoints'

const HOST_SLUG_KEY = 'future_einzo_portal_host_slug'
// First path segments that are routes, never school slugs.
const ROUTES = new Set(['', 'login', 'signup', 'app'])

/** Remembers which school this address resolved to, for the next visit. */
export function rememberHostSlug(slug: string | null) {
  try {
    if (slug) localStorage.setItem(HOST_SLUG_KEY, `${window.location.host} ${slug}`)
    else localStorage.removeItem(HOST_SLUG_KEY)
  } catch {
    // Storage unavailable: the warm-up just does not happen.
  }
}

/** The school whose public page is most likely needed first: the one this
 * address resolved to last time, else the first path segment (shared host). */
export function guessSlug(pathname: string, host: string, stored: string | null): string | null {
  if (stored) {
    const [storedHost, slug] = stored.split(' ')
    if (storedHost === host && slug) return slug
  }
  const first = decodeURIComponent(pathname.split('/')[1] ?? '').toLowerCase()
  return ROUTES.has(first) || !/^[a-z0-9-]+$/.test(first) ? null : first
}

/** Starts the public page request alongside the host lookup instead of after
 * it, which removes one round trip from the first paint on slow networks.
 * It only fills the same query cache useSchoolPage reads; which school is
 * shown is still decided by HostGate. */
export function warmSchoolPage(queryClient: QueryClient) {
  let stored: string | null = null
  try {
    stored = localStorage.getItem(HOST_SLUG_KEY)
  } catch {
    stored = null
  }
  const slug = guessSlug(window.location.pathname, window.location.host, stored)
  if (!slug) return
  void queryClient.prefetchQuery({ queryKey: ['public-page', slug], queryFn: () => pageApi.getPublic(slug), staleTime: 60_000, retry: false })
}
