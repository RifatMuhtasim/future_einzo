import type { Account, AdmissionStatus, RequestStatus } from '@future-einzo/shared'

// The vocabulary shared with the offline app lives in @future-einzo/shared.
export type { Account, AdmissionStatus, AuthResponse, RequestStatus, Role, SchoolSummary } from '@future-einzo/shared'
export type Locale = 'bn' | 'en'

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
export interface Stat {
  value?: string
  label?: string
}
export interface Notice {
  title?: string
  body?: string
  /** YYYY-MM-DD */
  date?: string
}
export interface Faq {
  question?: string
  answer?: string
}
export interface Welcome {
  name?: string
  role?: string
  message?: string
}
export interface Admission {
  intro?: string
  steps?: string[]
  documents?: string[]
}
/** One language's text. Every key is optional (see accounts/page_content.py). */
export interface LocaleContent {
  headline?: string
  tagline?: string
  about?: string
  mission?: string
  welcome?: Welcome
  /** Shown as "Programs" on the homepage. */
  activities?: Activity[]
  /** Replaces the standard "how learning works" introduction. */
  learning?: string
  stats?: Stat[]
  notices?: Notice[]
  admission?: Admission
  faq?: Faq[]
  address?: string
  hours?: string
}

export const SOCIAL_NETWORKS = ['facebook', 'youtube', 'instagram', 'x', 'linkedin', 'tiktok', 'whatsapp', 'website'] as const
export type SocialNetwork = (typeof SOCIAL_NETWORKS)[number]

export interface PageContent {
  theme?: { accent?: string }
  /** GRADE_LEVELS values the school teaches. */
  grades?: string[]
  contact?: { phone?: string; email?: string; map_url?: string }
  social?: { network: SocialNetwork; url: string }[]
  bn?: LocaleContent
  en?: LocaleContent
}

export interface GalleryPhoto {
  id: string
  url: string
  thumbnail: string
  width: number
  height: number
  caption: { bn: string; en: string }
}

export interface PublicPage {
  school: { name: string; slug: string; mode: string; address: string }
  /** The school's own address (e.g. www.idealschool.com or localhost:5100), if one is connected. */
  domain: string | null
  logo: string | null
  cover_photo: string | null
  content: PageContent
  /** Absent from responses of an older API. */
  gallery?: GalleryPhoto[]
}

export interface EditablePage {
  logo: string | null
  cover_photo: string | null
  content: PageContent
  /** Addresses the school's portal is served at. Connected by the platform operator. */
  domains: string[]
  updated_at: string
}

/** A gallery photo as the owner/admin editor sees it. */
export interface SchoolPhoto {
  id: string
  image: string
  thumbnail: string | null
  width: number
  height: number
  caption_bn: string
  caption_en: string
  position: number
  created_at: string
}

export interface Impersonation {
  log: { id: string; mode: 'parent' | 'student'; created_at: string; student_name: string }
  parent: { id: string; full_name: string; email: string | null; phone: string | null } | null
}
