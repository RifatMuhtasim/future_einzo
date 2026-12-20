import type { ReactNode } from 'react'

import { cx } from '../../../components/ui'

/** Page-width container used by every homepage section. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}>{children}</div>
}

/** One homepage section: consistent rhythm, an anchor id for the header
 * links, and a heading the section is labelled by. */
export function Section({
  id,
  title,
  eyebrow,
  intro,
  tone = 'plain',
  children,
}: {
  id: string
  title: string
  eyebrow?: string
  intro?: ReactNode
  tone?: 'plain' | 'muted' | 'accent'
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx(
        'py-14 sm:py-20',
        tone === 'muted' && 'bg-surface-muted/70',
        tone === 'accent' && 'bg-accent-soft',
        tone === 'plain' && 'bg-surface',
      )}
    >
      <Container>
        <div className="mb-8 max-w-2xl sm:mb-10">
          {eyebrow && <p className="mb-2 text-sm font-semibold tracking-wide text-accent uppercase">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {title}
          </h2>
          {intro && <div className="mt-3 text-lg text-ink-muted">{intro}</div>}
        </div>
        {children}
      </Container>
    </section>
  )
}

/** The school's logo, or its initials on the accent colour. Fixed box, so it
 * never shifts the layout while loading. */
export function SchoolMark({ logo, name, size = 40, className }: { logo: string | null; name: string; size?: number; className?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.replace(/[^\p{L}\p{N}]/gu, '')[0]?.toUpperCase())
    .join('')
  return logo ? (
    <img
      src={logo}
      alt=""
      width={size}
      height={size}
      decoding="async"
      style={{ width: size, height: size }}
      className={cx('shrink-0 rounded-xl bg-surface object-contain', className)}
    />
  ) : (
    <span
      aria-hidden
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      className={cx('flex shrink-0 items-center justify-center rounded-xl bg-accent font-bold text-white', className)}
    >
      {initials || '?'}
    </span>
  )
}
