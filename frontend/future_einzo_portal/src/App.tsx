import { Navigate, Route, Routes } from 'react-router-dom'

import { useAuth } from './auth/AuthContext'
import { RequireRole, RequireSession } from './auth/guards'
import AppShell from './layouts/AppShell'
import ProfilePage from './pages/ProfilePage'
import AddChildPage from './pages/parent/AddChildPage'
import ChildPage from './pages/parent/ChildPage'
import ChildrenHome from './pages/parent/ChildrenHome'
import FindSchool from './pages/public/FindSchool'
import LoginPage from './pages/public/LoginPage'
import SchoolHome from './pages/public/SchoolHome'
import NotFound from './pages/public/NotFound'
import SignupPage from './pages/public/SignupPage'
import { useTenantPaths } from './tenant/useTenant'
import { DomainTenant, HostGate, PathTenant } from './tenant/TenantResolver'
import AddParentPage from './pages/staff/AddParentPage'
import AdmissionQueuePage from './pages/staff/AdmissionQueuePage'
import SchoolPageEditor from './pages/staff/SchoolPageEditor'
import StudentDetailPage from './pages/staff/StudentDetailPage'
import StudentsPage from './pages/staff/StudentsPage'
import ViewAsPage from './pages/staff/ViewAsPage'

function AppHome() {
  const { account } = useAuth()
  const paths = useTenantPaths()
  return account ? <Navigate to={paths.landing(account)} replace /> : null
}

/** The pages of one school. Paths are relative, so the same tree is mounted
 * at "/" when the school owns the domain and at "/:schoolSlug" on the shared host. */
function SchoolRoutes() {
  return (
    <Routes>
      <Route index element={<SchoolHome />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="signup" element={<SignupPage />} />

      <Route path="app" element={<RequireSession />}>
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

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default function App() {
  return (
    <HostGate>
      {(hostSchool) =>
        hostSchool ? (
          // www.idealschool.com (or localhost:5100 in development): the address
          // itself says which school this is, so there is no slug in the URL.
          <DomainTenant slug={hostSchool.slug}>
            <SchoolRoutes />
          </DomainTenant>
        ) : (
          // Shared portal host: the school is the first path segment.
          <Routes>
            <Route path="/" element={<FindSchool />} />
            <Route
              path="/:schoolSlug/*"
              element={
                <PathTenant>
                  <SchoolRoutes />
                </PathTenant>
              }
            />
          </Routes>
        )
      }
    </HostGate>
  )
}
