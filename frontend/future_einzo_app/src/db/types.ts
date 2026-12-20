/** Local mirrors of the backend's syncable models.
 * Every record carries the same three sync columns as the server:
 * a UUID `id`, an `updatedAt` timestamp and an `isDeleted` soft-delete flag. */

export interface SyncFields {
  id: string
  updatedAt: string
  isDeleted: boolean
}

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'

export type RequestedClass =
  | 'play'
  | 'nursery'
  | 'class_1'
  | 'class_2'
  | 'class_3'
  | 'class_4'
  | 'class_5'

export type AdmissionStatus = 'draft' | 'requested' | 'accepted' | 'rejected'

export interface Student extends SyncFields {
  fullName: string
  dateOfBirth?: string | null
  gradeLevel?: string
  school: number
  /** Account id (UUID) of the teacher. */
  teacher?: string | null
  /** Server-managed: set from the parent portal, read-only offline. */
  photo?: string | null
  bloodGroup?: BloodGroup | ''
  /** Server-managed: the parent's Account id. */
  parent?: string | null
  requestedClass?: RequestedClass | ''
  /** Server-managed: changed only by the admission workflow. */
  admissionStatus?: AdmissionStatus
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
