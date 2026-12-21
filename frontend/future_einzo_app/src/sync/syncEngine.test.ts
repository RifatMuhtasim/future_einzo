import { beforeEach, describe, expect, it, vi } from 'vitest'

import { apiClient } from '../api/client'
import { db } from '../db'
import { getLastPulledAt, pull, push, queueChange, queueDelete, syncAll } from './syncEngine'

// The real Dexie runs against fake-indexeddb; only the HTTP layer is replaced.
vi.mock('../api/client', () => ({ apiClient: { post: vi.fn(), get: vi.fn() } }))

const post = vi.mocked(apiClient.post)
const get = vi.mocked(apiClient.get)

beforeEach(async () => {
  post.mockReset()
  get.mockReset()
  await db.delete()
  await db.open()
})

const ids = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`

describe('queueChange (offline edits)', () => {
  it('writes the record to Dexie first, so it shows immediately with no network', async () => {
    await queueChange('Student', ids(1), { fullName: 'Rina', gradeLevel: 'play' })
    expect(await db.students.get(ids(1))).toMatchObject({ id: ids(1), fullName: 'Rina', gradeLevel: 'play', isDeleted: false })
    expect(post).not.toHaveBeenCalled()
  })

  it('queues a snake_case payload, not camelCase (DRF would silently ignore camelCase)', async () => {
    await queueChange('Student', ids(1), { fullName: 'Rina', dateOfBirth: '2020-01-01' })
    const [entry] = await db.outbox.toArray()
    expect(entry).toMatchObject({ model: 'Student', recordId: ids(1) })
    expect(entry.payload).toMatchObject({ id: ids(1), full_name: 'Rina', date_of_birth: '2020-01-01', is_deleted: false })
    expect(entry.payload).not.toHaveProperty('fullName')
    expect(entry.payload).toHaveProperty('updated_at')
  })

  it('editing one field keeps the record\'s other fields locally (offline, nothing refills them)', async () => {
    await queueChange('Student', ids(1), { fullName: 'Rina', gradeLevel: 'nursery', school: 7, teacher: ids(5) })
    await db.outbox.clear()

    await queueChange('Student', ids(1), { fullName: 'Rina B' })

    expect(await db.students.get(ids(1))).toMatchObject({
      fullName: 'Rina B',
      gradeLevel: 'nursery',
      school: 7,
      teacher: ids(5),
      isDeleted: false,
    })
  })

  it('sends only the edited fields (plus id and timestamps), so stale values never overwrite the server', async () => {
    await queueChange('Student', ids(1), { fullName: 'Rina', gradeLevel: 'nursery', school: 7 })
    await db.outbox.clear()

    await queueChange('Student', ids(1), { fullName: 'Rina B' })

    const [entry] = await db.outbox.toArray()
    expect(Object.keys(entry.payload).sort()).toEqual(['full_name', 'id', 'is_deleted', 'updated_at'])
  })

  it('keeps one outbox entry per edit, oldest first', async () => {
    await queueChange('Student', ids(1), { fullName: 'A' })
    await queueChange('Student', ids(1), { fullName: 'B' })
    const entries = await db.outbox.orderBy('queuedAt').toArray()
    expect(entries.map((e) => e.payload.full_name)).toEqual(['A', 'B'])
  })

  it('routes each model to its own table', async () => {
    await queueChange('Skill', ids(2), { name: 'Counting' })
    await queueChange('Answer', ids(3), { activitySheet: ids(4), student: ids(1), content: {} })
    expect(await db.skills.get(ids(2))).toMatchObject({ name: 'Counting' })
    expect(await db.answers.get(ids(3))).toMatchObject({ activitySheet: ids(4) })
    expect(await db.students.count()).toBe(0)
  })
})

describe('queueDelete (soft delete)', () => {
  it('keeps the row but marks it deleted, and queues is_deleted for the server', async () => {
    await queueChange('Student', ids(1), { fullName: 'Rina' })
    await db.outbox.clear()
    await queueDelete('Student', ids(1))

    expect(await db.students.get(ids(1))).toMatchObject({ fullName: 'Rina', isDeleted: true })
    const [entry] = await db.outbox.toArray()
    expect(entry.payload).toMatchObject({ id: ids(1), full_name: 'Rina', is_deleted: true })
  })

  it('does nothing for a record that does not exist', async () => {
    await queueDelete('Student', ids(9))
    expect(await db.outbox.count()).toBe(0)
  })
})

describe('push', () => {
  it('makes no request when there is nothing queued', async () => {
    expect(await push()).toEqual([])
    expect(post).not.toHaveBeenCalled()
  })

  it('sends queued changes in order as {model, data}', async () => {
    await queueChange('Student', ids(1), { fullName: 'A' })
    await queueChange('Skill', ids(2), { name: 'S' })
    post.mockResolvedValue({ data: { results: [{ model: 'Student', id: ids(1), status: 'accepted' }, { model: 'Skill', id: ids(2), status: 'accepted' }] } })

    await push()

    const [url, body] = post.mock.calls[0] as [string, { changes: { model: string; data: Record<string, unknown> }[] }]
    expect(url).toBe('/sync/push')
    expect(body.changes.map((c) => c.model)).toEqual(['Student', 'Skill'])
    expect(body.changes[0].data).toMatchObject({ full_name: 'A' })
  })

  it('clears accepted and conflict-skipped entries but KEEPS rejected ones for a later retry', async () => {
    await queueChange('Student', ids(1), { fullName: 'accepted' })
    await queueChange('Student', ids(2), { fullName: 'stale' })
    await queueChange('Answer', ids(3), { student: ids(8), activitySheet: ids(7), content: {} })
    post.mockResolvedValue({
      data: {
        results: [
          { model: 'Student', id: ids(1), status: 'accepted' },
          { model: 'Student', id: ids(2), status: 'conflict_skipped' },
          { model: 'Answer', id: ids(3), status: 'rejected', detail: { student: ['does not exist'] } },
        ],
      },
    })

    await push()

    const left = await db.outbox.toArray()
    expect(left).toHaveLength(1)
    expect(left[0]).toMatchObject({ model: 'Answer', recordId: ids(3) })
  })

  it('leaves the whole outbox intact when the request fails (offline)', async () => {
    await queueChange('Student', ids(1), { fullName: 'A' })
    post.mockRejectedValue(new Error('Network Error'))
    await expect(push()).rejects.toThrow('Network Error')
    expect(await db.outbox.count()).toBe(1)
  })
})

describe('pull', () => {
  const response = (changes: Record<string, unknown[]>, server_time = '2026-12-20T10:00:00Z') => ({
    data: { server_time, changes: { Student: [], Skill: [], ActivitySheet: [], Answer: [], Report: [], ...changes } },
  })

  it('writes pulled snake_case records into the right tables as camelCase', async () => {
    get.mockResolvedValue(response({
      Student: [{ id: ids(1), full_name: 'Rina', blood_group: 'O+', admission_status: 'accepted', updated_at: 't1', is_deleted: false }],
      Skill: [{ id: ids(2), name: 'Counting', updated_at: 't1', is_deleted: false }],
    }))

    await pull()

    expect(await db.students.get(ids(1))).toMatchObject({ fullName: 'Rina', bloodGroup: 'O+', admissionStatus: 'accepted', isDeleted: false })
    expect(await db.skills.get(ids(2))).toMatchObject({ name: 'Counting' })
  })

  it('applies soft deletes that arrive from the server', async () => {
    await db.students.put({ id: ids(1), fullName: 'Rina', updatedAt: 't0', isDeleted: false, school: 1 })
    get.mockResolvedValue(response({ Student: [{ id: ids(1), full_name: 'Rina', school: 1, updated_at: 't1', is_deleted: true }] }))
    await pull()
    expect((await db.students.get(ids(1)))?.isDeleted).toBe(true)
  })

  it('asks for everything the first time, then only what changed since the last pull', async () => {
    get.mockResolvedValue(response({}, '2026-12-20T10:00:00Z'))
    await pull()
    expect(get.mock.calls[0][1]).toEqual({ params: undefined })
    expect(await getLastPulledAt()).toBe('2026-12-20T10:00:00Z')

    get.mockResolvedValue(response({}, '2026-12-20T11:00:00Z'))
    await pull()
    expect(get.mock.calls[1][1]).toEqual({ params: { since: '2026-12-20T10:00:00Z' } })
    expect(await getLastPulledAt()).toBe('2026-12-20T11:00:00Z')
  })

  it('does not advance the pull cursor when the request fails', async () => {
    get.mockResolvedValue(response({}, '2026-12-20T10:00:00Z'))
    await pull()
    get.mockRejectedValue(new Error('Network Error'))
    await expect(pull()).rejects.toThrow()
    expect(await getLastPulledAt()).toBe('2026-12-20T10:00:00Z')
  })

  it('ignores models this client does not know about instead of crashing', async () => {
    get.mockResolvedValue(response({ Mystery: [{ id: ids(1) }] }))
    await expect(pull()).resolves.toBeDefined()
  })
})

describe('syncAll', () => {
  it('pushes local work before pulling, so the server has it first', async () => {
    const order: string[] = []
    await queueChange('Student', ids(1), { fullName: 'A' })
    post.mockImplementation(async () => { order.push('push'); return { data: { results: [{ model: 'Student', id: ids(1), status: 'accepted' }] } } })
    get.mockImplementation(async () => { order.push('pull'); return { data: { server_time: 't', changes: {} } } })
    await syncAll()
    expect(order).toEqual(['push', 'pull'])
  })
})

describe('local database schema', () => {
  it('can filter on isDeleted (it is not an index: IndexedDB rejects boolean keys)', async () => {
    await db.students.bulkPut([
      { id: ids(1), fullName: 'live', updatedAt: 't', isDeleted: false, school: 1 },
      { id: ids(2), fullName: 'gone', updatedAt: 't', isDeleted: true, school: 1 },
    ])
    const live = await db.students.filter((s) => !s.isDeleted).toArray()
    expect(live.map((s) => s.fullName)).toEqual(['live'])
    // The root cause: a boolean index makes every where('isDeleted') query throw DataError.
    for (const table of db.tables) {
      expect(table.schema.idxByName, table.name).not.toHaveProperty('isDeleted')
    }
  })

  it('indexes the portal profile fields added in schema version 3', async () => {
    await db.students.bulkPut([
      { id: ids(1), fullName: 'a', updatedAt: 't', isDeleted: false, school: 1, admissionStatus: 'accepted', requestedClass: 'play' },
      { id: ids(2), fullName: 'b', updatedAt: 't', isDeleted: false, school: 1, admissionStatus: 'draft', requestedClass: 'nursery' },
    ])
    expect((await db.students.where('admissionStatus').equals('accepted').toArray()).map((s) => s.fullName)).toEqual(['a'])
    expect((await db.students.where('requestedClass').equals('nursery').toArray()).map((s) => s.fullName)).toEqual(['b'])
    expect(db.verno).toBe(3)
  })
})
