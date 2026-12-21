import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { Account, Locale } from '../../../api/types'
import { ButtonLink, LanguageSwitch, cx } from '../../../components/ui'
import { useI18n } from '../../../i18n/I18nContext'
import { useTenantPaths } from '../../../tenant/useTenant'
import type { SectionKey } from './content'
import { Container, SchoolMark } from './parts'

export interface HeaderLink {
  id: string
  key: SectionKey
}

/** Sticky school header: identity, section links, language, sign in and the
 * main call to action. On phones the links move into a menu panel. */
export function HomeHeader({
  name,
  logo,
  links,
  account,
}: {
  name: string
  logo: string | null
  links: HeaderLink[]
  account: Account | null
}) {
  const { t, locale, setLocale } = useI18n()
  const paths = useTenantPaths()
  const [open, setOpen] = useState(false)
  const labels: Record<SectionKey, string> = {
    about: t.home.about,
    programs: t.home.programs,
    learning: t.home.learning,
    gallery: t.home.gallery,
    notices: t.home.notices,
    admission: t.home.admission,
    faq: t.home.faq,
    contact: t.home.contact,
  }
  // The header has room for five links on one line; the menu panel lists them all.
  const PRIORITY: SectionKey[] = ['about', 'programs', 'gallery', 'admission', 'contact']
  const headerLinks = links.filter((link) => PRIORITY.includes(link.key))

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const other: Locale = locale === 'bn' ? 'en' : 'bn'
  const portal = account ? (
    <ButtonLink to={paths.landing(account)} variant="secondary" size="sm">
      {t.home.openPortal}
    </ButtonLink>
  ) : (
    <ButtonLink to={paths.login} variant="ghost" size="sm">
      {t.home.login}
    </ButtonLink>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
      <Container className="flex h-16 items-center gap-3">
        <Link to={paths.home} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg lg:flex-none">
          <SchoolMark logo={logo} name={name} size={40} />
          <span className="truncate text-base font-bold text-ink sm:text-lg">{name}</span>
        </Link>

        <nav aria-label={t.home.sections} className="mx-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {headerLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="rounded-md px-2.5 py-2 text-sm font-medium whitespace-nowrap text-ink-muted hover:bg-surface-muted hover:text-ink">
                  {labels[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <LanguageSwitch />
          </span>
          {/* Phones: one button that switches to the other language, labelled in that language. */}
          <button
            type="button"
            lang={other}
            onClick={() => setLocale(other)}
            className="min-h-10 rounded-lg px-2.5 text-sm font-semibold text-accent ring-1 ring-line hover:bg-surface-muted sm:hidden"
          >
            {other === 'bn' ? 'বাংলা' : 'English'}
          </button>
          <span className="hidden md:block">{portal}</span>
          <span className="hidden md:block">
            <ButtonLink to={paths.signup} size="sm">
              {t.home.applyNow}
            </ButtonLink>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="home-menu"
            aria-label={t.home.menu}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-surface-muted xl:hidden"
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </Container>

      <div id="home-menu" hidden={!open} className="border-t border-line bg-surface xl:hidden">
        <Container className="py-4">
          <nav aria-label={t.home.sections}>
            <ul className="grid gap-1 sm:grid-cols-2">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-surface-muted"
                  >
                    {labels[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={cx('mt-4 grid gap-2 border-t border-line pt-4 sm:grid-cols-2 md:hidden')}>
            <ButtonLink to={paths.signup} block>
              {t.home.applyNow}
            </ButtonLink>
            {account ? (
              <ButtonLink to={paths.landing(account)} variant="secondary" block>
                {t.home.openPortal}
              </ButtonLink>
            ) : (
              <ButtonLink to={paths.login} variant="secondary" block>
                {t.home.login}
              </ButtonLink>
            )}
          </div>
        </Container>
      </div>
    </header>
  )
}
