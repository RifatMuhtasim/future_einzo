import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

import { cx } from '../../../components/ui'
import { useI18n } from '../../../i18n/I18nContext'
import type { HomeView } from './content'
import { Section } from './parts'

type Photo = HomeView['gallery'][number]

/** Photo grid (small WebP thumbnails, lazy, with their size reserved so the
 * page never jumps) and a keyboard-friendly lightbox for the full photo. */
export function Gallery({ view }: { view: HomeView }) {
  const { t, f } = useI18n()
  const [open, setOpen] = useState<number | null>(null)
  if (!view.gallery.length) return null
  const photos = view.gallery
  return (
    <Section id="gallery" title={t.home.gallery}>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <li key={photo.id} className={cx(index === 0 && photos.length > 4 && 'col-span-2 row-span-2')}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={photo.caption || f(t.home.viewPhoto, { n: index + 1 })}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-muted"
            >
              <img
                src={photo.thumbnail}
                srcSet={photo.thumbnail !== photo.url ? `${photo.thumbnail} 800w, ${photo.url} ${photo.width}w` : undefined}
                sizes={index === 0 && photos.length > 4 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw'}
                alt=""
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {photo.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-3 pt-8 pb-2.5 text-left text-sm font-medium text-white">
                  {photo.caption}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </Section>
  )
}

function Lightbox({ photos, index, onIndex, onClose }: { photos: Photo[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const { t, f } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  const photo = photos[index]
  const go = (delta: number) => onIndex((index + delta + photos.length) % photos.length)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '')
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={f(t.home.photoOf, { n: index + 1, total: photos.length })}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(1)
        if (event.key === 'ArrowLeft') go(-1)
      }}
      className="m-0 h-full max-h-none w-full max-w-none bg-ink/95 p-0 text-white backdrop:bg-ink/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-sm text-white/80" aria-live="polite">
            {f(t.home.photoOf, { n: index + 1, total: photos.length })}
          </p>
          <button type="button" onClick={onClose} aria-label={t.common.close} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10">
            <X size={24} aria-hidden />
          </button>
        </div>
        <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-4 pb-6">
          <img
            key={photo.id}
            src={photo.url}
            alt={photo.caption}
            width={photo.width}
            height={photo.height}
            className="max-h-full min-h-0 w-auto max-w-full animate-fade-in rounded-lg object-contain"
          />
          {photo.caption && <figcaption className="text-center text-white/90">{photo.caption}</figcaption>}
        </figure>
        {photos.length > 1 && (
          <div className="flex justify-center gap-3 pb-6">
            <button type="button" onClick={() => go(-1)} aria-label={t.home.previous} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
              <ChevronLeft size={24} aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.home.next} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
              <ChevronRight size={24} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}
