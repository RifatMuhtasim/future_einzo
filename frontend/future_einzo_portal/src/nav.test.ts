import { describe, expect, it } from 'vitest'

import { PARENT_NAV, STAFF_NAV, classLabel, isManager, isStaff, navFor } from './nav'

describe('navigation per role', () => {
  const keys = (role: Parameters<typeof navFor>[0]) => navFor(role).map((item) => item.key)

  it('gives owners and admins every staff screen', () => {
    for (const role of ['owner', 'admin'] as const) {
      expect(keys(role)).toEqual(['dashboard', 'students', 'admissions', 'add-parent', 'school-page', 'profile'])
    }
  })

  it('hides the manager-only screens from teachers entirely', () => {
    expect(keys('teacher')).toEqual(['dashboard', 'students', 'profile'])
  })

  it('has no staff menu at all for parents (they use their own shell)', () => {
    expect(keys('parent')).toEqual([])
  })

  it('every manager-only entry is limited to owner/admin, so a hidden entry cannot be reached by URL', () => {
    for (const item of navFor('owner')) {
      if (['admissions', 'add-parent', 'school-page'].includes(item.key)) {
        expect(item.roles).toEqual(['owner', 'admin'])
      }
    }
  })
})

describe('phone bottom bar', () => {
  it('never holds more than five entries for any role', () => {
    for (const role of ['owner', 'admin', 'teacher'] as const) {
      expect(navFor(role).filter((item) => item.bottomBar).length).toBeLessThanOrEqual(5)
    }
    expect(PARENT_NAV.filter((item) => item.bottomBar).length).toBeLessThanOrEqual(5)
  })

  it('keeps the parent menu to parents only', () => {
    expect(PARENT_NAV.every((item) => item.roles.length === 1 && item.roles[0] === 'parent')).toBe(true)
    expect(STAFF_NAV.some((item) => item.roles.includes('parent'))).toBe(false)
  })
})

describe('role helpers', () => {
  it('isStaff is everyone except parents', () => {
    expect(['owner', 'admin', 'teacher'].every((r) => isStaff(r as never))).toBe(true)
    expect(isStaff('parent')).toBe(false)
  })

  it('isManager is only owner and admin', () => {
    expect(isManager('owner') && isManager('admin')).toBe(true)
    expect(isManager('teacher') || isManager('parent')).toBe(false)
  })
})

describe('classLabel', () => {
  it('maps known values and falls back safely', () => {
    expect(classLabel('class_3')).toBe('Class 3')
    expect(classLabel('mystery')).toBe('mystery')
    expect(classLabel('')).toBe('—')
    expect(classLabel(undefined)).toBe('—')
  })
})
