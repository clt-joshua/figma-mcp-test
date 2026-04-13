import type { HTMLAttributes, ReactNode } from 'react'

import { cx } from '../../lib/cx'

export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode
  variant?: BadgeVariant
}

export function Badge({
  children,
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  return (
    <span className={cx('ui-badge', className)} data-variant={variant} {...props}>
      {children}
    </span>
  )
}
