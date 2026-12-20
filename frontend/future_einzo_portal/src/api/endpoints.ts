import { apiClient } from './client'
import type {
  AdmissionRequest,
  Account,
  AuthResponse,
  EditablePage,
  Impersonation,
  PageContent,
  ParentCreated,
  PublicPage,
  SchoolPhoto,
  SchoolSummary,
  Student,
} from './types'

export const tenantApi = {
  /** Which school is served at this host (e.g. "www.idealschool.com" or "localhost:5100")? 404 if none. */
  resolve: (host: string) =>
    apiClient
      .get<{ school: SchoolSummary }>('/api/public/resolve-domain/', { params: { host } })
      .then((r) => r.data),
}

export const authApi = {
  login: (school: string, identifier: string, password: string) =>
    apiClient.post<AuthResponse>('/api/auth/login/', { school, identifier, password }).then((r) => r.data),
  signup: (body: { school: string; full_name: string; email?: string; phone?: string; password: string }) =>
    apiClient.post<AuthResponse>('/api/auth/signup/', body).then((r) => r.data),
  logout: () => apiClient.post('/api/auth/logout/'),
  me: () => apiClient.get<Account>('/api/auth/me/').then((r) => r.data),
}

export const studentsApi = {
  list: (params: Record<string, string> = {}) =>
    apiClient.get<Student[]>('/api/portal/students/', { params }).then((r) => r.data),
  get: (id: string) => apiClient.get<Student>(`/api/portal/students/${id}/`).then((r) => r.data),
  create: (body: Record<string, unknown>) =>
    apiClient.post<Student>('/api/portal/students/', body).then((r) => r.data),
  update: (id: string, body: Record<string, unknown> | FormData) =>
    apiClient.patch<Student>(`/api/portal/students/${id}/`, body).then((r) => r.data),
  requestAdmission: (id: string) =>
    apiClient.post<Student>(`/api/portal/students/${id}/request-admission/`).then((r) => r.data),
}

export const admissionsApi = {
  list: (params: Record<string, string> = {}) =>
    apiClient.get<AdmissionRequest[]>('/api/admissions/', { params }).then((r) => r.data),
  decide: (id: string, decision: 'accepted' | 'rejected', notes: string) =>
    apiClient
      .post<AdmissionRequest>(`/api/admissions/${id}/decide/`, { decision, notes })
      .then((r) => r.data),
}

export const parentsApi = {
  list: () => apiClient.get<Account[]>('/api/admin/parents/').then((r) => r.data),
  create: (body: Record<string, unknown>) =>
    apiClient.post<ParentCreated>('/api/admin/parents/', body).then((r) => r.data),
}

export const impersonationApi = {
  start: (student: string, mode: 'parent' | 'student') =>
    apiClient.post<Impersonation>('/api/impersonation/', { student, mode }).then((r) => r.data),
}

export const pageApi = {
  getPublic: (slug: string) =>
    apiClient.get<PublicPage>(`/api/public/schools/${encodeURIComponent(slug)}/page/`).then((r) => r.data),
  getEditable: () => apiClient.get<EditablePage>('/api/admin/school-page/').then((r) => r.data),
  save: (body: { content: PageContent; logo?: File | null; cover_photo?: File | null }) => {
    const form = new FormData()
    form.append('content', JSON.stringify(body.content))
    if (body.logo) form.append('logo', body.logo)
    if (body.cover_photo) form.append('cover_photo', body.cover_photo)
    return apiClient.patch<EditablePage>('/api/admin/school-page/', form).then((r) => r.data)
  },
}

export const galleryApi = {
  list: () => apiClient.get<SchoolPhoto[]>('/api/admin/school-page/photos/').then((r) => r.data),
  upload: (image: File, captions: { caption_bn?: string; caption_en?: string } = {}) => {
    const form = new FormData()
    form.append('image', image)
    if (captions.caption_bn) form.append('caption_bn', captions.caption_bn)
    if (captions.caption_en) form.append('caption_en', captions.caption_en)
    return apiClient.post<SchoolPhoto>('/api/admin/school-page/photos/', form).then((r) => r.data)
  },
  update: (id: string, body: Partial<Pick<SchoolPhoto, 'caption_bn' | 'caption_en' | 'position'>>) =>
    apiClient.patch<SchoolPhoto>(`/api/admin/school-page/photos/${id}/`, body).then((r) => r.data),
  remove: (id: string) => apiClient.delete(`/api/admin/school-page/photos/${id}/`),
}
