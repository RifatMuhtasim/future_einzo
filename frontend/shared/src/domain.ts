/** The vocabulary the backend and both frontends agree on. These mirror the
 * Django choices (`students/constants.py`, `accounts.Role`); a backend test
 * fails if the two sides drift apart. */

export type Role = 'owner' | 'admin' | 'teacher' | 'parent'

/** State of a student's admission, as seen on the Student record. */
export type AdmissionStatus = 'draft' | 'requested' | 'accepted' | 'rejected'

/** State of one admission request in the queue. */
export type RequestStatus = 'pending' | 'accepted' | 'rejected'

export const GRADE_LEVELS = [
  { value: 'play', label: 'Play' },
  { value: 'nursery', label: 'Nursery' },
  { value: 'class_1', label: 'Class 1' },
  { value: 'class_2', label: 'Class 2' },
  { value: 'class_3', label: 'Class 3' },
  { value: 'class_4', label: 'Class 4' },
  { value: 'class_5', label: 'Class 5' },
] as const

export type GradeLevel = (typeof GRADE_LEVELS)[number]['value']

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const

export type BloodGroup = (typeof BLOOD_GROUPS)[number]

export interface SchoolSummary {
  id: number
  name: string
  slug: string
  mode: string
}

export interface Account {
  id: string
  role: Role
  full_name: string
  email: string | null
  phone: string | null
  photo: string | null
  school: SchoolSummary
}

export interface AuthResponse {
  token: string
  expires_at: string
  account: Account
}
