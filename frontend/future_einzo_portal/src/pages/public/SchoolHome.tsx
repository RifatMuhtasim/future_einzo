import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'

import { useAuth } from '../../auth/AuthContext'
import { ButtonLink, LanguageSwitch, Skeleton } from '../../components/ui'
import { useSeo } from '../../hooks/useSeo'
import { useI18n } from '../../i18n/I18nContext'
import { accentStyle } from '../../theme/accent'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import { buildHomeView, sectionIds } from './home/content'
import { Gallery } from './home/Gallery'
import { HomeFooter } from './home/HomeFooter'
import { HomeHeader } from './home/HomeHeader'
import { About, AdmissionSection, Contact, FaqSection, Hero, Learning, Notices, Programs, Stats } from './home/HomeSections'
import { Container } from './home/parts'
import { useSchoolPage } from './useSchoolPage'

/** A school's public website, built entirely from its own page content. Every
 * section is optional: one with nothing to show is not rendered at all. */
export default function SchoolHome() {
  const { slug: schoolSlug } = useTenant()
  const paths = useTenantPaths()
  const { account } = useAuth()
  const { t, locale } = useI18n()
  const { data, isLoading, isError } = useSchoolPage(schoolSlug)
  const view = data ? buildHomeView(data, locale) : null

  // Once the page is showing, fetch the sign-in and apply screens in the
  // background so those buttons open instantly.
  useEffect(() => {
    const id = window.setTimeout(() => {
      void import('./LoginPage')
      void import('./SignupPage')
    }, 2500)
    return () => window.clearTimeout(id)
  }, [])

  useSeo(view ? { title: view.headline === view.name ? view.name : `${view.name} · ${view.headline}`, description: view.tagline ?? view.about, image: data?.cover_photo ?? data?.logo, locale } : null)

  if (isLoading) return <HomeSkeleton />
  if (isError || !data || !view) {
    return (
      <main id="main" className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-bold">{t.home.notFound}</h1>
        <p className="mt-2 text-ink-muted">{t.home.notFoundBody}</p>
        <LanguageSwitch className="mt-6" />
      </main>
    )
  }

  const links = sectionIds(view)
  const signedInHere = account?.school.slug === schoolSlug ? account : null
  const hasContent = Boolean(view.about || view.mission || view.welcome || view.programs.length || view.tagline)

  return (
    <div id="top" style={accentStyle(view.accent)} className="min-h-screen bg-surface">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.common.skipToContent}
      </a>
      <HomeHeader name={view.name} logo={data.logo} links={links} account={signedInHere} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero view={view} cover={data.cover_photo} />
        {!hasContent && (
          <Container className="py-10">
            <p className="text-center text-ink-muted">{t.home.noContent}</p>
          </Container>
        )}
        <About view={view} />
        <Programs view={view} />
        <Learning view={view} />
        <Stats view={view} />
        <Gallery view={view} />
        <Notices view={view} />
        <AdmissionSection view={view} />
        <FaqSection view={view} />
        <Contact view={view} />
      </main>
      <HomeFooter view={view} logo={data.logo} links={links} />

      {/* Phones: the main call to action stays one thumb-tap away. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 p-3 backdrop-blur md:hidden" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <ButtonLink to={paths.signup} block icon={<ArrowRight size={18} aria-hidden />} className="flex-row-reverse">
          {t.home.applyNow}
        </ButtonLink>
      </div>
    </div>
  )
}

function HomeSkeleton() {
  const { t } = useI18n()
  return (
    <div role="status" aria-live="polite" className="min-h-screen bg-surface">
      <span className="sr-only">{t.common.loading}</span>
      <div className="border-b border-line">
        <Container className="flex h-16 items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <Skeleton className="h-5 w-48" />
        </Container>
      </div>
      <div className="bg-surface-muted">
        <Container className="space-y-4 py-24">
          <Skeleton className="h-10 w-2/3 max-w-xl" />
          <Skeleton className="h-5 w-1/2 max-w-md" />
          <div className="flex gap-3 pt-4">
            <Skeleton className="h-12 w-44 rounded-lg" />
            <Skeleton className="h-12 w-32 rounded-lg" />
          </div>
        </Container>
      </div>
      <Container className="grid gap-4 py-14 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-36 rounded-xl" />
        ))}
      </Container>
    </div>
  )
}
