import { GRADE_LEVELS } from '@future-einzo/shared'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { Locale } from '../api/types'
import { DICTIONARIES, GRADE_LABELS_BN, LOCALE_STORAGE_KEY, format, gradeValue, initialLocale, type Dict } from './strings'

export interface I18n {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Dict
  /** Fills {placeholders}: f(t.parent.welcome, { name }) */
  f: typeof format
  /** Display name of a class level ("class_1" -> "Class 1" / "প্রথম শ্রেণি"). */
  gradeLabel: (value?: string | null) => string
  /** Localised short date, e.g. 3 Jan 2027 / ৩ জানু, ২০২৭. */
  formatDate: (iso?: string | null) => string
  /** Localised number (Bangla digits in Bangla). */
  formatNumber: (n: number) => string
}

const intlLocale = (locale: Locale) => (locale === 'bn' ? 'bn-BD' : 'en-GB')

function build(locale: Locale, setLocale: (locale: Locale) => void): I18n {
  const dateFormat = new Intl.DateTimeFormat(intlLocale(locale), { day: 'numeric', month: 'short', year: 'numeric' })
  const numberFormat = new Intl.NumberFormat(intlLocale(locale))
  return {
    locale,
    setLocale,
    t: DICTIONARIES[locale],
    f: format,
    gradeLabel: (text) => {
      if (!text) return '—'
      // Accepts the value ("class_1") or the stored label ("Class 1"): a
      // student's grade_level is free text holding the label.
      const value = gradeValue(text)
      if (!value) return text
      if (locale === 'bn' && GRADE_LABELS_BN[value]) return GRADE_LABELS_BN[value]
      return GRADE_LEVELS.find((option) => option.value === value)?.label ?? text
    },
    formatDate: (iso) => {
      if (!iso) return '—'
      // Plain dates (YYYY-MM-DD) are calendar days: parse at noon so no time
      // zone can move them to the previous day.
      const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00` : iso)
      return Number.isNaN(date.getTime()) ? iso : dateFormat.format(date)
    },
    formatNumber: (n) => numberFormat.format(n),
  }
}

const I18nContext = createContext<I18n | null>(null)

/** One language for the whole portal, remembered per browser. It also sets
 * <html lang>, which screen readers and the Bangla typography rules use. */
export function I18nProvider({ children, initial }: { children: ReactNode; initial?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(() => initial ?? initialLocale())
  const setLocale = useCallback((next: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // Private mode or storage full: the choice still applies to this visit.
    }
    setLocaleState(next)
  }, [])
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  const value = useMemo(() => build(locale, setLocale), [locale, setLocale])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

const FALLBACK = build('en', () => {})

/** Outside a provider (isolated component tests) this is English and read-only. */
// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18n {
  return useContext(I18nContext) ?? FALLBACK
}
