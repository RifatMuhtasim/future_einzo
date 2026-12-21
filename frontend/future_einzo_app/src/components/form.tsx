import { useId, type ComponentProps, type ReactNode } from 'react'

// 16px text stops iOS zooming into a focused field; min-h-12 is a 48px touch target.
const FIELD =
  'block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 ' +
  'placeholder:text-slate-400 focus:border-teal-700 focus:outline-2 focus:outline-offset-1 focus:outline-teal-700 ' +
  'disabled:bg-slate-100'

interface TextFieldProps extends ComponentProps<'input'> {
  label: string
  hint?: string
}

export function TextField({ label, hint, className = '', ...input }: TextFieldProps) {
  const id = useId()
  const hintId = `${id}-hint`
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-800">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={hint ? hintId : undefined}
        className={`${FIELD} ${className}`}
        {...input}
      />
      {hint && (
        <p id={hintId} className="mt-1 text-sm text-slate-500">
          {hint}
        </p>
      )}
    </div>
  )
}

interface ButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'secondary' | 'danger'
  /** Shows `busyLabel` and blocks further clicks while a request is running. */
  busy?: boolean
  busyLabel?: string
  block?: boolean
}

const VARIANTS = {
  primary: 'bg-teal-700 text-white hover:bg-teal-800',
  secondary: 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}

export function Button({
  variant = 'primary',
  busy = false,
  busyLabel,
  block = false,
  className = '',
  children,
  disabled,
  type = 'button',
  ...button
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={
        `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-base font-medium ` +
        `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ` +
        `disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${block ? 'w-full' : ''} ${className}`
      }
      {...button}
    >
      {busy && (
        <span
          aria-hidden
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {busy && busyLabel ? busyLabel : children}
    </button>
  )
}

/** A message above a form. `alert` is read out at once; `status` politely. */
export function Message({
  tone,
  children,
}: {
  tone: 'error' | 'info'
  children: ReactNode
}) {
  const colours =
    tone === 'error'
      ? 'border-red-200 bg-red-50 text-red-800'
      : 'border-amber-200 bg-amber-50 text-amber-900'
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-lg border p-3 text-sm ${colours}`}>
      {children}
    </div>
  )
}
