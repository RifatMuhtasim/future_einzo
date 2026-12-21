import { Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom'

import { RequireSession } from './auth/RequireSession'
import { AppHeader } from './components/AppHeader'
import { SyncBar } from './components/SyncBar'
import { useStrings } from './i18n'
import { ActivitySheetsPage } from './pages/ActivitySheetsPage'
import { HomePage } from './pages/HomePage'
import { ReportsPage } from './pages/ReportsPage'
import { ScanPage } from './pages/ScanPage'
import { StudentsPage } from './pages/StudentsPage'

/** Sync status and navigation: only ever rendered for a signed-in user. */
function SignedInLayout() {
  const t = useStrings()
  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/students', label: t.nav.students },
    { to: '/sheets', label: t.nav.sheets },
    { to: '/scan', label: t.nav.scan },
    { to: '/reports', label: t.nav.reports },
  ]
  return (
    <>
      <SyncBar />
      <nav className="flex gap-1 overflow-x-auto border-b px-2 text-sm">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex min-h-11 items-center px-3 ${isActive ? 'font-semibold text-teal-700' : 'text-slate-600'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <main className="p-4">
        <Outlet />
      </main>
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <AppHeader />
      <Routes>
        {/* Every screen sits under the session guard. */}
        <Route element={<RequireSession />}>
          <Route element={<SignedInLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/sheets" element={<ActivitySheetsPage />} />
            <Route path="/scan" element={<ScanPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Route>
          {/* An unknown address is still behind the guard, then goes Home. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
