import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

import { studentsApi } from '../api/endpoints'
import { useAuth } from '../auth/AuthContext'
import { Avatar, Button, StatusChip } from '../components/ui'
import { useTenantPaths } from '../tenant/useTenant'

/** The parent's own, deliberately different shell: warm colours, and the
 * sidebar is their children, each linking straight to that child's profile. */
export default function ParentShell() {
  const { account, logout } = useAuth()
  const paths = useTenantPaths()
  const [open, setOpen] = useState(false)
  const children = useQuery({ queryKey: ['students', 'mine'], queryFn: () => studentsApi.list(), enabled: !!account })
  if (!account) return null
  const base = paths.app
  const link = ({ isActive }: { isActive: boolean }) =>
    `block rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-white font-semibold shadow-sm ring-1 ring-warm-600/30' : 'hover:bg-warm-100'}`

  return (
    <div className="min-h-screen bg-warm-50 md:flex">
      <header className="flex items-center justify-between bg-warm-100 px-4 py-3 md:hidden">
        <span className="font-semibold text-warm-800">{account.school.name}</span>
        <button type="button" aria-expanded={open} aria-controls="parent-nav" onClick={() => setOpen((v) => !v)} className="rounded px-2 py-1 text-sm hover:bg-warm-50">
          {open ? 'Close' : 'Menu'}
        </button>
      </header>

      <aside
        id="parent-nav"
        className={`${open ? 'block' : 'hidden'} w-full shrink-0 border-r border-warm-100 bg-warm-100/60 text-slate-800 md:sticky md:top-0 md:flex md:h-screen md:w-72 md:flex-col`}
      >
        <div className="hidden px-5 py-5 md:block">
          <p className="text-xs font-medium uppercase tracking-wider text-warm-800">Parent portal</p>
          <p className="mt-1 text-lg font-semibold leading-tight">{account.school.name}</p>
        </div>

        <nav aria-label="My children" className="flex-1 overflow-y-auto px-3 pb-3">
          <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">My children</p>
          {children.isLoading && <p className="px-3 py-2 text-sm text-slate-500">Loading…</p>}
          {children.isError && <p className="px-3 py-2 text-sm text-rose-700">Could not load children.</p>}
          <ul className="space-y-1">
            {children.data?.map((child) => (
              <li key={child.id}>
                <NavLink to={`${base}/children/${child.id}`} onClick={() => setOpen(false)} className={link}>
                  <span className="flex items-center gap-3">
                    <Avatar src={child.photo} name={child.full_name} size={32} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{child.full_name}</span>
                      {child.admission_status && <span className="mt-0.5 block"><StatusChip status={child.admission_status} /></span>}
                    </span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
          <NavLink to={`${base}/children/new`} onClick={() => setOpen(false)} className={({ isActive }) => `mt-2 ${link({ isActive })} font-medium text-warm-800`}>
            + Add a child
          </NavLink>
          <NavLink to={`${base}/profile`} onClick={() => setOpen(false)} className={({ isActive }) => `mt-4 ${link({ isActive })}`}>
            My profile
          </NavLink>
        </nav>

        <div className="border-t border-warm-100 p-4">
          <div className="mb-3 flex items-center gap-3">
            <Avatar src={account.photo} name={account.full_name} size={36} />
            <p className="truncate text-sm font-medium">{account.full_name}</p>
          </div>
          <Button variant="secondary" className="w-full" onClick={() => logout()}>
            Sign out
          </Button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}
