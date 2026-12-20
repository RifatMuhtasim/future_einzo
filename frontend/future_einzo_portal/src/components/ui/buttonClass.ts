import { cx } from './cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'subtle' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white shadow-xs hover:bg-accent-strong disabled:bg-ink-subtle/40 disabled:shadow-none',
  secondary:
    'border border-line-strong bg-surface text-ink shadow-xs hover:bg-surface-muted disabled:text-ink-subtle disabled:hover:bg-surface',
  ghost: 'text-ink-muted hover:bg-surface-muted hover:text-ink disabled:text-ink-subtle',
  subtle: 'bg-accent-soft text-accent-strong hover:bg-accent-muted disabled:opacity-60',
  danger: 'bg-danger-700 text-white shadow-xs hover:bg-danger-600 disabled:bg-ink-subtle/40',
  inverse: 'bg-white text-ink shadow-sm hover:bg-white/90',
}

const SIZES: Record<ButtonSize, string> = {
  // Every size keeps a 40px+ touch target except sm, used only in dense rows.
  sm: 'min-h-9 gap-1.5 rounded-md px-3 text-sm',
  md: 'min-h-11 gap-2 rounded-lg px-4 text-sm',
  lg: 'min-h-12 gap-2 rounded-lg px-6 text-base',
}

export function buttonClass({
  variant = 'primary',
  size = 'md',
  block,
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; block?: boolean; className?: string } = {}) {
  return cx(
    'inline-flex shrink-0 select-none items-center justify-center font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed',
    VARIANTS[variant],
    SIZES[size],
    block && 'w-full',
    className,
  )
}
