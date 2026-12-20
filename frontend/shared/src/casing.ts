/** The backend speaks snake_case; the offline app's Dexie records use camelCase.
 * Kept dependency-free so the round trip can be tested without a browser. */

export function fromServer(record: Record<string, unknown>): Record<string, unknown> {
  const mapped: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(record)) {
    const camelKey = key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase())
    mapped[camelKey] = value
  }
  return mapped
}

/** Inverse of `fromServer`. Without this a pushed record arrives with keys the
 * serializer ignores, which silently writes blanks and drops soft deletes. */
export function toServer(record: Record<string, unknown>): Record<string, unknown> {
  const mapped: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(record)) {
    const snakeKey = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
    mapped[snakeKey] = value
  }
  return mapped
}
