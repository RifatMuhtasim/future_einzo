import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button, Card, TextInput } from '../../components/ui'

/** The portal root. Every account belongs to one school, so the way in is that
 * school's own address; this form is for people who only know its name. */
export default function FindSchool() {
  const navigate = useNavigate()
  const [slug, setSlug] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const clean = slug.trim().toLowerCase()
    if (clean) navigate(`/${encodeURIComponent(clean)}`)
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <h1 className="mb-1 text-center text-2xl font-semibold">Future Einzo</h1>
      <p className="mb-6 text-center text-sm text-slate-600">Open your school's page to sign in or apply.</p>
      <Card>
        <form onSubmit={submit} className="space-y-4">
          <TextInput
            label="School address name"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            hint="For example: sunrise-kg"
            required
            autoFocus
          />
          <Button type="submit" className="w-full">
            Go to school
          </Button>
        </form>
      </Card>
    </main>
  )
}
