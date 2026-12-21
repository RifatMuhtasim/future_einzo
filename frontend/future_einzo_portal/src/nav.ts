import { BLOOD_GROUPS, GRADE_LEVELS } from '@future-einzo/shared'

import type { Role } from './api/types'
import type { Dict } from './i18n/strings'

/** Icon names are resolved to components by the shells, so this table stays plain data. */
export type NavIcon = 'dashboard' | 'students' | 'admissions' | 'add-parent' | 'school-page' | 'profile' | 'children' | 'add-child'

export interface NavItem {
  key: string
  /** Key into the `nav` section of the i18n dictionary. */
  labelKey: keyof Dict['nav']
  /** Path under <tenant base>/app */
  to: string
  /** Roles that get this entry. Anyone else does not see it at all. */
  roles: Role[]
  icon: NavIcon
  /** Shown in the phone bottom bar (max five). Others stay in the account menu. */
  bottomBar: boolean
}

const MANAGERS: Role[] = ['owner', 'admin']
const STAFF: Role[] = ['owner', 'admin', 'teacher']

// One table drives both what the sidebar renders and what each route guard
// allows, so a hidden entry can never still be reachable by URL.
export const STAFF_NAV: NavItem[] = [
  { key: 'dashboard', labelKey: 'dashboard', to: 'dashboard', roles: STAFF, icon: 'dashboard', bottomBar: true },
  { key: 'students', labelKey: 'students', to: 'students', roles: STAFF, icon: 'students', bottomBar: true },
  { key: 'admissions', labelKey: 'admissions', to: 'admissions', roles: MANAGERS, icon: 'admissions', bottomBar: true },
  { key: 'add-parent', labelKey: 'addParent', to: 'add-parent', roles: MANAGERS, icon: 'add-parent', bottomBar: true },
  { key: 'school-page', labelKey: 'schoolPage', to: 'school-page', roles: MANAGERS, icon: 'school-page', bottomBar: true },
  { key: 'profile', labelKey: 'profile', to: 'profile', roles: STAFF, icon: 'profile', bottomBar: false },
]

/** The parent's menu. Their children are listed in the sidebar too. */
export const PARENT_NAV: NavItem[] = [
  { key: 'children', labelKey: 'children', to: 'children', roles: ['parent'], icon: 'children', bottomBar: true },
  { key: 'add-child', labelKey: 'addChild', to: 'children/new', roles: ['parent'], icon: 'add-child', bottomBar: true },
  { key: 'profile', labelKey: 'profile', to: 'profile', roles: ['parent'], icon: 'profile', bottomBar: true },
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
