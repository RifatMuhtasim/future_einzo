import { lazy, Suspense } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'

import { useAuth } from './auth/AuthContext'
import { RequireRole, RequireSession } from './auth/guards'
import { LoadingState, SkeletonCards } from './components/ui'
import NotFound from './pages/public/NotFound'
import SchoolHome from './pages/public/SchoolHome'
import { useTenantPaths } from './tenant/useTenant'
import { DomainTenant, HostGate, PathTenant } from './tenant/TenantResolver'

// The school homepage is the only screen in the first download. Sign-in,
// sign-up and the school search are small separate chunks.
const FindSchool = lazy(() => import('./pages/public/FindSchool'))
const LoginPage = lazy(() => import('./pages/public/LoginPage'))
const SignupPage = lazy(() => import('./pages/public/SignupPage'))

// Signed-in screens load on demand, so a visitor on a school's public page
// (often on a slow phone connection) never downloads the staff app.
const AppShell = lazy(() => import('./layouts/AppShell'))
const DashboardPage = lazy(() => import('./pages/staff/DashboardPage'))
const StudentsPage = lazy(() => import('./pages/staff/StudentsPage'))
const StudentDetailPage = lazy(() => import('./pages/staff/StudentDetailPage'))
const ViewAsPage = lazy(() => import('./pages/staff/ViewAsPage'))
const AdmissionQueuePage = lazy(() => import('./pages/staff/AdmissionQueuePage'))
const AddParentPage = lazy(() => import('./pages/staff/AddParentPage'))
const SchoolPageEditor = lazy(() => import('./pages/staff/SchoolPageEditor'))
const ChildrenHome = lazy(() => import('./pages/parent/ChildrenHome'))
const AddChildPage = lazy(() => import('./pages/parent/AddChildPage'))
const ChildPage = lazy(() => import('./pages/parent/ChildPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))

/** Suspense boundary for one lazily loaded screen: the shell stays put while the page loads. */
function Lazy() {
  return (
    <Suspense fallback={<SkeletonCards count={3} />}>
      <Outlet />
    </Suspense>
  )
}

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
      <Route
        path="login"
        element={
          <Suspense fallback={<LoadingState />}>
            <LoginPage />
          </Suspense>
        }
      />
      <Route
        path="signup"
        element={
          <Suspense fallback={<LoadingState />}>
            <SignupPage />
          </Suspense>
        }
      />

      <Route path="app" element={<RequireSession />}>
        <Route
          element={
            <Suspense fallback={null}>
              <AppShell />
            </Suspense>
          }
        >
          <Route element={<Lazy />}>
            <Route index element={<AppHome />} />

            {/* owner / admin / teacher */}
            <Route element={<RequireRole roles={['owner', 'admin', 'teacher']} />}>
              <Route path="dashboard" element={<DashboardPage />} />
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
            <Route
              path="/"
              element={
                <Suspense fallback={<LoadingState />}>
                  <FindSchool />
                </Suspense>
              }
            />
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
