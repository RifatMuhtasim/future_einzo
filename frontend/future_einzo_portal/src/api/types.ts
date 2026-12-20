export type Role = 'owner' | 'admin' | 'teacher' | 'parent'
export type AdmissionStatus = 'draft' | 'requested' | 'accepted' | 'rejected'
export type RequestStatus = 'pending' | 'accepted' | 'rejected'
export type Locale = 'bn' | 'en'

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

export interface LatestAdmission {
  id: string
  status: RequestStatus
  requested_class: string
  decided_at: string | null
  notes: string
}

export interface Student {
  id: string
  full_name: string
  date_of_birth: string | null
  grade_level: string
  photo: string | null
  blood_group: string
  parent: string | null
  parent_name: string | null
  requested_class?: string
  /** Absent for teachers: they never see admission data. */
  admission_status?: AdmissionStatus
  latest_admission?: LatestAdmission | null
  school: number
  updated_at: string
}

export interface AdmissionRequest {
  id: string
  student: string
  student_name: string
  student_photo: string | null
  blood_group: string
  parent: { id: string; full_name: string; email: string | null; phone: string | null } | null
  requested_class: string
  status: RequestStatus
  decided_by_name: string | null
  decided_at: string | null
  notes: string
  created_at: string
}

export interface ParentCreated extends Account {
  temporary_password?: string
  students: Student[]
}

export interface Activity {
  title?: string
  description?: string
}
export interface LocaleContent {
  headline?: string
  about?: string
  activities?: Activity[]
}
export type PageContent = Partial<Record<Locale, LocaleContent>>

export interface PublicPage {
  school: { name: string; slug: string; mode: string; address: string }
  /** The school's own address (e.g. www.idealschool.com or localhost:5100), if one is connected. */
  domain: string | null
  logo: string | null
  cover_photo: string | null
  content: PageContent
}

export interface EditablePage {
  logo: string | null
  cover_photo: string | null
  content: PageContent
  /** Addresses the school's portal is served at. Connected by the platform operator. */
  domains: string[]
  updated_at: string
}

export interface Impersonation {
  log: { id: string; mode: 'parent' | 'student'; created_at: string; student_name: string }
  parent: { id: string; full_name: string; email: string | null; phone: string | null } | null
}
