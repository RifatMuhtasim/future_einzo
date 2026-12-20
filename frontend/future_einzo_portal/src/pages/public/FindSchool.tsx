import axios from 'axios'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { pageApi } from '../../api/endpoints'
import { Button, Card, FormError, TextInput } from '../../components/ui'

/** The portal root on the shared host. Every account belongs to one school, so
 * the way in is that school's own address; this form is for people who only
 * know its name. A school with its own address (www.idealschool.com, or
 * localhost:5100 in development) sends the visitor there; one without opens
 * its page here under /<name>. */
export default function FindSchool() {
  const navigate = useNavigate()
  const [slug, setSlug] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
        setError('We could not find a school with that name. Check the spelling, or ask your school for its link.')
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
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <h1 className="mb-1 text-center text-2xl font-semibold">Future Einzo</h1>
      <p className="mb-6 text-center text-sm text-slate-600">Open your school's page to sign in or apply.</p>
      <Card>
        <form onSubmit={submit} className="space-y-4">
          <FormError message={error} />
          <TextInput
            label="School address name"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            hint="For example: sunrise-kg"
            required
            autoFocus
          />
          <Button type="submit" busy={busy} className="w-full">
            Go to school
          </Button>
        </form>
      </Card>
    </main>
  )
}
