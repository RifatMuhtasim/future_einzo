import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useMemo, useState, type FormEvent } from 'react'

import { errorMessage } from '../../api/client'
import { pageApi } from '../../api/endpoints'
import type { EditablePage, Locale, LocaleContent, PageContent } from '../../api/types'
import { Button, Card, ErrorState, FormError, LoadingState, PageHeader, TextArea, TextInput } from '../../components/ui'
import { useTenantPaths } from '../../tenant/useTenant'

const LOCALES: { value: Locale; label: string }[] = [
  { value: 'bn', label: 'বাংলা (Bangla)' },
  { value: 'en', label: 'English' },
]
const MAX_ACTIVITIES = 12

export default function SchoolPageEditor() {
  const query = useQuery({ queryKey: ['school-page'], queryFn: pageApi.getEditable })
  if (query.isLoading) return <LoadingState />
  if (query.isError || !query.data) {
    return <ErrorState message={errorMessage(query.error, 'The page could not be loaded.')} onRetry={() => query.refetch()} />
  }
  return <Editor page={query.data} />
}

function Editor({ page }: { page: EditablePage }) {
  const paths = useTenantPaths()
  const queryClient = useQueryClient()
  const [content, setContent] = useState<PageContent>(page.content)
  const [logo, setLogo] = useState<File | null>(null)
  const [cover, setCover] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  // Bumped after a save so the file inputs reset (an uncontrolled input would
  // otherwise keep showing the already-uploaded file name).
  const [pickerKey, setPickerKey] = useState(0)

  const save = useMutation({
    mutationFn: () => pageApi.save({ content, logo, cover_photo: cover }),
    onSuccess: () => {
      setError(null)
      setSaved(true)
      setLogo(null)
      setCover(null)
      setPickerKey((n) => n + 1)
      queryClient.invalidateQueries({ queryKey: ['school-page'] })
      queryClient.invalidateQueries({ queryKey: ['public-page'] })
    },
    onError: (err) => {
      setSaved(false)
      setError(errorMessage(err))
    },
  })

  const patch = (locale: Locale, change: Partial<LocaleContent>) => {
    setSaved(false)
    setContent((prev) => ({ ...prev, [locale]: { ...prev[locale], ...change } }))
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    save.mutate()
  }

  return (
    <>
      <PageHeader
        title="School page"
        subtitle="What visitors see on your public page, in both languages."
        actions={
          <a href={paths.home} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-100">
            Open public page
          </a>
        }
      />
      <form onSubmit={submit} className="max-w-3xl space-y-6">
        <FormError message={error} />

        <Card>
          <h2 className="text-sm font-semibold">Your web addresses</h2>
          {page.domains.length ? (
            <ul className="mt-2 space-y-1 text-sm">
              {page.domains.map((domain) => (
                <li key={domain} className="font-mono text-slate-700">{domain}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-slate-600">
              No own address is connected yet. To use your school's own domain (for example www.yourschool.com), contact the platform team.
            </p>
          )}
        </Card>

        <Card className="grid gap-6 sm:grid-cols-2">
          <ImagePicker key={`logo-${pickerKey}`} label="Logo" current={page.logo} file={logo} onPick={(file) => { setLogo(file); setSaved(false) }} />
          <ImagePicker key={`cover-${pickerKey}`} label="Cover photo" current={page.cover_photo} file={cover} onPick={(file) => { setCover(file); setSaved(false) }} wide />
        </Card>

        {LOCALES.map(({ value, label }) => {
          const block = content[value] ?? {}
          const activities = block.activities ?? []
          return (
            <Card key={value} className="space-y-4">
              <h2 className="font-semibold">{label}</h2>
              <TextInput label="Headline" value={block.headline ?? ''} maxLength={200} onChange={(e) => patch(value, { headline: e.target.value })} />
              <TextArea label="About the school" value={block.about ?? ''} maxLength={5000} rows={5} onChange={(e) => patch(value, { about: e.target.value })} />
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-slate-700">Activities</h3>
                {activities.map((activity, index) => (
                  <div key={index} className="space-y-2 rounded-lg bg-slate-50 p-3">
                    <TextInput
                      label={`Activity ${index + 1} title`}
                      value={activity.title ?? ''}
                      maxLength={120}
                      onChange={(e) => patch(value, { activities: activities.map((a, i) => (i === index ? { ...a, title: e.target.value } : a)) })}
                    />
                    <TextArea
                      label="Description"
                      value={activity.description ?? ''}
                      maxLength={500}
                      onChange={(e) => patch(value, { activities: activities.map((a, i) => (i === index ? { ...a, description: e.target.value } : a)) })}
                    />
                    <Button variant="ghost" onClick={() => patch(value, { activities: activities.filter((_, i) => i !== index) })}>
                      Remove activity
                    </Button>
                  </div>
                ))}
                {activities.length < MAX_ACTIVITIES && (
                  <Button variant="secondary" onClick={() => patch(value, { activities: [...activities, { title: '', description: '' }] })}>
                    + Add activity
                  </Button>
                )}
              </div>
            </Card>
          )
        })}

        <div className="flex items-center gap-3">
          <Button type="submit" busy={save.isPending}>
            Save page
          </Button>
          {saved && <span className="text-sm text-emerald-700">Saved. Your public page is updated.</span>}
        </div>
      </form>
    </>
  )
}

function ImagePicker({ label, current, file, onPick, wide }: { label: string; current: string | null; file: File | null; onPick: (file: File | null) => void; wide?: boolean }) {
  // One object URL per chosen file, released when the file changes or the
  // picker unmounts (creating one on every render leaks).
  const objectUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])
  useEffect(() => () => { if (objectUrl) URL.revokeObjectURL(objectUrl) }, [objectUrl])
  const preview = objectUrl ?? current
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-slate-700">{label}</p>
      <div className={`overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 ${wide ? 'aspect-[16/6]' : 'h-24 w-24'}`}>
        {preview ? <img src={preview} alt="" className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center text-xs text-slate-400">No image</span>}
      </div>
      <input type="file" accept="image/*" aria-label={`Choose ${label.toLowerCase()}`} onChange={(e) => onPick(e.target.files?.[0] ?? null)} className="block text-sm" />
    </div>
  )
}
