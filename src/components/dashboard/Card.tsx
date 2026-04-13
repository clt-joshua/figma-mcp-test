import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  body: string
  description: string
  title: string
}

export function Card({
  body,
  className,
  description,
  title,
  ...props
}: CardProps) {
  return (
    <section className={cx('dashboard-card', className)} {...props}>
      <h3 className="type-label dashboard-card__title">{title}</h3>
      <p className="type-body-sm dashboard-card__description">{description}</p>
      <div aria-hidden="true" className="dashboard-card__divider" />
      <p className="type-body-sm dashboard-card__body">{body}</p>
    </section>
  )
}
