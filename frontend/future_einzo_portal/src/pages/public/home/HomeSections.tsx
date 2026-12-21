import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MonitorOff,
  Music,
  Palette,
  Pencil,
  Phone,
  Printer,
  Quote,
  ScanLine,
  Shapes,
  Sparkles,
  Star,
} from 'lucide-react'

import { ButtonAnchor, ButtonLink } from '../../../components/ui'
import { useI18n } from '../../../i18n/I18nContext'
import { useTenantPaths } from '../../../tenant/useTenant'
import type { HomeView } from './content'
import { Container, Section } from './parts'

/* ----------------------------------------------------------------- Hero */

export function Hero({ view, cover }: { view: HomeView; cover: string | null }) {
  const { t } = useI18n()
  const paths = useTenantPaths()
  const contactHref = view.hasContact ? '#contact' : undefined
  const actions = (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <ButtonLink to={paths.signup} size="lg" icon={<ArrowRight size={18} aria-hidden />} className="flex-row-reverse">
        {t.home.applyNow}
      </ButtonLink>
      {contactHref && (
        <ButtonAnchor href={contactHref} size="lg" variant={cover ? 'inverse' : 'secondary'}>
          {t.home.contactUs}
        </ButtonAnchor>
      )}
    </div>
  )

  if (cover) {
    return (
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink">
        {/* The largest element on the page: eager, high priority, fixed box. */}
        <img
          src={cover}
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/20" />
        <Container className="flex min-h-[30rem] flex-col justify-end py-16 sm:min-h-[34rem] lg:min-h-[38rem] lg:justify-center">
          <div className="max-w-2xl text-white">
            <h1 id="hero-title" className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              {view.headline}
            </h1>
            {view.tagline && <p className="mt-4 text-lg text-white/90 sm:text-xl">{view.tagline}</p>}
            {actions}
          </div>
        </Container>
      </section>
    )
  }

  // No cover photo yet: a calm illustrated band in the school's colour.
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-accent-soft">
      <div aria-hidden className="absolute -top-24 -right-24 -z-10 h-80 w-80 rounded-full bg-accent-muted opacity-70 blur-2xl" />
      <div aria-hidden className="absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-sun-200 opacity-50 blur-3xl" />
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:py-24">
        <div className="max-w-2xl">
          <h1 id="hero-title" className="text-4xl font-bold tracking-tight text-balance text-ink sm:text-5xl">
            {view.headline}
          </h1>
          {view.tagline && <p className="mt-4 text-lg text-ink-muted sm:text-xl">{view.tagline}</p>}
          {actions}
        </div>
        <PaperIllustration />
      </Container>
    </section>
  )
}

/** Decorative "activity sheet and pencil", drawn in CSS: no image download. */
function PaperIllustration() {
  return (
    <div aria-hidden className="relative mx-auto hidden h-72 w-64 lg:block">
      <div className="absolute inset-0 rotate-6 rounded-2xl bg-sun-100 shadow-md" />
      <div className="absolute inset-0 -rotate-3 rounded-2xl border border-line bg-surface p-6 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <span className="h-3 w-24 rounded-full bg-accent/80" />
          <span className="grid h-10 w-10 grid-cols-3 gap-0.5 rounded bg-ink p-1">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className={i % 2 ? 'bg-white' : 'bg-ink'} />
            ))}
          </span>
        </div>
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="mb-4 flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-accent/60 text-xs font-bold text-accent">
              {row + 1}
            </span>
            <span className="h-2.5 flex-1 rounded-full bg-line" />
            <Check size={18} className="text-success-700" />
          </div>
        ))}
      </div>
      <Pencil size={56} className="absolute -right-6 -bottom-4 rotate-12 text-sun-600" strokeWidth={1.5} />
    </div>
  )
}

/* ---------------------------------------------------------------- About */

