import type { LocaleContent, PageContent } from '../../api/types'

/** Drops blank rows and blank fields, so the saved page holds only what the
 * school actually wrote (the homepage hides anything empty either way). */
export function pruneContent(content: PageContent): PageContent {
  const text = (v?: string) => (v ?? '').trim()
  const hasAny = (o: object) => Object.values(o).some((v) => (typeof v === 'string' ? v.trim() : Array.isArray(v) ? v.length : v))
  const out: PageContent = {}
  if (content.theme?.accent) out.theme = { accent: content.theme.accent }
  if (content.grades?.length) out.grades = content.grades
  const contact = Object.fromEntries(Object.entries(content.contact ?? {}).map(([k, v]) => [k, text(v)]).filter(([, v]) => v))
  if (Object.keys(contact).length) out.contact = contact
  const social = (content.social ?? []).filter((s) => text(s.url)).map((s) => ({ network: s.network, url: text(s.url) }))
  if (social.length) out.social = social
  for (const locale of ['bn', 'en'] as const) {
    const block = content[locale]
    if (!block) continue
    const next: LocaleContent = {}
    for (const key of ['headline', 'tagline', 'about', 'mission', 'learning', 'address', 'hours'] as const) {
      if (text(block[key])) next[key] = text(block[key])
    }
    if (block.welcome && hasAny(block.welcome)) next.welcome = block.welcome
    for (const key of ['activities', 'stats', 'notices', 'faq'] as const) {
      const items = (block[key] as object[] | undefined)?.filter(hasAny)
      if (items?.length) (next as Record<string, unknown>)[key] = items
    }
    if (block.admission) {
      const steps = (block.admission.steps ?? []).map(text).filter(Boolean)
      const documents = (block.admission.documents ?? []).map(text).filter(Boolean)
      const intro = text(block.admission.intro)
      if (intro || steps.length || documents.length) {
        next.admission = {}
        if (intro) next.admission.intro = intro
        if (steps.length) next.admission.steps = steps
        if (documents.length) next.admission.documents = documents
      }
    }
    out[locale] = next
  }
  return out
}
