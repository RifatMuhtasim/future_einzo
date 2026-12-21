import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, ImagePlus, Images, Trash2 } from 'lucide-react'

import { errorMessage } from '../../api/client'
import { galleryApi } from '../../api/endpoints'
import type { SchoolPhoto } from '../../api/types'
import { ConfirmDialog, EmptyState, ErrorState, Input, SkeletonCards, buttonClass, cx, useToast } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'

const MAX_PHOTOS = 24

/** Gallery photos are files, so each change is saved straight away (unlike the
 * page text, which is saved with the page). */
export function GalleryManager() {
  const { t, f } = useI18n()
  const toast = useToast()
  const queryClient = useQueryClient()
  const query = useQuery({ queryKey: ['gallery'], queryFn: galleryApi.list })
  const [deleting, setDeleting] = useState<SchoolPhoto | null>(null)
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['gallery'] })
    queryClient.invalidateQueries({ queryKey: ['public-page'] })
  }

  const upload = useMutation({
    // One file at a time: kinder to a slow uplink, and one bad file does not stop the rest.
    mutationFn: async (files: File[]) => {
      let done = 0
      for (const file of files) {
        try {
          await galleryApi.upload(file)
          done++
        } catch (err) {
          toast.error(`${file.name}: ${errorMessage(err, t.common.genericError)}`)
        }
      }
      return done
    },
    onSuccess: (done) => {
      if (done) toast.success(t.editor.photosUploaded)
      refresh()
    },
  })

  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Parameters<typeof galleryApi.update>[1] }) => galleryApi.update(id, body),
    onSuccess: refresh,
    onError: (err) => toast.error(errorMessage(err, t.common.genericError)),
  })

  const remove = useMutation({
    mutationFn: (id: string) => galleryApi.remove(id),
    onSuccess: () => {
      setDeleting(null)
      toast.success(t.editor.photoDeleted)
      refresh()
    },
    onError: (err) => toast.error(errorMessage(err, t.common.genericError)),
  })

  const photos = query.data ?? []
  const swap = async (a: SchoolPhoto, b: SchoolPhoto) => {
    // Distinct positions even if two photos shared one.
    const [pa, pb] = a.position === b.position ? [b.position + 1, a.position] : [b.position, a.position]
    await update.mutateAsync({ id: a.id, body: { position: pa } })
    await update.mutateAsync({ id: b.id, body: { position: pb } })
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-muted">{f(t.editor.galleryHint, { max: MAX_PHOTOS })}</p>
        <label
          className={cx(
            buttonClass({ variant: 'primary', size: 'md' }),
            'cursor-pointer focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent',
            (upload.isPending || photos.length >= MAX_PHOTOS) && 'pointer-events-none opacity-60',
          )}
        >
          <ImagePlus size={18} aria-hidden />
          {upload.isPending ? t.profile.uploading : t.editor.uploadPhotos}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="sr-only"
            disabled={upload.isPending || photos.length >= MAX_PHOTOS}
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []).slice(0, MAX_PHOTOS - photos.length)
              if (files.length) upload.mutate(files)
              e.target.value = ''
            }}
          />
        </label>
      </div>

      {query.isLoading && <SkeletonCards count={3} />}
      {query.isError && <ErrorState message={errorMessage(query.error, t.common.genericError)} onRetry={() => query.refetch()} />}
      {query.data?.length === 0 && (
        <EmptyState title={t.editor.galleryEmpty} icon={<Images size={22} />}>
          {t.editor.galleryEmptyBody}
        </EmptyState>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <li key={photo.id} className="overflow-hidden rounded-xl border border-line bg-surface shadow-xs">
            <img
              src={photo.thumbnail ?? photo.image}
              alt=""
              width={photo.width || 400}
              height={photo.height || 300}
              loading="lazy"
              className="aspect-[4/3] w-full bg-surface-muted object-cover"
            />
            <div className="space-y-3 p-4">
              <CaptionInput label={t.editor.captionBn} lang="bn" initial={photo.caption_bn} onSave={(value) => update.mutate({ id: photo.id, body: { caption_bn: value } })} />
              <CaptionInput label={t.editor.captionEn} lang="en" initial={photo.caption_en} onSave={(value) => update.mutate({ id: photo.id, body: { caption_en: value } })} />
              <div className="flex items-center justify-between border-t border-line pt-3">
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label={t.home.previous}
                    disabled={index === 0 || update.isPending}
                    onClick={() => swap(photo, photos[index - 1])}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-subtle hover:bg-surface-muted hover:text-ink disabled:opacity-30"
                  >
                    <ArrowLeft size={16} aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label={t.home.next}
                    disabled={index === photos.length - 1 || update.isPending}
                    onClick={() => swap(photo, photos[index + 1])}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-subtle hover:bg-surface-muted hover:text-ink disabled:opacity-30"
                  >
                    <ArrowRight size={16} aria-hidden />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setDeleting(photo)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-danger-700 hover:bg-danger-50"
                >
                  <Trash2 size={16} aria-hidden />
                  {t.editor.deletePhoto}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && remove.mutate(deleting.id)}
        busy={remove.isPending}
        title={t.editor.deletePhotoTitle}
        description={t.editor.deletePhotoBody}
        confirmLabel={t.editor.deletePhoto}
      />
    </div>
  )
}

/** Saves when the field loses focus, and only if the text changed. */
function CaptionInput({ label, lang, initial, onSave }: { label: string; lang: string; initial: string; onSave: (value: string) => void }) {
  const [value, setValue] = useState(initial)
  return (
    <Input
      label={label}
      lang={lang}
      value={value}
      maxLength={200}
      onChange={(e) => setValue(e.target.value)}
      onBlur={() => value.trim() !== initial && onSave(value.trim())}
    />
  )
}