export function About({ view }: { view: HomeView }) {
  const { t } = useI18n()
  if (!view.about && !view.mission && !view.welcome) return null
  return (
    <Section id="about" title={t.home.about}>
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {view.about && <p className="text-lg leading-relaxed whitespace-pre-line text-ink-muted">{view.about}</p>}
          {view.mission && (
            <div className="rounded-xl border-l-4 border-accent bg-accent-soft p-5">
              <h3 className="flex items-center gap-2 font-semibold text-ink">
                <Star size={18} aria-hidden className="text-accent" />
                {t.home.mission}
              </h3>
              <p className="mt-2 leading-relaxed whitespace-pre-line text-ink-muted">{view.mission}</p>
            </div>
          )}
        </div>
        {view.welcome && (
          <figure className="relative rounded-2xl border border-line bg-surface-muted/60 p-6 sm:p-8">
            <Quote size={36} aria-hidden className="mb-3 text-accent/40" />
            <h3 className="sr-only">{t.home.welcomeFrom}</h3>
            <blockquote className="text-lg leading-relaxed whitespace-pre-line text-ink">{view.welcome.message}</blockquote>
            {(view.welcome.name || view.welcome.role) && (
              <figcaption className="mt-5 flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-accent" />
                <span>
                  {view.welcome.name && <span className="block font-semibold text-ink">{view.welcome.name}</span>}
                  {view.welcome.role && <span className="block text-sm text-ink-muted">{view.welcome.role}</span>}
                </span>
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------- Programs */

const PROGRAM_ICONS = [Palette, BookOpen, Shapes, Music, Sparkles, Pencil]

export function Programs({ view }: { view: HomeView }) {
  const { t, gradeLabel } = useI18n()
  if (!view.programs.length && !view.grades.length) return null
  return (
    <Section id="programs" title={t.home.programs} tone="muted">
      {view.grades.length > 0 && (
        <div className="mb-8">
          <h3 className="mb-3 text-sm font-semibold text-ink-muted">{t.home.gradesOffered}</h3>
          <ul className="flex flex-wrap gap-2">
            {view.grades.map((grade) => (
              <li key={grade} className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-accent shadow-xs ring-1 ring-line">
                {gradeLabel(grade)}
              </li>
            ))}
          </ul>
        </div>
      )}
      {view.programs.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {view.programs.map((program, index) => {
            const Icon = PROGRAM_ICONS[index % PROGRAM_ICONS.length]
            return (
              <li key={index} className="rounded-xl border border-line bg-surface p-6 shadow-xs">
                <span aria-hidden className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={22} />
                </span>
                {program.title && <h3 className="text-lg font-semibold text-ink">{program.title}</h3>}
                {program.description && <p className="mt-1.5 leading-relaxed text-ink-muted">{program.description}</p>}
              </li>
            )
          })}
        </ul>
      )}
    </Section>
  )
}

/* ------------------------------------------------------------- Learning */

const STEP_ICONS = [Printer, Pencil, ScanLine, Sparkles]

/** The paper-first approach in parent-friendly words. Platform copy, so it is
 * always there; a school may replace the introduction with its own text. */
export function Learning({ view }: { view: HomeView }) {
  const { t } = useI18n()
  return (
    <Section id="learning" title={t.home.learning} intro={view.learning ?? t.home.learningIntro}>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.home.learningSteps.map((step, index) => {
          const Icon = STEP_ICONS[index]
          return (
            <li key={step.title} className="relative rounded-xl border border-line bg-surface p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white">
                  <Icon size={20} />
                </span>
                <span aria-hidden className="text-3xl font-bold text-line-strong">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          )
        })}
      </ol>
      <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-sun-100 px-4 py-2 text-sm font-semibold text-sun-800">
        <MonitorOff size={18} aria-hidden />
        {t.home.noDevice}
      </p>
    </Section>
  )
}

/* ---------------------------------------------------------------- Stats */

export function Stats({ view }: { view: HomeView }) {
  const { t } = useI18n()
  if (!view.stats.length) return null
  return (
    <section aria-labelledby="stats-title" className="bg-accent py-12 text-white sm:py-16">
      <Container>
        <h2 id="stats-title" className="sr-only">
          {t.home.highlights}
        </h2>
        <dl className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          {view.stats.map((stat, index) => (
            <div key={index} className="flex flex-col-reverse gap-1">
              <dt className="text-sm font-medium text-white sm:text-base">{stat.label}</dt>
              <dd className="text-4xl font-bold tracking-tight sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

/* -------------------------------------------------------------- Notices */

const VISIBLE_NOTICES = 4

export function Notices({ view }: { view: HomeView }) {
  const { t, formatDate } = useI18n()
  const [showAll, setShowAll] = useState(false)
  if (!view.notices.length) return null
  const shown = showAll ? view.notices : view.notices.slice(0, VISIBLE_NOTICES)
  return (
    <Section id="notices" title={t.home.notices} tone="muted">
      <ul className="grid gap-4 md:grid-cols-2">
        {shown.map((notice, index) => (
          <li key={index} className="flex gap-4 rounded-xl border border-line bg-surface p-5 shadow-xs">
            <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <CalendarDays size={20} />
            </span>
            <div className="min-w-0">
              {notice.date && (
                <p className="text-sm font-medium text-accent">
                  <time dateTime={notice.date}>{formatDate(notice.date)}</time>
                </p>
              )}
              <h3 className="font-semibold text-ink">{notice.title}</h3>
              {notice.body && <p className="mt-1 leading-relaxed whitespace-pre-line text-ink-muted">{notice.body}</p>}
            </div>
          </li>
        ))}
      </ul>
      {view.notices.length > VISIBLE_NOTICES && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="mt-6 inline-flex items-center gap-1 rounded-md text-sm font-semibold text-accent hover:underline"
        >
          {showAll ? '−' : `+${view.notices.length - VISIBLE_NOTICES}`} {t.home.notices}
          <ChevronDown size={16} aria-hidden className={showAll ? 'rotate-180' : ''} />
        </button>
      )}
    </Section>
  )
}

/* ------------------------------------------------------------ Admission */

export function AdmissionSection({ view }: { view: HomeView }) {
  const { t } = useI18n()
  const paths = useTenantPaths()
  if (!view.admission) return null
  const { intro, steps, documents } = view.admission
  return (
    <Section id="admission" title={t.home.admission} intro={intro}>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {steps.length > 0 && (
          <div>
            <h3 className="mb-4 font-semibold text-ink">{t.home.admissionSteps}</h3>
            <ol className="space-y-0">
              {steps.map((step, index) => (
                <li key={index} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < steps.length - 1 && <span aria-hidden className="absolute top-10 bottom-0 left-5 w-px bg-line-strong" />}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-2 leading-relaxed text-ink">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div className="space-y-4">
          {documents.length > 0 && (
            <div className="rounded-xl border border-line bg-surface-muted/60 p-6">
              <h3 className="mb-3 font-semibold text-ink">{t.home.whatToBring}</h3>
              <ul className="space-y-2.5">
                {documents.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-ink">
                    <Check size={18} aria-hidden className="mt-1 shrink-0 text-success-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-xl bg-accent p-6 text-white">
            <p className="text-lg font-semibold">{t.home.startApplication}</p>
            <ButtonLink to={paths.signup} variant="inverse" block className="mt-4">
              {t.home.applyNow}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ FAQ */

export function FaqSection({ view }: { view: HomeView }) {
  const { t } = useI18n()
  if (!view.faq.length) return null
  return (
    <Section id="faq" title={t.home.faq} tone="muted">
      {/* Native <details>: keyboard and screen-reader support with no script. */}
      <div className="max-w-3xl divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
        {view.faq.map((item, index) => (
          <details key={index} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink hover:bg-surface-muted/60">
              {item.question}
              <ChevronDown size={20} aria-hidden className="shrink-0 text-ink-subtle transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed whitespace-pre-line text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------- Contact */

export function Contact({ view }: { view: HomeView }) {
  const { t } = useI18n()
  if (!view.hasContact) return null
  const { address, hours, phone, email, mapUrl } = view.contact
  const items = [
    address && { icon: MapPin, label: t.home.address, value: address },
    phone && { icon: Phone, label: t.home.phone, value: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` },
    email && { icon: Mail, label: t.home.email, value: email, href: `mailto:${email}` },
    hours && { icon: Clock, label: t.home.hours, value: hours },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; href?: string }[]
  return (
    <Section id="contact" title={t.home.contact}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="rounded-xl border border-line bg-surface p-5 shadow-xs">
            <Icon size={22} aria-hidden className="mb-3 text-accent" />
            <h3 className="text-sm font-medium text-ink-muted">{label}</h3>
            {href ? (
              <a href={href} className="mt-1 block font-semibold break-words text-ink underline-offset-4 hover:text-accent hover:underline">
                {value}
              </a>
            ) : (
              <p className="mt-1 font-semibold whitespace-pre-line text-ink">{value}</p>
            )}
          </div>
        ))}
      </div>
      {mapUrl && (
        <ButtonAnchor href={mapUrl} target="_blank" rel="noopener noreferrer" variant="secondary" className="mt-6" icon={<ExternalLink size={16} aria-hidden />}>
          {t.home.openMap}
        </ButtonAnchor>
      )}
    </Section>
  )
}
