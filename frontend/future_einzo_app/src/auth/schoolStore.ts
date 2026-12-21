/** The school this device belongs to, remembered in localStorage. It is chosen
 * once; the sign-in screen then never asks for it again. */

export const SCHOOL_STORAGE_KEY = 'einzo_app_school'

export interface School {
  /** Sent as the `school` field of the login request. */
  slug: string
  /** Shown in the header. */
  name: string
  /** The school's own portal address (host[:port]) if it has one. */
  domain: string | null
}

export function loadSchool(): School | null {
  try {
    const raw = localStorage.getItem(SCHOOL_STORAGE_KEY)
    if (!raw) return null
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object') return null
    const { slug, name, domain } = value as Record<string, unknown>
    if (typeof slug !== 'string' || !slug || typeof name !== 'string' || !name) return null
    return { slug, name, domain: typeof domain === 'string' && domain ? domain : null }
  } catch {
    // Unreadable or hand-edited storage counts as "no school chosen".
    return null
  }
}

export function saveSchool(school: School): void {
  localStorage.setItem(
    SCHOOL_STORAGE_KEY,
    JSON.stringify({ slug: school.slug, name: school.name, domain: school.domain }),
  )
}

export function clearSchool(): void {
  localStorage.removeItem(SCHOOL_STORAGE_KEY)
}

/** Where a school's own portal lives, for the "parents use the portal" link.
 * `domain` comes from the server, so only a plain host[:port] is accepted. */
export function portalUrl(domain: string | null): string | null {
  const host = domain?.trim() ?? ''
  if (!/^[a-z0-9]([a-z0-9.-]*[a-z0-9])?(:\d{1,5})?$/i.test(host)) return null
  const isLocal = /^(localhost|127\.\d+\.\d+\.\d+)(:\d+)?$/i.test(host)
  return `${isLocal ? 'http' : 'https'}://${host}/`
}
