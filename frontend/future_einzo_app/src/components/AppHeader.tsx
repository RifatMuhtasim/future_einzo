import { useEffect, useRef, useState } from 'react'

import { removeSchool, signOut, useSession } from '../auth/session'
import { setLocale, useLocale, useStrings, type Locale } from '../i18n'
import { RemoveSchoolDialog } from './RemoveSchoolDialog'

const LOCALES: Locale[] = ['en', 'bn']

function LanguageToggle() {
  const t = useStrings()
  const locale = useLocale()
  return (
    <div role="group" aria-label={t.language.label} className="flex overflow-hidden rounded-lg border border-slate-300">
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
          className={`min-h-11 px-3 text-sm ${
            locale === code ? 'bg-teal-700 font-medium text-white' : 'bg-white text-slate-700'
          }`}
        >
          {t.language[code]}
        </button>
      ))}
    </div>
  )
}

/** The school name, top-right. It opens a small menu to change or remove the school. */
function SchoolMenu() {
  const t = useStrings()
  const { school, signedIn } = useSession()
  const [open, setOpen] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Signed out underneath the dialog (e.g. the token expired mid-sync): drop it,
  // so it does not reappear at the next sign-in.
  if (confirming && !signedIn) setConfirming(false)

  if (!school) return null

  const chooseRemove = () => {
    setOpen(false)
    // Signed out there is nothing to lose or sign out of, so no confirmation.
    if (signedIn) setConfirming(true)
    else void removeSchool()
  }

  return (
    <div ref={root} className="relative min-w-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t.header.schoolMenu}: ${school.name}`}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 max-w-full items-center gap-1 rounded-lg px-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
      >
        <span className="truncate">{school.name}</span>
        <span aria-hidden className="text-xs text-slate-500">
          ▾
        </span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-40 mt-1 w-64 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={chooseRemove}
            className="block min-h-11 w-full px-4 text-left text-sm text-slate-800 hover:bg-slate-100"
          >
            {t.header.changeSchool}
          </button>
        </div>
      )}
      {confirming && <RemoveSchoolDialog onClose={() => setConfirming(false)} />}
    </div>
  )
}

/** Brand and language on the left; school name and sign-out on the right. */
export function AppHeader() {
  const t = useStrings()
  const { school, signedIn } = useSession()
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b px-4 py-1">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-teal-700">{t.brand}</span>
        <LanguageToggle />
      </div>
      {school && (
        <div className="ml-auto flex min-w-0 items-center gap-1">
          <SchoolMenu />
          {signedIn && (
            <button
              type="button"
              onClick={signOut}
              className="min-h-11 shrink-0 rounded-lg px-3 text-sm text-slate-700 hover:bg-slate-100"
            >
              {t.header.signOut}
            </button>
          )}
        </div>
      )}
    </header>
  )
}
