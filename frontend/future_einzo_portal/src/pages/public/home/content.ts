import { GRADE_LEVELS } from '@future-einzo/shared'

import type { Activity, Faq, GalleryPhoto, Locale, LocaleContent, Notice, PageContent, PublicPage, SocialNetwork, Stat } from '../../../api/types'

/** Everything the homepage renders, already localised and cleaned: a section
 * whose list is empty or whose text is blank simply is not here, so the page
 * hides it. Each text field falls back to the other language on its own, so a
 * half-translated page still reads well rather than showing gaps. */
export interface HomeView {
  name: string
  headline: string
  tagline?: string
  about?: string
  mission?: string
  welcome?: { name?: string; role?: string; message: string }
  programs: Activity[]
  grades: string[]
  learning?: string
  stats: Required<Stat>[]
  gallery: { id: string; url: string; thumbnail: string; width: number; height: number; caption: string }[]
  notices: Notice[]
  admission?: { intro?: string; steps: string[]; documents: string[] }
  faq: Required<Faq>[]
  contact: {
    address?: string
    hours?: string
    phone?: string
    email?: string
    mapUrl?: string
  }
  social: { network: SocialNetwork; url: string }[]
  accent?: string
  hasContact: boolean
}

const other = (locale: Locale): Locale => (locale === 'bn' ? 'en' : 'bn')
const clean = (value?: string | null) => (typeof value === 'string' && value.trim() ? value.trim() : undefined)

/** Only http(s) links are ever rendered (the API enforces it too). */
export function safeUrl(url?: string | null): string | undefined {
  const value = clean(url)
  return value && /^https?:\/\//i.test(value) ? value : undefined
}

function pickText(primary: LocaleContent, fallback: LocaleContent, key: 'headline' | 'tagline' | 'about' | 'mission' | 'learning' | 'address' | 'hours') {
  return clean(primary[key]) ?? clean(fallback[key])
}

/** The first language whose list has any usable item; lists are not mixed. */
function pickList<T>(primary: T[] | undefined, fallback: T[] | undefined, usable: (item: T) => boolean): T[] {
  const first = (primary ?? []).filter(usable)
  return first.length ? first : (fallback ?? []).filter(usable)
}

export function buildHomeView(page: PublicPage, locale: Locale): HomeView {
  const content: PageContent = page.content ?? {}
  const primary = content[locale] ?? {}
  const fallback = content[other(locale)] ?? {}

  const welcomeMessage = clean(primary.welcome?.message) ?? clean(fallback.welcome?.message)
  const welcomeSource = clean(primary.welcome?.message) ? primary.welcome : fallback.welcome

  const admissionIntro = clean(primary.admission?.intro) ?? clean(fallback.admission?.intro)
  const steps = pickList(primary.admission?.steps, fallback.admission?.steps, (s) => Boolean(clean(s))).map((s) => s.trim())
  const documents = pickList(primary.admission?.documents, fallback.admission?.documents, (s) => Boolean(clean(s))).map((s) => s.trim())

  const validGrades = new Set<string>(GRADE_LEVELS.map((g) => g.value))
  const grades = GRADE_LEVELS.map((g) => g.value as string).filter((g) => (content.grades ?? []).includes(g) && validGrades.has(g))

  const contact = {
    address: pickText(primary, fallback, 'address') ?? clean(page.school.address),
    hours: pickText(primary, fallback, 'hours'),
    phone: clean(content.contact?.phone),
    email: clean(content.contact?.email),
    mapUrl: safeUrl(content.contact?.map_url),
  }

  const gallery = (page.gallery ?? [])
    .filter((photo: GalleryPhoto) => safeUrl(photo.url))
    .map((photo) => ({
      id: photo.id,
      url: photo.url,
      thumbnail: safeUrl(photo.thumbnail) ?? photo.url,
      width: photo.width || 4,
      height: photo.height || 3,
      caption: clean(photo.caption?.[locale]) ?? clean(photo.caption?.[other(locale)]) ?? '',
    }))

  return {
    name: page.school.name,
    headline: pickText(primary, fallback, 'headline') ?? page.school.name,
    tagline: pickText(primary, fallback, 'tagline'),
    about: pickText(primary, fallback, 'about'),
    mission: pickText(primary, fallback, 'mission'),
    welcome: welcomeMessage ? { name: clean(welcomeSource?.name), role: clean(welcomeSource?.role), message: welcomeMessage } : undefined,
    programs: pickList(primary.activities, fallback.activities, (a) => Boolean(clean(a.title) || clean(a.description))),
    grades,
    learning: pickText(primary, fallback, 'learning'),
    stats: pickList(primary.stats, fallback.stats, (s) => Boolean(clean(s.value) && clean(s.label))) as Required<Stat>[],
    gallery,
    notices: pickList(primary.notices, fallback.notices, (n) => Boolean(clean(n.title))).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')),
    admission: admissionIntro || steps.length || documents.length ? { intro: admissionIntro, steps, documents } : undefined,
    faq: pickList(primary.faq, fallback.faq, (f) => Boolean(clean(f.question) && clean(f.answer))) as Required<Faq>[],
    contact,
    social: (content.social ?? []).filter((s) => safeUrl(s.url)),
    accent: content.theme?.accent,
    hasContact: Boolean(contact.address || contact.hours || contact.phone || contact.email || contact.mapUrl),
  }
}

/** Ids of the sections present, in page order: drives the header links. */
export function sectionIds(view: HomeView): { id: string; key: SectionKey }[] {
  const present: [SectionKey, boolean][] = [
    ['about', Boolean(view.about || view.mission || view.welcome)],
    ['programs', view.programs.length > 0 || view.grades.length > 0],
    ['learning', true],
    ['gallery', view.gallery.length > 0],
    ['notices', view.notices.length > 0],
    ['admission', Boolean(view.admission)],
    ['faq', view.faq.length > 0],
    ['contact', view.hasContact],
  ]
  return present.filter(([, shown]) => shown).map(([key]) => ({ id: key, key }))
}

export type SectionKey = 'about' | 'programs' | 'learning' | 'gallery' | 'notices' | 'admission' | 'faq' | 'contact'
