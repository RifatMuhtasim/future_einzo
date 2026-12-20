import { NavLink, Route, Routes } from 'react-router-dom'

import { SyncBar } from './components/SyncBar'
import { ActivitySheetsPage } from './pages/ActivitySheetsPage'
import { HomePage } from './pages/HomePage'
import { ReportsPage } from './pages/ReportsPage'
import { ScanPage } from './pages/ScanPage'
import { StudentsPage } from './pages/StudentsPage'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/students', label: 'Students' },
  { to: '/sheets', label: 'Sheets' },
  { to: '/scan', label: 'Scan' },
  { to: '/reports', label: 'Reports' },
]

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SyncBar />
      <nav className="flex gap-4 border-b px-4 py-3 text-sm">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              isActive ? 'font-semibold text-teal-700' : 'text-slate-600'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <main className="p-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/sheets" element={<ActivitySheetsPage />} />
          <Route path="/scan" element={<ScanPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
