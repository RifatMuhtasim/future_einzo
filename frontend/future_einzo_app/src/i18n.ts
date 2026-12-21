import { useSyncExternalStore } from 'react'

import { bn, en, type Strings } from './strings'

export type Locale = 'en' | 'bn'

export const LOCALE_STORAGE_KEY = 'einzo_app_locale'

const DICTIONARIES: Record<Locale, Strings> = { en, bn }

function readLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
    if (saved === 'en' || saved === 'bn') return saved
  } catch {
    // Storage can be unavailable (private mode); fall through to the default.
  }
  const language = typeof navigator === 'undefined' ? '' : (navigator.language ?? '')
  return language.toLowerCase().startsWith('bn') ? 'bn' : 'en'
}

let locale: Locale = readLocale()
const listeners = new Set<() => void>()

function applyDocumentLanguage() {
  if (typeof document !== 'undefined') document.documentElement.lang = locale
}

export function setLocale(next: Locale) {
  if (next === locale) return
  locale = next
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, next)
  } catch {
    // The choice still applies for this visit.
  }
  applyDocumentLanguage()
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}
const getLocale = () => locale

applyDocumentLanguage()

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getLocale, getLocale)
}

/** The strings for the language the user picked. */
export function useStrings(): Strings {
  return DICTIONARIES[useLocale()]
}

/** Fills `{name}` placeholders: fill('{count} left', { count: 3 }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
