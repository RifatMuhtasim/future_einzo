import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

import { useAuth } from '../auth/AuthContext'
import { Avatar, Button } from '../components/ui'
import { navFor } from '../nav'
import { useTenantPaths } from '../tenant/useTenant'

/** Shared by owner, admin and teacher. The nav comes from one role table, so
 * entries a role may not use are not rendered at all (not just disabled). */
export default function StaffShell() {
  const { account, logout } = useAuth()
  const paths = useTenantPaths()
  const [open, setOpen] = useState(false)
  if (!account) return null
  const items = navFor(account.role)
  const base = paths.app

  return (
    <div className="min-h-screen md:flex">
      <header className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white md:hidden">
        <span className="font-semibold">{account.school.name}</span>
        <button type="button" aria-expanded={open} aria-controls="staff-nav" onClick={() => setOpen((v) => !v)} className="rounded px-2 py-1 text-sm hover:bg-slate-800">
          {open ? 'Close' : 'Menu'}
        </button>
      </header>

      <aside
        id="staff-nav"
        className={`${open ? 'block' : 'hidden'} w-full shrink-0 bg-slate-900 text-slate-100 md:sticky md:top-0 md:flex md:h-screen md:w-64 md:flex-col`}
      >
        <div className="hidden px-5 py-5 md:block">
          <p className="text-xs uppercase tracking-wider text-slate-400">School portal</p>
          <p className="mt-1 text-lg font-semibold leading-tight">{account.school.name}</p>
        </div>
        <nav aria-label="Main" className="flex-1 space-y-1 px-3 pb-3">
          {items.map((item) => (
            <NavLink
              key={item.key}
              to={`${base}/${item.to}`}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-brand-700 text-white' : 'text-slate-300 hover:bg-slate-800'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-slate-800 p-4">
          <div className="mb-3 flex items-center gap-3">
            <Avatar src={account.photo} name={account.full_name} size={36} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{account.full_name}</p>
              <p className="text-xs capitalize text-slate-400">{account.role}</p>
            </div>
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
