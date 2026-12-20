import { BLOOD_GROUPS, GRADE_LEVELS } from '@future-einzo/shared'

import type { Role } from './api/types'

export interface NavItem {
  key: string
  label: string
  /** Path under /:schoolSlug/app */
  to: string
  /** Roles that get this entry. Anyone else does not see it at all. */
  roles: Role[]
}

const MANAGERS: Role[] = ['owner', 'admin']
const STAFF: Role[] = ['owner', 'admin', 'teacher']

// One table drives both what the sidebar renders and what each route guard
// allows, so a hidden entry can never still be reachable by URL.
export const STAFF_NAV: NavItem[] = [
  { key: 'students', label: 'Students', to: 'students', roles: STAFF },
  { key: 'admissions', label: 'Admission queue', to: 'admissions', roles: MANAGERS },
  { key: 'add-parent', label: 'Add parent', to: 'add-parent', roles: MANAGERS },
  { key: 'school-page', label: 'School page', to: 'school-page', roles: MANAGERS },
  { key: 'profile', label: 'My profile', to: 'profile', roles: STAFF },
]

export function navFor(role: Role): NavItem[] {
  return STAFF_NAV.filter((item) => item.roles.includes(role))
}

export const isStaff = (role: Role) => role !== 'parent'
export const isManager = (role: Role) => role === 'owner' || role === 'admin'

// The class levels and blood groups are shared with the offline app and the backend's choices.
export const CLASS_OPTIONS = GRADE_LEVELS
export { BLOOD_GROUPS }

export const classLabel = (value?: string) =>
  CLASS_OPTIONS.find((option) => option.value === value)?.label ?? (value || '—')
