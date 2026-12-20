import { describe, expect, it } from 'vitest'

import { fromServer, toServer } from './casing'

describe('fromServer (snake_case -> camelCase)', () => {
  it('converts every key of a pulled record', () => {
    expect(
      fromServer({ id: 'u1', full_name: 'Rina', date_of_birth: '2020-01-01', updated_at: 't', is_deleted: false }),
    ).toEqual({ id: 'u1', fullName: 'Rina', dateOfBirth: '2020-01-01', updatedAt: 't', isDeleted: false })
  })

  it('handles the fields added for the portal profile', () => {
    expect(
      fromServer({ blood_group: 'O+', requested_class: 'nursery', admission_status: 'requested', parent: 'p1' }),
    ).toEqual({ bloodGroup: 'O+', requestedClass: 'nursery', admissionStatus: 'requested', parent: 'p1' })
  })

  it('leaves values untouched, including nested objects (only top-level keys are renamed)', () => {
    const content = { some_key: [1, 2], nested_value: { inner_key: true } }
    expect(fromServer({ content })).toEqual({ content })
  })

  it('leaves already-camelCase and single-word keys alone', () => {
    expect(fromServer({ id: 'x', fullName: 'y' })).toEqual({ id: 'x', fullName: 'y' })
  })
})

describe('toServer (camelCase -> snake_case)', () => {
  it('converts every key of a local record, including soft deletes', () => {
    expect(toServer({ id: 'u1', fullName: 'Rina', updatedAt: 't', isDeleted: true })).toEqual({
      id: 'u1', full_name: 'Rina', updated_at: 't', is_deleted: true,
    })
  })

  it('is the inverse of fromServer for every field the models use', () => {
    const server = {
      id: 'u1', full_name: 'A', date_of_birth: null, grade_level: 'g', school: 1, teacher: 't', blood_group: 'A+',
      requested_class: 'class_1', admission_status: 'accepted', parent: 'p', updated_at: 'x', is_deleted: false,
      activity_sheet: 'a', student: 's', submitted_at: null, period_start: null, period_end: null,
    }
    expect(toServer(fromServer(server))).toEqual(server)
  })

  it('round-trips the other direction too', () => {
    const local = { fullName: 'A', requestedClass: 'play', admissionStatus: 'draft', isDeleted: false }
    expect(fromServer(toServer(local))).toEqual(local)
  })

  it('does not mutate its input', () => {
    const local = Object.freeze({ fullName: 'A', isDeleted: false })
    expect(() => toServer(local)).not.toThrow()
    expect(local).toEqual({ fullName: 'A', isDeleted: false })
  })
})
