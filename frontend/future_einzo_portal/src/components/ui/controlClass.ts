import { cx } from './cx'

export const controlClass = (invalid?: boolean) =>
  cx(
    'block w-full rounded-lg border bg-surface px-3.5 py-2.5 text-base text-ink shadow-xs transition-colors sm:text-sm',
    'placeholder:text-ink-subtle disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-subtle',
    'focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/20 focus-visible:outline-none',
    invalid ? 'border-danger-600' : 'border-line-strong',
  )
