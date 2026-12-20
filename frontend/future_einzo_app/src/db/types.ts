/** Local mirrors of the backend's syncable models.
 * Every record carries the same three sync columns as the server:
 * a UUID `id`, an `updatedAt` timestamp and an `isDeleted` soft-delete flag. */

export interface SyncFields {
  id: string
  updatedAt: string
  isDeleted: boolean
}

export interface Student extends SyncFields {
  fullName: string
  dateOfBirth?: string | null
  gradeLevel?: string
  school: number
  teacher?: number | null
}

export interface Skill extends SyncFields {
  name: string
  subject?: string
  description?: string
}

export interface ActivitySheet extends SyncFields {
  title: string
  subject?: string
  skills: string[]
  content: Record<string, unknown>
}

export interface Answer extends SyncFields {
  activitySheet: string
  student: string
  content: Record<string, unknown>
  submittedAt?: string | null
}

export interface Report extends SyncFields {
  student: string
  periodStart?: string | null
  periodEnd?: string | null
  summary?: string
  data: Record<string, unknown>
}

/** Names of the syncable models, matching the backend's sync registry keys. */
export type SyncModelName = 'Student' | 'Skill' | 'ActivitySheet' | 'Answer' | 'Report'

/** A local change waiting to be pushed to the server. */
export interface OutboxEntry {
  localId?: number
  model: SyncModelName
  recordId: string
  payload: Record<string, unknown>
  queuedAt: string
}

/** Single-row table holding sync bookkeeping, e.g. the last pull timestamp. */
export interface SyncMeta {
  key: string
  value: string
}
