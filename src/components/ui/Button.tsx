import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '../../lib/cx'

export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'

export type ButtonSize = 'sm' | 'default' | 'lg' | 'icon'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode
  icon?: ReactNode
  size?: ButtonSize
  variant?: ButtonVariant
}

export function Button({
  children,
  className,
  icon,
  size = 'default',
  type,
  variant = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx('ui-button', className)}
      data-size={size}
      data-variant={variant}
      data-with-icon={icon ? 'true' : 'false'}
      type={type ?? 'button'}
      {...props}
    >
      {icon ? <span className="ui-button__icon">{icon}</span> : null}
      {children ? <span className="ui-button__label">{children}</span> : null}
    </button>
  )
}
