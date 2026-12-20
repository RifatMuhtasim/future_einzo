import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { ChevronDown, Eye, EyeOff } from 'lucide-react'

import { useI18n } from '../../i18n/I18nContext'
import { controlClass } from './controlClass'
import { cx } from './cx'

interface FieldOwnProps {
  label: string
  hint?: ReactNode
  error?: string | null
  /** Shows "(optional)" after the label. Required fields are the default. */
  optionalLabel?: boolean
  className?: string
}

interface FieldIds {
  id: string
  describedBy?: string
  invalid: boolean
}

/** Label + control + hint/error, wired with ids so screen readers read the
 * hint and the error together with the field. */
export function Field({
  label,
  hint,
  error,
  optionalLabel,
  className,
  children,
}: FieldOwnProps & { children: (ids: FieldIds) => ReactNode }) {
  const { t } = useI18n()
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined
  return (
    <div className={cx('space-y-1.5', className)}>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {optionalLabel && <span className="ml-1 font-normal text-ink-subtle">({t.common.optional})</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error && (
        <p id={errorId} className="text-sm text-danger-700">
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="text-xs text-ink-subtle">
          {hint}
        </p>
      )}
    </div>
  )
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldOwnProps

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, optionalLabel, className, type, ...rest },
  ref,
) {
  const { t } = useI18n()
  const [reveal, setReveal] = useState(false)
  const isPassword = type === 'password'
  return (
    <Field label={label} hint={hint} error={error} optionalLabel={optionalLabel} className={className}>
      {({ id, describedBy, invalid }) =>
        isPassword ? (
          <div className="relative">
            <input
              ref={ref}
              id={id}
              type={reveal ? 'text' : 'password'}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              className={cx(controlClass(invalid), 'pr-12')}
              {...rest}
            />
            <button
              type="button"
              onClick={() => setReveal((v) => !v)}
              aria-label={reveal ? t.auth.hidePassword : t.auth.showPassword}
              aria-pressed={reveal}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-ink-subtle hover:text-ink"
            >
              {reveal ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
            </button>
          </div>
        ) : (
          <input
            ref={ref}
            id={id}
            type={type}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className={controlClass(invalid)}
            {...rest}
          />
        )
      }
    </Field>
  )
})

/** @deprecated name kept for older call sites; use Input. */
export const TextInput = Input

export function Textarea({ label, hint, error, optionalLabel, className, rows = 3, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & FieldOwnProps) {
  return (
    <Field label={label} hint={hint} error={error} optionalLabel={optionalLabel} className={className}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          rows={rows}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cx(controlClass(invalid), 'resize-y leading-relaxed')}
          {...rest}
        />
      )}
    </Field>
  )
}

export const TextArea = Textarea

export interface Option {
  value: string
  label: string
}

export function Select({
  label,
  hint,
  error,
  optionalLabel,
  className,
  options,
  placeholder,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & FieldOwnProps & { options: readonly Option[]; placeholder?: string }) {
  return (
    <Field label={label} hint={hint} error={error} optionalLabel={optionalLabel} className={className}>
      {({ id, describedBy, invalid }) => (
        <div className="relative">
          <select
            id={id}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className={cx(controlClass(invalid), 'appearance-none pr-10')}
            {...rest}
          >
            {placeholder !== undefined && <option value="">{placeholder}</option>}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden size={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-subtle" />
        </div>
      )}
    </Field>
  )
}

export function Checkbox({ label, hint, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode; hint?: ReactNode }) {
  const id = useId()
  return (
    <div className={cx('flex items-start gap-3', className)}>
      <input
        id={id}
        type="checkbox"
        className="mt-0.5 h-5 w-5 shrink-0 rounded border-line-strong accent-[var(--color-accent)]"
        aria-describedby={hint ? `${id}-hint` : undefined}
        {...rest}
      />
      <div>
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        {hint && (
          <p id={`${id}-hint`} className="text-xs text-ink-subtle">
            {hint}
          </p>
        )}
      </div>
    </div>
  )
}
