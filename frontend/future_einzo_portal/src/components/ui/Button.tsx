import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

import { buttonClass, type ButtonSize, type ButtonVariant } from './buttonClass'
import { cx } from './cx'

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  /** Icon shown before the label (decorative). */
  icon?: ReactNode
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  CommonProps & {
    /** Shows a spinner and blocks clicks while an action runs. */
    busy?: boolean
  }

export function Button({ variant, size, block, icon, busy, className, children, disabled, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={buttonClass({ variant, size, block, className })}
    >
      {busy ? <Spinner small /> : icon}
      {children}
    </button>
  )
}

/** A router link that looks like a button (navigation, not an action). */
export function ButtonLink({ variant, size, block, icon, className, children, ...rest }: LinkProps & CommonProps) {
  return (
    <Link {...rest} className={buttonClass({ variant, size, block, className })}>
      {icon}
      {children}
    </Link>
  )
}

/** A plain <a> that looks like a button (external, tel:, mailto:, #anchors). */
export function ButtonAnchor({
  variant,
  size,
  block,
  icon,
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & CommonProps) {
  return (
    <a {...rest} className={buttonClass({ variant, size, block, className })}>
      {icon}
      {children}
    </a>
  )
}

/** Decorative spinner. The busy state itself is announced via aria-busy or a
 * surrounding role="status", so this never speaks on its own. */
export function Spinner({ small, className }: { small?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        'inline-block animate-spin rounded-full border-2 border-current border-t-transparent',
        small ? 'h-4 w-4' : 'h-6 w-6',
        className,
      )}
    />
  )
}
