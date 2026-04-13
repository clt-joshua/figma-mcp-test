import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'
import { Badge } from '../ui/Badge'

type MetricCardProps = HTMLAttributes<HTMLDivElement> & {
  delta: string
  helperText: string
  title: string
  value: string
}

export function MetricCard({
  className,
  delta,
  helperText,
  title,
  value,
  ...props
}: MetricCardProps) {
  return (
    <section className={cx('metric-card', className)} {...props}>
      <p className="type-body-sm metric-card__title">{title}</p>
      <p className="type-heading-h3 metric-card__value">{value}</p>
      <div className="metric-card__footer">
        <Badge variant="secondary">{delta}</Badge>
        <span className="type-caption metric-card__helper">{helperText}</span>
      </div>
    </section>
  )
}
