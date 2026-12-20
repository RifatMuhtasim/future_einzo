import type { ReactNode } from 'react'
import { AlertTriangle, ChevronLeft, Inbox } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { AdmissionStatus, RequestStatus } from '../../api/types'
import { useI18n } from '../../i18n/I18nContext'
import { Button, Spinner } from './Button'
import { cx } from './cx'

/* ----------------------------------------------------------------- Card */

export function Card({
  children,
  className,
  padded = true,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  padded?: boolean
  as?: 'div' | 'section' | 'article' | 'li'
}) {
  return (
    <Tag className={cx('rounded-xl border border-line bg-surface shadow-xs', padded && 'p-5 sm:p-6', className)}>{children}</Tag>
  )
}

export function CardHeader({
  title,
  description,
  actions,
  icon,
  level = 2,
}: {
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  icon?: ReactNode
  level?: 2 | 3
}) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        {icon && (
          <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <Heading className="text-base font-semibold text-ink">{title}</Heading>
          {description && <p className="mt-0.5 text-sm text-ink-muted">{description}</p>}
        </div>
      </div>
      {actions}
    </div>
  )
}

/* ---------------------------------------------------------------- Badge */

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'

const TONES: Record<BadgeTone, string> = {
  neutral: 'bg-surface-muted text-ink-muted ring-line',
  accent: 'bg-accent-soft text-accent-strong ring-accent-muted',
  success: 'bg-success-50 text-success-700 ring-success-700/20',
  warning: 'bg-warning-50 text-warning-700 ring-warning-700/20',
  danger: 'bg-danger-50 text-danger-700 ring-danger-700/20',
  info: 'bg-info-50 text-info-700 ring-info-700/20',
}

export function Badge({ tone = 'neutral', children, dot, className }: { tone?: BadgeTone; children: ReactNode; dot?: boolean; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset',
        TONES[tone],
        className,
      )}
    >
      {dot && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

const STATUS_TONE: Record<AdmissionStatus | RequestStatus, BadgeTone> = {
  draft: 'neutral',
  requested: 'warning',
  pending: 'warning',
  accepted: 'success',
  rejected: 'danger',
}

export function StatusBadge({ status }: { status: AdmissionStatus | RequestStatus }) {
  const { t } = useI18n()
  return (
    <Badge tone={STATUS_TONE[status] ?? 'neutral'} dot>
      {t.status[status] ?? status}
    </Badge>
  )
}

/** @deprecated name kept for older call sites; use StatusBadge. */
export const StatusChip = StatusBadge

/* --------------------------------------------------------------- Avatar */

const AVATAR_COLOURS = ['bg-brand-100 text-brand-800', 'bg-sun-100 text-sun-800', 'bg-info-50 text-info-700', 'bg-danger-50 text-danger-700']

export function Avatar({ src, name, size = 40, alt = '' }: { src?: string | null; name: string; size?: number; alt?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.replace(/[^\p{L}\p{N}]/gu, '')[0]?.toUpperCase())
    .join('')
  const colour = AVATAR_COLOURS[[...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % AVATAR_COLOURS.length]
  return src ? (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full object-cover ring-2 ring-surface"
    />
  ) : (
    <span
      aria-hidden={!alt}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      style={{ width: size, height: size, fontSize: Math.max(11, size * 0.38) }}
      className={cx('inline-flex shrink-0 items-center justify-center rounded-full font-semibold', colour)}
    >
      {initials || '?'}
    </span>
  )
}

/* ----------------------------------------------------------- PageHeader */

export function PageHeader({
  title,
  subtitle,
  actions,
  back,
}: {
  title: ReactNode
  subtitle?: ReactNode
  actions?: ReactNode
  back?: { to: string; label: string }
}) {
  return (
    <header className="mb-6 sm:mb-8">
      {back && (
        <Link to={back.to} className="mb-3 inline-flex items-center gap-1 rounded text-sm font-medium text-ink-muted hover:text-accent">
          <ChevronLeft size={16} aria-hidden />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1.5 max-w-2xl text-ink-muted">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  )
}

/* --------------------------------------------------------------- States */

export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden className={cx('block animate-shimmer rounded-md bg-line/70', className)} />
}

/** A labelled placeholder for a loading region: sighted users see the shape of
 * what is coming, screen-reader users hear one "Loading…". */
export function LoadingRegion({ label, children }: { label?: string; children: ReactNode }) {
  const { t } = useI18n()
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{label ?? t.common.loading}</span>
      {children}
    </div>
  )
}

export function SkeletonRows({ rows = 5, label }: { rows?: number; label?: string }) {
  return (
    <LoadingRegion label={label}>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-4 border-b border-line px-4 py-4 last:border-0">
            <Skeleton className="h-9 w-9 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-1/3" />
              <Skeleton className="h-3 w-1/5" />
            </div>
            <Skeleton className="hidden h-6 w-20 rounded-full sm:block" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  )
}

export function SkeletonCards({ count = 3, label, className }: { count?: number; label?: string; className?: string }) {
  return (
    <LoadingRegion label={label}>
      <div className={cx('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="space-y-3 rounded-xl border border-line bg-surface p-5">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  )
}

export function SkeletonForm({ fields = 4, label }: { fields?: number; label?: string }) {
  return (
    <LoadingRegion label={label}>
      <div className="space-y-5 rounded-xl border border-line bg-surface p-6">
        {Array.from({ length: fields }, (_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  )
}

/** Full-area loading (route-level). */
export function LoadingState({ label }: { label?: string }) {
  const { t } = useI18n()
  const text = label ?? t.common.loading
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-20 text-ink-muted">
      <Spinner className="text-accent" /> <span>{text}</span>
    </div>
  )
}

export function ErrorState({ message, onRetry, title }: { message: string; onRetry?: () => void; title?: string }) {
  const { t } = useI18n()
  return (
    <div role="alert" className="flex gap-3 rounded-xl border border-danger-700/20 bg-danger-50 p-5 text-danger-700">
      <AlertTriangle aria-hidden size={20} className="mt-0.5 shrink-0" />
      <div className="min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        <p className="text-sm">{message}</p>
        {onRetry && (
          <Button variant="secondary" size="sm" className="mt-3" onClick={onRetry}>
            {t.common.tryAgain}
          </Button>
        )}
      </div>
    </div>
  )
}

export function EmptyState({
  title,
  children,
  icon,
  action,
}: {
  title: string
  children?: ReactNode
  icon?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
      <span aria-hidden className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
        {icon ?? <Inbox size={22} />}
      </span>
      <p className="font-semibold text-ink">{title}</p>
      {children && <div className="mt-1 max-w-sm text-sm text-ink-muted">{children}</div>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

/** Form-level error, announced when it appears. */
export function FormError({ message }: { message?: string | null }) {
  if (!message) return null
  return (
    <p role="alert" className="flex items-start gap-2 rounded-lg border border-danger-700/20 bg-danger-50 px-3.5 py-3 text-sm text-danger-700">
      <AlertTriangle aria-hidden size={18} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </p>
  )
}
