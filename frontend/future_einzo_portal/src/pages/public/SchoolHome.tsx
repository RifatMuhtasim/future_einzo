import { useState } from 'react'
import { Link } from 'react-router-dom'

import type { Locale, LocaleContent } from '../../api/types'
import { useAuth } from '../../auth/AuthContext'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import { Avatar, LoadingState } from '../../components/ui'
import { LOCALE_STORAGE_KEY, STRINGS, initialLocale } from '../../i18n/strings'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useSchoolPage } from './useSchoolPage'

/** Picks the visitor's language, falling back to the other one per field so a
 * half-translated page still shows something rather than a blank. */
function pick(content: Partial<Record<Locale, LocaleContent>>, locale: Locale): LocaleContent {
  const other: Locale = locale === 'bn' ? 'en' : 'bn'
  const primary = content[locale] ?? {}
  const fallback = content[other] ?? {}
  return {
    headline: primary.headline || fallback.headline,
    about: primary.about || fallback.about,
    activities: primary.activities?.length ? primary.activities : fallback.activities,
  }
}

export default function SchoolHome() {
  const { slug: schoolSlug } = useTenant()
  const paths = useTenantPaths()
  const { account } = useAuth()
  const { data, isLoading, isError } = useSchoolPage(schoolSlug)
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const t = STRINGS[locale]
  useDocumentTitle(data?.school.name)

  const changeLocale = (next: Locale) => {
    localStorage.setItem(LOCALE_STORAGE_KEY, next)
    setLocale(next)
  }

  if (isLoading) return <LoadingState label={t.loading} />
  if (isError || !data) {
    return (
      <main className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">{t.notFound}</h1>
        <p className="mt-2 text-slate-600">{t.notFoundBody}</p>
        <div className="mt-6 flex justify-center gap-2">
          <LanguageToggle locale={locale} onChange={changeLocale} />
        </div>
      </main>
    )
  }

  const content = pick(data.content, locale)
  const signedInHere = account?.school.slug === schoolSlug
  const hasContent = Boolean(content.headline || content.about || content.activities?.length)

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            {data.logo ? (
              <img src={data.logo} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
            ) : (
              <Avatar name={data.school.name} />
            )}
            <span className="truncate text-lg font-semibold">{data.school.name}</span>
          </div>
          <nav className="flex items-center gap-2">
            <LanguageToggle locale={locale} onChange={changeLocale} />
            {signedInHere && account ? (
              <Link to={paths.landing(account)} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-800">
                {t.openPortal}
              </Link>
            ) : (
              <>
                <Link to={paths.login} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100">
                  {t.login}
                </Link>
                <Link to={paths.signup} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-800">
                  {t.signUp}
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <section
        className="relative flex min-h-64 items-end bg-brand-800 bg-cover bg-center"
        style={data.cover_photo ? { backgroundImage: `url("${data.cover_photo}")` } : undefined}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-slate-900/10" />
        <div className="relative mx-auto w-full max-w-5xl px-4 pb-8 pt-24 text-white">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{content.headline || data.school.name}</h1>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-10">
        {!hasContent && <p className="text-center text-slate-500">{t.noContent}</p>}

        {content.about && (
          <section>
            <h2 className="mb-3 text-xl font-semibold">{t.about}</h2>
            <p className="max-w-3xl whitespace-pre-line leading-relaxed text-slate-700">{content.about}</p>
          </section>
        )}

        {content.activities && content.activities.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-semibold">{t.activities}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.activities.map((activity, index) => (
                <li key={index} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-medium">{activity.title}</h3>
                  {activity.description && <p className="mt-1 text-sm text-slate-600">{activity.description}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      {data.school.address && (
        <footer className="border-t border-slate-200 bg-slate-50">
          <p className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-600">
            <span className="font-medium">{t.address}:</span> {data.school.address}
          </p>
        </footer>
      )}
    </div>
  )
}

function LanguageToggle({ locale, onChange }: { locale: Locale; onChange: (locale: Locale) => void }) {
  const options: { value: Locale; label: string }[] = [
    { value: 'bn', label: 'বাংলা' },
    { value: 'en', label: 'English' },
  ]
  return (
    <div role="group" aria-label={STRINGS[locale].language} className="inline-flex rounded-lg border border-slate-300 p-0.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={locale === option.value}
          onClick={() => onChange(option.value)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium ${
            locale === option.value ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
