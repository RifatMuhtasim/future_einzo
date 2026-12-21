import { db } from '../db'

/** syncMeta key remembering which school the data in Dexie belongs to. */
const DATA_SCHOOL_KEY = 'dataSchool'

export type ClaimResult = { ok: true } | { ok: false; ownerSlug: string }

/** Called after a successful sign-in. The local database holds one school's
 * students and reports; a teacher who switches this device to another school
 * must not see (or push) the previous school's records.
 *
 * - Same school, or no recorded owner yet: keep everything.
 * - Different school and nothing queued: wipe the local copy; the next pull
 *   refills it from the right school (the server is the source of truth).
 * - Different school but changes still queued: refuse, because wiping would
 *   silently destroy unsynced work. The caller tells the user to go back to
 *   that school and sync first. */
export async function claimDeviceForSchool(slug: string): Promise<ClaimResult> {
  const owner = (await db.syncMeta.get(DATA_SCHOOL_KEY))?.value
  if (owner && owner !== slug) {
    if ((await db.outbox.count()) > 0) return { ok: false, ownerSlug: owner }
    // Local cache only: nothing is queued, so no delete reaches the server.
    await db.transaction('rw', db.tables, async () => {
      for (const table of db.tables) await table.clear()
    })
  }
  await db.syncMeta.put({ key: DATA_SCHOOL_KEY, value: slug })
  return { ok: true }
}

/** How many local changes have not reached the server yet. */
export function pendingChanges(): Promise<number> {
  return db.outbox.count()
}
