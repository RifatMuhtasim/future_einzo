import axios from 'axios'
import { useState, type FormEvent } from 'react'
import { Check, School } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { pageApi } from '../../api/endpoints'
import { Button, FormError, Input, LanguageSwitch } from '../../components/ui'
import { useSeo } from '../../hooks/useSeo'
import { useI18n } from '../../i18n/I18nContext'

/** The portal root on the shared host. Every account belongs to one school, so
 * the way in is that school's own address; this form is for people who only
 * know its name. A school with its own address (www.idealschool.com, or
 * localhost:5100 in development) sends the visitor there; one without opens
 * its page here under /<name>. */
export default function FindSchool() {
  const navigate = useNavigate()
  const { t, locale } = useI18n()
  const [slug, setSlug] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  useSeo({ title: `Future Einzo · ${t.find.title}`, description: t.find.subtitle, locale })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const clean = slug.trim().toLowerCase()
    if (!clean) return
    setBusy(true)
    setError(null)
    try {
      const page = await pageApi.getPublic(clean)
      if (page.domain) {
        // Same protocol as this page: https in production, http in development.
        window.location.assign(`${window.location.protocol}//${page.domain}/`)
        return // the browser is leaving; keep the button busy until it does
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        setError(t.find.notFound)
        setBusy(false)
        return
      }
      // Anything else (e.g. a network blip): fall through to the school's page
      // here, which has its own loading and error states.
    }
    setBusy(false)
    navigate(`/${encodeURIComponent(clean)}`)
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-canvas">
      <div aria-hidden className="absolute -top-40 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-100 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-sun-100 blur-3xl" />
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <span className="flex items-center gap-2 text-lg font-bold text-ink">
          <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white">
            <School size={20} />
          </span>
          Future Einzo
        </span>
        <LanguageSwitch />
      </header>
      <main id="main" className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">{t.find.title}</h1>
          <p className="mt-4 text-lg text-ink-muted">{t.find.subtitle}</p>
          <ul className="mt-8 hidden space-y-3 lg:block">
            {[t.find.point1, t.find.point2, t.find.point3].map((point) => (
              <li key={point} className="flex items-center gap-3 text-ink">
                <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Check size={14} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-md sm:p-8">
          <form onSubmit={submit} className="space-y-5">
            <FormError message={error} />
            <Input
              label={t.find.label}
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              hint={t.find.hint}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              autoFocus
            />
            <Button type="submit" busy={busy} block size="lg">
              {t.find.go}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
