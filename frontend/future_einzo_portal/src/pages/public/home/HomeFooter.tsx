import { ArrowUp, ExternalLink, GraduationCap, Mail, MapPin, Phone, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import type { SocialNetwork } from '../../../api/types'
import { useI18n } from '../../../i18n/I18nContext'
import { useTenantPaths } from '../../../tenant/useTenant'
import type { HomeView, SectionKey } from './content'
import type { HeaderLink } from './HomeHeader'
import { Container, SchoolMark } from './parts'

const NETWORK_NAMES: Record<SocialNetwork, string> = {
  facebook: 'Facebook',
  youtube: 'YouTube',
  instagram: 'Instagram',
  x: 'X',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  whatsapp: 'WhatsApp',
  website: 'Website',
}

/** School footer. The teacher and parent sign-in links are built from
 * useTenantPaths(), so they resolve to /login on the school's own domain and
 * to /<slug>/login on the shared host. */
export function HomeFooter({ view, logo, links }: { view: HomeView; logo: string | null; links: HeaderLink[] }) {
  const { t } = useI18n()
  const paths = useTenantPaths()
  const [year] = useState(() => new Date().getFullYear())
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
  const { address, phone, email } = view.contact

  return (
    <footer className="bg-ink pb-24 text-white/80 md:pb-0">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <Link to={paths.home} className="inline-flex items-center gap-3 rounded-lg">
            <SchoolMark logo={logo} name={view.name} size={44} />
            <span className="text-lg font-bold text-white">{view.name}</span>
          </Link>
          {view.tagline && <p className="mt-4 max-w-xs text-sm leading-relaxed">{view.tagline}</p>}
          {view.social.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-2 text-sm font-semibold text-white">{t.home.followUs}</h2>
              <ul className="flex flex-wrap gap-2">
                {view.social.map((item) => (
                  <li key={item.network + item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm text-white hover:bg-white/20"
                    >
                      {NETWORK_NAMES[item.network] ?? item.network}
                      <ExternalLink size={13} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <nav aria-label={t.home.quickLinks}>
          <h2 className="mb-3 text-sm font-semibold text-white">{t.home.quickLinks}</h2>
          <ul className="space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="hover:text-white hover:underline">
                  {labels[link.key]}
                </a>
              </li>
            ))}
            <li>
              <Link to={paths.signup} className="hover:text-white hover:underline">
                {t.home.applyNow}
              </Link>
            </li>
          </ul>
        </nav>

        {(address || phone || email) && (
          <div>
            <h2 className="mb-3 text-sm font-semibold text-white">{t.home.contact}</h2>
            <ul className="space-y-3 text-sm">
              {address && (
                <li className="flex gap-2.5">
                  <MapPin size={16} aria-hidden className="mt-0.5 shrink-0" />
                  <span className="whitespace-pre-line">{address}</span>
                </li>
              )}
              {phone && (
                <li className="flex gap-2.5">
                  <Phone size={16} aria-hidden className="mt-0.5 shrink-0" />
                  <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:text-white hover:underline">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li className="flex gap-2.5">
                  <Mail size={16} aria-hidden className="mt-0.5 shrink-0" />
                  <a href={`mailto:${email}`} className="break-all hover:text-white hover:underline">
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        )}

        <div>
          <h2 className="mb-3 text-sm font-semibold text-white">{t.shell.staffPortal}</h2>
          <ul className="space-y-2">
            <li>
              <Link
                to={`${paths.login}?as=staff`}
                className="flex min-h-12 items-center gap-3 rounded-lg bg-white/10 px-4 font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
              >
                <GraduationCap size={20} aria-hidden />
                {t.home.teacherLogin}
              </Link>
            </li>
            <li>
              <Link
                to={`${paths.login}?as=parent`}
                className="flex min-h-12 items-center gap-3 rounded-lg bg-white/10 px-4 font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
              >
                <Users size={20} aria-hidden />
                {t.home.parentLogin}
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {view.name}. {t.home.rights}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-white/60">{t.common.poweredBy}</span>
            <a href="#top" className="inline-flex items-center gap-1 hover:text-white">
              <ArrowUp size={14} aria-hidden />
              {t.home.backToTop}
            </a>
          </div>
        </Container>
      </div>
    </footer>
  )
}
