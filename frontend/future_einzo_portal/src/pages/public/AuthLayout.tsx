import type { ReactNode } from 'react'
import { ChevronLeft, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { LanguageSwitch, SkeletonForm } from '../../components/ui'
import { useSeo } from '../../hooks/useSeo'
import { useI18n } from '../../i18n/I18nContext'
import { accentStyle } from '../../theme/accent'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import { buildHomeView } from './home/content'
import { SchoolMark } from './home/parts'
import { useSchoolPage } from './useSchoolPage'

/** Frame shared by login and signup. It names the school the visitor is
 * signing in to, because credentials only ever work for that one school. */
export default function AuthLayout({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  const { slug: schoolSlug, byDomain } = useTenant()
  const paths = useTenantPaths()
  const { t, f, locale } = useI18n()
  const { data, isLoading, isError } = useSchoolPage(schoolSlug)
  const view = data ? buildHomeView(data, locale) : null
  useSeo(view ? { title: `${title} · ${view.name}`, description: subtitle, locale } : null)

  if (isLoading) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <SkeletonForm fields={3} />
      </main>
    )
  }
  if (isError || !data || !view) {
    return (
      <main id="main" className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-bold">{t.auth.schoolNotFound}</h1>
        <p className="mt-2 text-ink-muted">{t.auth.schoolNotFoundBody}</p>
        {!byDomain && (
          <Link to="/" className="mt-6 inline-block font-semibold text-accent underline">
            {t.auth.findYourSchool}
          </Link>
        )}
      </main>
    )
  }

  return (
    <div style={accentStyle(view.accent)} className="min-h-screen bg-canvas lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      {/* School identity panel (tablet landscape and up). */}
      <aside className="relative isolate hidden overflow-hidden bg-accent text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        {data.cover_photo && (
          <>
            <img src={data.cover_photo} alt="" width={1200} height={900} decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-accent/85" />
          </>
        )}
        <Link to={paths.home} className="flex items-center gap-3 rounded-lg">
          <SchoolMark logo={data.logo} name={view.name} size={48} className="ring-2 ring-white/30" />
          <span className="text-xl font-bold">{view.name}</span>
        </Link>
        <div className="max-w-md">
          <p className="text-3xl leading-tight font-bold text-balance">{view.headline}</p>
          {view.tagline && <p className="mt-4 text-lg text-white">{view.tagline}</p>}
        </div>
        <p className="flex items-center gap-2 text-sm text-white">
          <ShieldCheck size={18} aria-hidden />
          {f(t.auth.onlyThisSchool, { school: view.name })}
        </p>
      </aside>

      <div className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <Link to={paths.home} className="inline-flex items-center gap-1 rounded text-sm font-medium text-ink-muted hover:text-accent">
            <ChevronLeft size={16} aria-hidden />
            {t.auth.backToSchool}
          </Link>
          <LanguageSwitch />
        </div>
        <main id="main" className="flex flex-1 flex-col justify-center px-4 pb-12 sm:px-8">
          <div className="mx-auto w-full max-w-md">
            <Link to={paths.home} className="mb-8 flex items-center gap-3 rounded-lg lg:hidden">
              <SchoolMark logo={data.logo} name={view.name} size={44} />
              <span className="text-lg font-bold">{view.name}</span>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
            {subtitle && <p className="mt-2 text-ink-muted">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            <p className="mt-8 flex items-center gap-2 text-xs text-ink-subtle lg:hidden">
              <ShieldCheck size={14} aria-hidden />
              {f(t.auth.onlyThisSchool, { school: view.name })}
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
