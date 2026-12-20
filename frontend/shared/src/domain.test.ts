import { describe, expect, it } from 'vitest'

import { BLOOD_GROUPS, GRADE_LEVELS } from './domain'

describe('domain vocabulary', () => {
  it('lists the class levels in teaching order, each with a label', () => {
    expect(GRADE_LEVELS.map((g) => g.value)).toEqual(['play', 'nursery', 'class_1', 'class_2', 'class_3', 'class_4', 'class_5'])
    expect(GRADE_LEVELS.every((g) => g.label.length > 0)).toBe(true)
  })

  it('has no duplicate values', () => {
    expect(new Set(GRADE_LEVELS.map((g) => g.value)).size).toBe(GRADE_LEVELS.length)
    expect(new Set(BLOOD_GROUPS).size).toBe(BLOOD_GROUPS.length)
  })

  it('lists the eight blood groups', () => {
    expect([...BLOOD_GROUPS]).toEqual(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])
  })
})
