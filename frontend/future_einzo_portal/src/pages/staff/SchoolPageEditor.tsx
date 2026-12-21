import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { GRADE_LEVELS } from '@future-einzo/shared'
import { useEffect, useMemo, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { ExternalLink, Globe, ImageIcon, Images, Palette, Phone, Save, Type } from 'lucide-react'

import { errorMessage } from '../../api/client'
import { pageApi } from '../../api/endpoints'
import { SOCIAL_NETWORKS, type EditablePage, type SocialNetwork, type Locale, type LocaleContent, type PageContent } from '../../api/types'
import {
  Button,
  ButtonAnchor,
  Card,
  CardHeader,
  Checkbox,
  ErrorState,
  FormError,
  Input,
  PageHeader,
  Select,
  SkeletonForm,
  TextArea,
  cx,
  useToast,
} from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { DEFAULT_ACCENT, safeAccent } from '../../theme/accent'
import { useTenantPaths } from '../../tenant/useTenant'
import { GalleryManager } from './GalleryManager'
import { ListEditor } from './ListEditor'
import { pruneContent } from './pruneContent'

type Tab = 'branding' | 'content' | 'contact' | 'gallery'
const URL_RE = /^https?:\/\/\S+$/i
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SchoolPageEditor() {
  const { t } = useI18n()
  const query = useQuery({ queryKey: ['school-page'], queryFn: pageApi.getEditable })
  if (query.isLoading) return <SkeletonForm fields={5} />
  if (query.isError || !query.data) {
    return <ErrorState message={errorMessage(query.error, t.editor.loadError)} onRetry={() => query.refetch()} />
  }
  return <Editor page={query.data} />
}

function Editor({ page }: { page: EditablePage }) {
  const { t } = useI18n()
  const paths = useTenantPaths()
  const toast = useToast()
  const queryClient = useQueryClient()
  const [tab, setTab] = useState<Tab>('branding')
  const [editLocale, setEditLocale] = useState<Locale>('bn')
  const [content, setContent] = useState<PageContent>(page.content ?? {})
  const [logo, setLogo] = useState<File | null>(null)
  const [cover, setCover] = useState<File | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)
  // Bumped after a save so the file pickers reset.
  const [pickerKey, setPickerKey] = useState(0)
  const [saved, setSaved] = useState(() => JSON.stringify(pruneContent(page.content ?? {})))
  const dirty = Boolean(logo || cover) || JSON.stringify(pruneContent(content)) !== saved

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const save = useMutation({
    mutationFn: (clean: PageContent) => pageApi.save({ content: clean, logo, cover_photo: cover }),
    onSuccess: (data) => {
      setSaved(JSON.stringify(pruneContent(data.content)))
      setContent(data.content)
      setError(null)
      setLogo(null)
      setCover(null)
      setPickerKey((n) => n + 1)
      toast.success(t.editor.savedToast)
      queryClient.invalidateQueries({ queryKey: ['school-page'] })
      queryClient.invalidateQueries({ queryKey: ['public-page'] })
    },
    onError: (err) => setError(errorMessage(err, t.common.genericError)),
  })

  const validate = (): Record<string, string> => {
    const found: Record<string, string> = {}
    const mapUrl = content.contact?.map_url?.trim()
    if (mapUrl && !URL_RE.test(mapUrl)) found.map_url = t.editor.invalidUrl
    const email = content.contact?.email?.trim()
    if (email && !EMAIL_RE.test(email)) found.email = t.auth.invalidEmail
    ;(content.social ?? []).forEach((s, i) => {
      if (s.url.trim() && !URL_RE.test(s.url.trim())) found[`social-${i}`] = t.editor.invalidUrl
    })
    return found
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) {
      setTab('contact')
      return
    }
    save.mutate(pruneContent(content))
  }

  const block = content[editLocale] ?? {}
  const patch = (change: Partial<LocaleContent>) => setContent((prev) => ({ ...prev, [editLocale]: { ...prev[editLocale], ...change } }))
  const setShared = (change: Partial<PageContent>) => setContent((prev) => ({ ...prev, ...change }))

  const tabs: { id: Tab; label: string; icon: ReactNode }[] = [
    { id: 'branding', label: t.editor.tabBranding, icon: <Palette size={17} aria-hidden /> },
    { id: 'content', label: t.editor.tabContent, icon: <Type size={17} aria-hidden /> },
    { id: 'contact', label: t.editor.tabContact, icon: <Phone size={17} aria-hidden /> },
    { id: 'gallery', label: t.editor.tabGallery, icon: <Images size={17} aria-hidden /> },
  ]
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = tabs.findIndex((x) => x.id === tab)
    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    event.preventDefault()
    const next = tabs[(index + delta + tabs.length) % tabs.length].id
    setTab(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  return (
    <>
      <PageHeader
        title={t.editor.title}
        subtitle={t.editor.subtitle}
        actions={
          <ButtonAnchor href={paths.home} target="_blank" rel="noreferrer" variant="secondary" size="sm" icon={<ExternalLink size={16} aria-hidden />}>
            {t.editor.openPublic}
          </ButtonAnchor>
        }
      />

      <div role="tablist" aria-label={t.editor.title} className="-mx-1 mb-6 flex gap-1 overflow-x-auto border-b border-line px-1">
        {tabs.map((item) => (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            aria-controls={`panel-${item.id}`}
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => setTab(item.id)}
            onKeyDown={onTabKey}
            className={cx(
              '-mb-px flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-4 text-sm font-semibold transition-colors',
              tab === item.id ? 'border-accent text-accent' : 'border-transparent text-ink-muted hover:text-ink',
            )}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'gallery' ? (
        <div role="tabpanel" id="panel-gallery" aria-labelledby="tab-gallery">
          <GalleryManager />
        </div>
      ) : (
        <form onSubmit={submit} className="max-w-3xl space-y-6 pb-24" noValidate>
          <FormError message={error} />

          {tab === 'branding' && (
            <div role="tabpanel" id="panel-branding" aria-labelledby="tab-branding" className="space-y-6">
              <Card>
                <CardHeader title={t.editor.addresses} icon={<Globe size={18} />} />
                {page.domains.length ? (
                  <ul className="flex flex-wrap gap-2">
                    {page.domains.map((domain) => (
                      <li key={domain} className="rounded-lg bg-surface-muted px-3 py-1.5 font-mono text-sm text-ink">
                        {domain}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-ink-muted">{t.editor.noAddress}</p>
                )}
              </Card>
              <Card>
                <CardHeader title={`${t.editor.logo} · ${t.editor.cover}`} icon={<ImageIcon size={18} />} description={t.editor.imageHint} />
                <div className="grid gap-6 sm:grid-cols-[10rem_1fr]">
                  <ImagePicker key={`logo-${pickerKey}`} label={t.editor.logo} current={page.logo} file={logo} onPick={setLogo} />
                  <ImagePicker key={`cover-${pickerKey}`} label={t.editor.cover} current={page.cover_photo} file={cover} onPick={setCover} wide />
                </div>
              </Card>
              <Card>
                <CardHeader title={t.editor.accent} icon={<Palette size={18} />} description={t.editor.accentHint} />
                <AccentPicker value={content.theme?.accent} onChange={(accent) => setShared({ theme: accent ? { accent } : {} })} />
              </Card>
              <Card>
                <CardHeader title={t.editor.grades} description={t.editor.gradesHint} />
                <GradePicker value={content.grades ?? []} onChange={(grades) => setShared({ grades })} />
              </Card>
            </div>
          )}

          {tab === 'content' && (
            <div role="tabpanel" id="panel-content" aria-labelledby="tab-content" className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-accent-soft p-4">
                <div>
                  <p className="text-sm font-semibold text-ink">{t.editor.editingLanguage}</p>
                  <p className="text-xs text-ink-muted">{t.editor.otherLanguageHint}</p>
                </div>
                <div role="group" aria-label={t.editor.editingLanguage} className="inline-flex rounded-lg bg-surface p-0.5 ring-1 ring-line">
                  {(['bn', 'en'] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      lang={value}
                      aria-pressed={editLocale === value}
                      onClick={() => setEditLocale(value)}
                      className={cx('min-h-9 rounded-md px-4 text-sm font-semibold', editLocale === value ? 'bg-accent text-white' : 'text-ink-muted hover:text-ink')}
                    >
                      {value === 'bn' ? 'বাংলা' : 'English'}
                    </button>
                  ))}
                </div>
              </div>
              {/* lang on the wrapper: Bangla text is typed and shown with Bangla typography. */}
              <div lang={editLocale} key={editLocale} className="space-y-6">
                <Card>
                  <CardHeader title={t.editor.hero} />
                  <div className="space-y-4">
                    <Input label={t.editor.headline} value={block.headline ?? ''} maxLength={200} onChange={(e) => patch({ headline: e.target.value })} />
                    <TextArea label={t.editor.tagline} hint={t.editor.taglineHint} rows={2} value={block.tagline ?? ''} maxLength={300} onChange={(e) => patch({ tagline: e.target.value })} />
                  </div>
                </Card>
                <Card>
                  <CardHeader title={t.editor.aboutSection} />
                  <div className="space-y-4">
                    <TextArea label={t.editor.about} rows={5} value={block.about ?? ''} maxLength={5000} onChange={(e) => patch({ about: e.target.value })} />
                    <TextArea label={t.editor.mission} rows={3} value={block.mission ?? ''} maxLength={1000} onChange={(e) => patch({ mission: e.target.value })} />
                  </div>
                </Card>
                <Card>
                  <CardHeader title={t.editor.welcome} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label={t.editor.welcomeName} value={block.welcome?.name ?? ''} maxLength={120} onChange={(e) => patch({ welcome: { ...block.welcome, name: e.target.value } })} />
                    <Input label={t.editor.welcomeRole} value={block.welcome?.role ?? ''} maxLength={120} onChange={(e) => patch({ welcome: { ...block.welcome, role: e.target.value } })} />
                    <TextArea className="sm:col-span-2" label={t.editor.welcomeMessage} rows={4} value={block.welcome?.message ?? ''} maxLength={2000} onChange={(e) => patch({ welcome: { ...block.welcome, message: e.target.value } })} />
                  </div>
                </Card>
                <Card>
                  <CardHeader title={t.editor.programs} />
                  <ListEditor
                    items={block.activities ?? []}
                    onChange={(activities) => patch({ activities })}
                    max={12}
                    newItem={() => ({ title: '', description: '' })}
                    addLabel={t.editor.addProgram}
                    render={(item, update) => (
                      <>
                        <Input label={t.editor.programTitle} value={item.title ?? ''} maxLength={120} onChange={(e) => update({ ...item, title: e.target.value })} />
                        <TextArea label={t.editor.programDescription} rows={2} value={item.description ?? ''} maxLength={500} onChange={(e) => update({ ...item, description: e.target.value })} />
                      </>
                    )}
                  />
                </Card>
                <Card>
                  <CardHeader title={t.editor.learning} description={t.editor.learningHint} />
                  <TextArea label={t.editor.learning} rows={3} value={block.learning ?? ''} maxLength={1000} onChange={(e) => patch({ learning: e.target.value })} />
                </Card>
                <Card>
                  <CardHeader title={t.editor.stats} />
                  <ListEditor
                    items={block.stats ?? []}
                    onChange={(stats) => patch({ stats })}
                    max={6}
                    newItem={() => ({ value: '', label: '' })}
                    addLabel={t.editor.addStat}
                    render={(item, update) => (
                      <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
                        <Input label={t.editor.statValue} value={item.value ?? ''} maxLength={20} placeholder="350+" onChange={(e) => update({ ...item, value: e.target.value })} />
                        <Input label={t.editor.statLabel} value={item.label ?? ''} maxLength={60} onChange={(e) => update({ ...item, label: e.target.value })} />
                      </div>
                    )}
                  />
                </Card>
                <Card>
                  <CardHeader title={t.editor.notices} />
                  <ListEditor
                    items={block.notices ?? []}
                    onChange={(notices) => patch({ notices })}
                    max={20}
                    newItem={() => ({ title: '', body: '', date: new Date().toISOString().slice(0, 10) })}
                    addLabel={t.editor.addNotice}
                    render={(item, update) => (
                      <>
                        <div className="grid gap-3 sm:grid-cols-[1fr_11rem]">
                          <Input label={t.editor.noticeTitle} value={item.title ?? ''} maxLength={160} onChange={(e) => update({ ...item, title: e.target.value })} />
                          <Input label={t.editor.noticeDate} type="date" value={item.date ?? ''} onChange={(e) => update({ ...item, date: e.target.value })} />
                        </div>
                        <TextArea label={t.editor.noticeBody} rows={2} value={item.body ?? ''} maxLength={1000} onChange={(e) => update({ ...item, body: e.target.value })} />
                      </>
                    )}
                  />
                </Card>
                <Card>
                  <CardHeader title={t.editor.admission} />
                  <div className="space-y-5">
                    <TextArea label={t.editor.admissionIntro} rows={2} value={block.admission?.intro ?? ''} maxLength={1000} onChange={(e) => patch({ admission: { ...block.admission, intro: e.target.value } })} />
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-ink">{t.editor.steps}</h3>
                      <ListEditor
                        items={block.admission?.steps ?? []}
                        onChange={(steps) => patch({ admission: { ...block.admission, steps } })}
                        max={8}
                        newItem={() => ''}
                        addLabel={t.editor.addStep}
                        render={(item, update, index) => <Input label={`${t.editor.steps} ${index + 1}`} value={item} maxLength={300} onChange={(e) => update(e.target.value)} />}
                      />
                    </div>
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-ink">{t.editor.documents}</h3>
                      <ListEditor
                        items={block.admission?.documents ?? []}
                        onChange={(documents) => patch({ admission: { ...block.admission, documents } })}
                        max={12}
                        newItem={() => ''}
                        addLabel={t.editor.addDocument}
                        render={(item, update, index) => <Input label={`${t.editor.documents} ${index + 1}`} value={item} maxLength={200} onChange={(e) => update(e.target.value)} />}
                      />
                    </div>
                  </div>
                </Card>
                <Card>
                  <CardHeader title={t.editor.faq} />
                  <ListEditor
                    items={block.faq ?? []}
                    onChange={(faq) => patch({ faq })}
                    max={20}
                    newItem={() => ({ question: '', answer: '' })}
                    addLabel={t.editor.addFaq}
                    render={(item, update) => (
                      <>
                        <Input label={t.editor.question} value={item.question ?? ''} maxLength={300} onChange={(e) => update({ ...item, question: e.target.value })} />
                        <TextArea label={t.editor.answer} rows={3} value={item.answer ?? ''} maxLength={2000} onChange={(e) => update({ ...item, answer: e.target.value })} />
                      </>
                    )}
                  />
                </Card>
                <Card>
                  <CardHeader title={`${t.editor.address} · ${t.editor.hours}`} />
                  <div className="space-y-4">
                    <TextArea label={t.editor.address} rows={2} value={block.address ?? ''} maxLength={300} onChange={(e) => patch({ address: e.target.value })} />
                    <Input label={t.editor.hours} value={block.hours ?? ''} maxLength={300} onChange={(e) => patch({ hours: e.target.value })} />
                  </div>
                </Card>
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <div role="tabpanel" id="panel-contact" aria-labelledby="tab-contact" className="space-y-6">
              <Card>
                <CardHeader title={t.editor.contactSection} icon={<Phone size={18} />} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label={t.editor.phone} type="tel" value={content.contact?.phone ?? ''} maxLength={40} onChange={(e) => setShared({ contact: { ...content.contact, phone: e.target.value } })} />
                  <Input label={t.editor.email} type="email" value={content.contact?.email ?? ''} maxLength={254} error={errors.email} onChange={(e) => setShared({ contact: { ...content.contact, email: e.target.value } })} />
                  <Input
                    className="sm:col-span-2"
                    label={t.editor.mapUrl}
                    type="url"
                    hint={t.editor.mapHint}
                    placeholder="https://maps.google.com/…"
                    value={content.contact?.map_url ?? ''}
                    maxLength={500}
                    error={errors.map_url}
                    onChange={(e) => setShared({ contact: { ...content.contact, map_url: e.target.value } })}
                  />
                </div>
              </Card>
              <Card>
                <CardHeader title={t.editor.social} />
                <ListEditor
                  items={content.social ?? []}
                  onChange={(social) => setShared({ social })}
                  max={SOCIAL_NETWORKS.length}
                  newItem={() => ({ network: 'facebook' as SocialNetwork, url: '' })}
                  addLabel={t.editor.addSocial}
                  render={(item, update, index) => (
                    <div className="grid gap-3 sm:grid-cols-[11rem_1fr]">
                      <Select
                        label={t.editor.network}
                        value={item.network}
                        onChange={(e) => update({ ...item, network: e.target.value as typeof item.network })}
                        options={SOCIAL_NETWORKS.map((n) => ({ value: n, label: n === 'x' ? 'X' : n[0].toUpperCase() + n.slice(1) }))}
                      />
                      <Input label={t.editor.url} type="url" placeholder="https://" value={item.url} maxLength={500} error={errors[`social-${index}`]} onChange={(e) => update({ ...item, url: e.target.value })} />
                    </div>
                  )}
                />
              </Card>
            </div>
          )}

          {/* Sticky save bar: always reachable on a long form, and says when something is unsaved. */}
          <div className="fixed inset-x-0 bottom-16 z-20 border-t border-line bg-surface/95 backdrop-blur lg:bottom-0 lg:left-64">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
              <p className="text-sm text-ink-muted" aria-live="polite">
                {dirty ? t.editor.unsaved : ''}
              </p>
              <Button type="submit" busy={save.isPending} disabled={!dirty} icon={<Save size={17} aria-hidden />}>
                {t.editor.savePage}
              </Button>
            </div>
          </div>
        </form>
      )}
    </>
  )
}

function AccentPicker({ value, onChange }: { value?: string; onChange: (value: string) => void }) {
  const { t } = useI18n()
  const current = value || DEFAULT_ACCENT
  const used = safeAccent(current)
  return (
    <div className="flex flex-wrap items-center gap-4">
      <label className="flex items-center gap-3">
        <span className="sr-only">{t.editor.accent}</span>
        <input
          type="color"
          value={current}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-16 cursor-pointer rounded-lg border border-line-strong bg-surface p-1"
        />
        <code className="font-mono text-sm text-ink">{current}</code>
      </label>
      {/* Preview with the contrast-safe colour the site will actually use. */}
      <span className="inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-semibold text-white" style={{ background: used }}>
        {t.home.applyNow}
      </span>
      {used.toLowerCase() !== current.toLowerCase() && <code className="font-mono text-xs text-ink-subtle">→ {used}</code>}
      {value && (
        <Button variant="ghost" size="sm" onClick={() => onChange('')}>
          {t.editor.resetAccent}
        </Button>
      )}
    </div>
  )
}

function GradePicker({ value, onChange }: { value: string[]; onChange: (value: string[]) => void }) {
  const { gradeLabel } = useI18n()
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {GRADE_LEVELS.map((grade) => (
        <Checkbox
          key={grade.value}
          label={gradeLabel(grade.value)}
          checked={value.includes(grade.value)}
          onChange={(e) =>
            // Kept in GRADE_LEVELS order, so the page lists classes youngest first.
            onChange(GRADE_LEVELS.map((g) => g.value as string).filter((g) => (g === grade.value ? e.target.checked : value.includes(g))))
          }
        />
      ))}
    </div>
  )
}

function ImagePicker({ label, current, file, onPick, wide }: { label: string; current: string | null; file: File | null; onPick: (file: File | null) => void; wide?: boolean }) {
  const { t } = useI18n()
  // One object URL per chosen file, released when the file changes or the
  // picker unmounts (creating one on every render leaks).
  const objectUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])
  useEffect(() => () => { if (objectUrl) URL.revokeObjectURL(objectUrl) }, [objectUrl])
  const preview = objectUrl ?? current
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-ink">{label}</p>
      <div className={cx('overflow-hidden rounded-xl border border-dashed border-line-strong bg-surface-muted', wide ? 'aspect-[16/7]' : 'h-32 w-32')}>
        {preview ? (
          <img src={preview} alt="" className={cx('h-full w-full', wide ? 'object-cover' : 'object-contain')} />
        ) : (
          <span className="flex h-full items-center justify-center text-xs text-ink-subtle">{t.editor.noImage}</span>
        )}
      </div>
      <label className="inline-flex min-h-9 cursor-pointer items-center rounded-md border border-line-strong bg-surface px-3 text-sm font-semibold shadow-xs hover:bg-surface-muted focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent">
        {t.editor.chooseImage}
        <input type="file" accept="image/jpeg,image/png,image/webp" aria-label={`${t.editor.chooseImage}: ${label}`} onChange={(e) => onPick(e.target.files?.[0] ?? null)} className="sr-only" />
      </label>
    </div>
  )
}
