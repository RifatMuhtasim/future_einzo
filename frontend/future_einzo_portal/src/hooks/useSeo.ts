import { useEffect } from 'react'

const PLATFORM = 'Future Einzo'

function setMeta(attr: 'name' | 'property', key: string, value: string | undefined) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!value) {
    tag?.remove()
    return
  }
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.content = value
}

export interface Seo {
  title: string
  description?: string
  image?: string | null
  locale?: 'bn' | 'en'
}

/** Title, meta description and Open Graph / Twitter tags for one page, so a
 * school's link shared on Facebook or WhatsApp shows its name, text and photo. */
export function useSeo(seo: Seo | null) {
  const { title, description, image, locale } = seo ?? {}
  useEffect(() => {
    if (!title) return
    const text = description ? description.replace(/\s+/g, ' ').trim().slice(0, 160) : undefined
    document.title = title
    setMeta('name', 'description', text)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', text)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', window.location.href)
    setMeta('property', 'og:image', image ?? undefined)
    setMeta('property', 'og:locale', locale === 'bn' ? 'bn_BD' : 'en_GB')
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    return () => {
      document.title = PLATFORM
    }
  }, [title, description, image, locale])
}
