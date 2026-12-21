import { useRef, useState, type FormEvent } from 'react'

import { Button, Message, TextField } from '../components/form'
import { useStrings } from '../i18n'
import { findSchool, type LookupFailure, type LookupResult } from './schoolLookup'
import { selectSchool } from './session'

type Found = Extract<LookupResult, { ok: true }>

/** First-run screen: look the school up once, confirm it, remember it. */
export function SelectSchoolScreen() {
  const t = useStrings()
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<LookupFailure | null>(null)
  const [found, setFound] = useState<Found | null>(null)

  // Bumped by every search and every edit, so an answer that arrives after the
  // text changed is dropped instead of offering a school the box no longer shows.
  const latestRequest = useRef(0)

  const search = async (event: FormEvent) => {
    event.preventDefault()
    if (busy) return
    const request = ++latestRequest.current
    setBusy(true)
    setError(null)
    setFound(null)
    const result = await findSchool(query)
    if (request !== latestRequest.current) return
    setBusy(false)
    if (result.ok) setFound(result)
    else setError(result.reason)
  }

  return (
    <section className="mx-auto w-full max-w-md space-y-5 p-4">
      <div>
        <h1 className="text-2xl font-semibold">{t.select.title}</h1>
        <p className="mt-1 text-slate-600">{t.select.subtitle}</p>
      </div>

      <form onSubmit={search} className="space-y-4" noValidate>
        {error && <Message tone="error">{t.select.errors[error]}</Message>}
        <TextField
          label={t.select.label}
          hint={t.select.hint}
          value={query}
          onChange={(event) => {
            latestRequest.current++ // any search still running is now stale
            setQuery(event.target.value)
            setFound(null)
            setError(null)
            setBusy(false)
          }}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoComplete="off"
          enterKeyHint="search"
          required
          autoFocus
        />
        <Button type="submit" block busy={busy} busyLabel={t.select.searching} disabled={!query.trim()}>
          {t.select.search}
        </Button>
        <p className="text-sm text-slate-500">{t.select.internetNote}</p>
      </form>

      {found && (
        <div className="space-y-3 rounded-lg border border-teal-700 bg-teal-50 p-4" aria-live="polite">
          <div>
            <p className="text-lg font-semibold text-slate-900">{found.school.name}</p>
            {found.address && <p className="text-sm text-slate-600">{found.address}</p>}
          </div>
          <Button block onClick={() => selectSchool(found.school)}>
            {t.select.choose}
          </Button>
        </div>
      )}
    </section>
  )
}
