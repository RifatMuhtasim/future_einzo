import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Baby,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  Globe,
  LayoutDashboard,
  LogOut,
  UserPlus,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

import type { Account } from '../api/types'
import { useAuth } from '../auth/AuthContext'
import { Avatar, LanguageSwitch, cx } from '../components/ui'
import { useI18n } from '../i18n/I18nContext'
import type { NavIcon, NavItem } from '../nav'
import { SchoolMark } from '../pages/public/home/parts'
import { useSchoolPage } from '../pages/public/useSchoolPage'
import { accentStyle } from '../theme/accent'
import { useTenantPaths } from '../tenant/useTenant'

const ICONS: Record<NavIcon, LucideIcon> = {
  dashboard: LayoutDashboard,
  students: Users,
  admissions: ClipboardList,
  'add-parent': UserPlus,
  'school-page': Globe,
  profile: UserRound,
  children: Baby,
  'add-child': UserPlus,
}

/** The frame both app shells share: a sidebar on desktop, a header with the
 * school's name and the account menu, and a bottom tab bar on phones. It wears
 * the school's own logo and colour. Menus come from nav.ts. */
export function ShellFrame({
  account,
  items,
  portalLabel,
  sidebarExtra,
}: {
  account: Account
  items: NavItem[]
  portalLabel: string
  sidebarExtra?: ReactNode
}) {
  const { t } = useI18n()
  const paths = useTenantPaths()
  const page = useSchoolPage(account.school.slug)
  const accent = page.data?.content?.theme?.accent
  const logo = page.data?.logo ?? null
  const base = paths.app
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  // Move focus to the new page's content on navigation, so keyboard and
  // screen-reader users are not left on the menu link they just used.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])

  const link = (item: NavItem) => `${base}/${item.to}`
  const bottom = items.filter((item) => item.bottomBar).slice(0, 5)

  return (
    <div style={accentStyle(accent)} className="min-h-screen bg-canvas">
      <a href="#app-main" className="sr-only z-50 rounded-lg bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t.common.skipToContent}
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-surface lg:flex">
        <Link to={paths.home} className="flex items-center gap-3 border-b border-line px-5 py-4">
          <SchoolMark logo={logo} name={account.school.name} size={40} />
          <span className="min-w-0">
            <span className="block truncate font-bold text-ink">{account.school.name}</span>
            <span className="block text-xs text-ink-subtle">{portalLabel}</span>
          </span>
        </Link>
        <nav aria-label={t.nav.mainMenu} className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {items.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <li key={item.key}>
                  <NavLink
                    to={link(item)}
                    end={item.to === 'children'}
                    className={({ isActive }) =>
                      cx(
                        'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors',
                        isActive ? 'bg-accent-soft text-accent-strong' : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                      )
                    }
                  >
                    <Icon size={19} aria-hidden />
                    {t.nav[item.labelKey]}
                  </NavLink>
                </li>
              )
            })}
          </ul>
          {sidebarExtra}
        </nav>
        <div className="border-t border-line p-3">
          <a
            href={paths.home}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            <ExternalLink size={17} aria-hidden />
            {t.shell.viewPublicPage}
          </a>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <Link to={paths.home} className="flex min-w-0 flex-1 items-center gap-3 lg:hidden">
              <SchoolMark logo={logo} name={account.school.name} size={36} />
              <span className="truncate font-bold text-ink">{account.school.name}</span>
            </Link>
            <div className="hidden flex-1 lg:block" />
            <span className="hidden sm:block">
              <LanguageSwitch />
            </span>
            <UserMenu account={account} />
          </div>
        </header>

        <main id="app-main" ref={mainRef} tabIndex={-1} className="mx-auto max-w-6xl px-4 pt-6 pb-28 focus:outline-none sm:px-6 lg:px-8 lg:pt-8 lg:pb-12">
          <Outlet />
        </main>
      </div>

      {/* Phone tab bar */}
      <nav
        aria-label={t.nav.mainMenu}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface lg:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <ul className="mx-auto flex max-w-lg">
          {bottom.map((item) => {
            const Icon = ICONS[item.icon]
            return (
              <li key={item.key} className="flex-1">
                <NavLink
                  to={link(item)}
                  end={item.to === 'children'}
                  className={({ isActive }) =>
                    cx(
                      'flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[0.7rem] leading-tight font-medium',
                      isActive ? 'text-accent' : 'text-ink-subtle hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={cx('flex h-7 w-12 items-center justify-center rounded-full transition-colors', isActive && 'bg-accent-soft')}>
                        <Icon size={20} aria-hidden />
                      </span>
                      <span className="max-w-full truncate text-center">{t.nav[item.labelKey]}</span>
                    </>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

function UserMenu({ account }: { account: Account }) {
  const { t } = useI18n()
  const { logout } = useAuth()
  const paths = useTenantPaths()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const item = 'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-ink hover:bg-surface-muted'
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="account-menu"
        aria-label={t.shell.accountMenu}
        className="flex min-h-11 items-center gap-2 rounded-full p-1 pr-2 hover:bg-surface-muted"
      >
        <Avatar src={account.photo} name={account.full_name} size={34} />
        <span className="hidden max-w-40 truncate text-sm font-medium text-ink md:block">{account.full_name}</span>
        <ChevronDown size={16} aria-hidden className="text-ink-subtle" />
      </button>
      <div
        id="account-menu"
        hidden={!open}
        className="absolute right-0 mt-2 w-72 animate-fade-in rounded-xl border border-line bg-surface p-2 shadow-lg"
      >
        <div className="flex items-center gap-3 border-b border-line px-3 pt-2 pb-3">
          <Avatar src={account.photo} name={account.full_name} size={40} />
          <div className="min-w-0">
            <p className="truncate font-semibold text-ink">{account.full_name}</p>
            <p className="truncate text-xs text-ink-subtle">
              {t.roles[account.role]} · {account.school.name}
            </p>
          </div>
        </div>
        <div className="border-b border-line px-3 py-3 sm:hidden">
          <LanguageSwitch />
        </div>
        <ul className="pt-2">
          <li>
            <Link to={`${paths.app}/profile`} onClick={() => setOpen(false)} className={item}>
              <UserRound size={17} aria-hidden className="text-ink-subtle" />
              {t.nav.profile}
            </Link>
          </li>
          <li>
            <a href={paths.home} target="_blank" rel="noreferrer" className={item}>
              <ExternalLink size={17} aria-hidden className="text-ink-subtle" />
              {t.shell.viewPublicPage}
            </a>
          </li>
          <li>
            <button type="button" onClick={() => logout()} className={cx(item, 'text-danger-700')}>
              <LogOut size={17} aria-hidden />
              {t.shell.signOut}
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}
