import { Navigate, Route, Routes } from 'react-router-dom'

import { useAuth } from './auth/AuthContext'
import { RequireRole, RequireSession } from './auth/guards'
import { homePath } from './auth/paths'
import AppShell from './layouts/AppShell'
import ProfilePage from './pages/ProfilePage'
import AddChildPage from './pages/parent/AddChildPage'
import ChildPage from './pages/parent/ChildPage'
import ChildrenHome from './pages/parent/ChildrenHome'
import FindSchool from './pages/public/FindSchool'
import LoginPage from './pages/public/LoginPage'
import SchoolHome from './pages/public/SchoolHome'
import SignupPage from './pages/public/SignupPage'
import AddParentPage from './pages/staff/AddParentPage'
import AdmissionQueuePage from './pages/staff/AdmissionQueuePage'
import SchoolPageEditor from './pages/staff/SchoolPageEditor'
import StudentDetailPage from './pages/staff/StudentDetailPage'
import StudentsPage from './pages/staff/StudentsPage'
import ViewAsPage from './pages/staff/ViewAsPage'

function AppHome() {
  const { account } = useAuth()
  return account ? <Navigate to={homePath(account)} replace /> : null
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FindSchool />} />
      <Route path="/:schoolSlug" element={<SchoolHome />} />
      <Route path="/:schoolSlug/login" element={<LoginPage />} />
      <Route path="/:schoolSlug/signup" element={<SignupPage />} />

      <Route path="/:schoolSlug/app" element={<RequireSession />}>
        <Route element={<AppShell />}>
          <Route index element={<AppHome />} />

          {/* owner / admin / teacher */}
          <Route element={<RequireRole roles={['owner', 'admin', 'teacher']} />}>
            <Route path="students" element={<StudentsPage />} />
            <Route path="students/:studentId" element={<StudentDetailPage />} />
            <Route path="view-as/:studentId" element={<ViewAsPage />} />
          </Route>

          {/* owner / admin only: not in the teacher's nav and not reachable by URL */}
          <Route element={<RequireRole roles={['owner', 'admin']} />}>
            <Route path="admissions" element={<AdmissionQueuePage />} />
            <Route path="add-parent" element={<AddParentPage />} />
            <Route path="school-page" element={<SchoolPageEditor />} />
          </Route>

          {/* parent */}
          <Route element={<RequireRole roles={['parent']} />}>
            <Route path="children" element={<ChildrenHome />} />
            <Route path="children/new" element={<AddChildPage />} />
            <Route path="children/:childId" element={<ChildPage />} />
          </Route>

          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
