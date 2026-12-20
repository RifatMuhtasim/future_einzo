import type { Locale } from '../api/types'

export const LOCALE_STORAGE_KEY = 'future_einzo_portal_locale'

export const STRINGS = {
  en: {
    signUp: 'Sign-Up',
    login: 'Login',
    openPortal: 'Open portal',
    about: 'About us',
    activities: 'Activities',
    address: 'Address',
    language: 'Language',
    notFound: 'School not found',
    notFoundBody: 'Check the web address, or ask your school for the correct link.',
    loading: 'Loading…',
    noContent: 'This school has not published its page yet.',
    welcome: 'Welcome',
  },
  bn: {
    signUp: 'সাইন-আপ',
    login: 'লগইন',
    openPortal: 'পোর্টাল খুলুন',
    about: 'আমাদের সম্পর্কে',
    activities: 'কার্যক্রম',
    address: 'ঠিকানা',
    language: 'ভাষা',
    notFound: 'স্কুল পাওয়া যায়নি',
    notFoundBody: 'ওয়েব ঠিকানাটি যাচাই করুন, অথবা স্কুলের কাছ থেকে সঠিক লিংক নিন।',
    loading: 'লোড হচ্ছে…',
    noContent: 'এই স্কুল এখনো তাদের পেজ প্রকাশ করেনি।',
    welcome: 'স্বাগতম',
  },
} satisfies Record<Locale, Record<string, string>>

export function initialLocale(): Locale {
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
  return stored === 'en' || stored === 'bn' ? stored : 'bn'
}
