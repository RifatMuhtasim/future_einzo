import type { Table } from 'dexie'

import { apiClient } from '../api/client'
import { db, type SyncModelName } from '../db'
import { fromServer, toServer } from '@future-einzo/shared'

const LAST_PULL_KEY = 'lastPulledAt'

/** Maps a backend model name to the Dexie table that mirrors it. Typed loosely
 * because pulled rows are written back generically, one table per model. */
const TABLE_BY_MODEL: Record<SyncModelName, Table<Record<string, unknown>, string>> = {
  Student: db.students as unknown as Table<Record<string, unknown>, string>,
  Skill: db.skills as unknown as Table<Record<string, unknown>, string>,
  ActivitySheet: db.activitySheets as unknown as Table<Record<string, unknown>, string>,
  Answer: db.answers as unknown as Table<Record<string, unknown>, string>,
  Report: db.reports as unknown as Table<Record<string, unknown>, string>,
}

interface PushResult {
  model: SyncModelName
  id: string | null
  status: 'accepted' | 'conflict_skipped' | 'rejected'
  server_updated_at?: string
  detail?: unknown
}

interface PullResponse {
  server_time: string
  changes: Record<SyncModelName, Record<string, unknown>[]>
}

export async function getLastPulledAt(): Promise<string | null> {
  const row = await db.syncMeta.get(LAST_PULL_KEY)
  return row?.value ?? null
}

export async function setLastPulledAt(timestamp: string): Promise<void> {
  await db.syncMeta.put({ key: LAST_PULL_KEY, value: timestamp })
}

/** Sends every queued local change to POST /sync/push, then clears the outbox
 * entries the server accepted or skipped as stale. Rejected entries stay
 * queued: a record whose foreign key has not synced yet succeeds on a retry. */
export async function push(): Promise<PushResult[]> {
  const queued = await db.outbox.orderBy('queuedAt').toArray()
  if (queued.length === 0) {
    return []
  }

  const { data } = await apiClient.post<{ results: PushResult[] }>('/sync/push', {
    changes: queued.map((entry) => ({ model: entry.model, data: entry.payload })),
  })

  const settledIds = queued
    .filter((_, index) => data.results[index]?.status !== 'rejected')
    .map((entry) => entry.localId)
    .filter((localId): localId is number => localId !== undefined)

  await db.outbox.bulkDelete(settledIds)
  return data.results
}

/** Fetches everything changed since the last pull and writes it into Dexie. */
export async function pull(): Promise<PullResponse> {
  const since = await getLastPulledAt()

  const { data } = await apiClient.get<PullResponse>('/sync/pull', {
    params: since ? { since } : undefined,
  })

  for (const [model, records] of Object.entries(data.changes)) {
    const table = TABLE_BY_MODEL[model as SyncModelName]
    if (!table || records.length === 0) {
      continue
    }
    await table.bulkPut(records.map(fromServer))
  }

  await setLastPulledAt(data.server_time)
  return data
}

/** Pushes local work first so the server has it, then pulls what changed. */
export async function syncAll(): Promise<void> {
  await push()
  await pull()
}

/** Applies a change locally and queues it for the next push.
 *
 * Writing to Dexie first is what makes the app usable offline: the edit shows
 * up straight away and reaches the server whenever the device next connects.
 * Pass camelCase fields matching the db types -- they are converted to the
 * backend's snake_case on the way out. */
export async function queueChange(
  model: SyncModelName,
  recordId: string,
  fields: Record<string, unknown>,
): Promise<void> {
  const updatedAt = new Date().toISOString()
  const changed = { ...fields, id: recordId, updatedAt, isDeleted: false }

  const table = TABLE_BY_MODEL[model]
  // One transaction: an edit can never be saved locally without its outbox
  // entry (it would then never reach the server).
  await db.transaction('rw', table, db.outbox, async () => {
    // Merge into the stored record. Writing only the edited fields over it
    // would drop every other field (school, teacher, grade, ...) from the
    // local copy until the next pull, which offline may be a long time.
    const existing = await table.get(recordId)
    await table.put({ ...existing, ...changed })
    // The server gets just what changed (plus id and timestamps): updates are
    // partial there, so untouched fields are not overwritten with stale values.
    await db.outbox.add({
      model,
      recordId,
      payload: toServer(changed),
      queuedAt: updatedAt,
    })
  })
}

/** Soft-deletes a record locally and queues the deletion for the server. */
export async function queueDelete(model: SyncModelName, recordId: string): Promise<void> {
  const updatedAt = new Date().toISOString()
  const table = TABLE_BY_MODEL[model]

  await db.transaction('rw', table, db.outbox, async () => {
    const existing = await table.get(recordId)
    if (!existing) {
      return
    }

    const localRecord = { ...existing, isDeleted: true, updatedAt }
    await table.put(localRecord)
    await db.outbox.add({
      model,
      recordId,
      payload: toServer(localRecord),
      queuedAt: updatedAt,
    })
  })
}
