import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'
import type { QueueItem, ServiceStatus } from '../../types/dashboard'
import { Avatar } from '../ui/Avatar'
import { Badge, type BadgeVariant } from '../ui/Badge'
import { Button } from '../ui/Button'

type OperationsQueuePanelProps = HTMLAttributes<HTMLDivElement> & {
  ctaLabel: string
  hint: string
  items: QueueItem[]
  onCtaClick?: () => void
  onItemAction?: (id: string) => void
  title: string
}

const badgeByStatus: Record<ServiceStatus, BadgeVariant> = {
  error: 'destructive',
  normal: 'default',
  warning: 'secondary',
}

export function OperationsQueuePanel({
  className,
  ctaLabel,
  hint,
  items,
  onCtaClick,
  onItemAction,
  title,
  ...props
}: OperationsQueuePanelProps) {
  return (
    <section className={cx('operations-queue-panel', className)} {...props}>
      <div className="operations-queue-panel__header">
        <h3 className="type-label">{title}</h3>
        <span className="type-caption operations-queue-panel__hint">{hint}</span>
      </div>
      <div className="operations-queue-panel__list">
        {items.map((item) => (
          <article className="operations-queue-panel__item" key={item.id}>
            <div className="operations-queue-panel__identity">
              <Avatar initials={item.ownerInitials} showStatus />
              <div className="operations-queue-panel__copy">
                <p className="type-body-sm operations-queue-panel__title">
                  {item.title}
                </p>
                <p className="type-caption operations-queue-panel__helper">
                  {item.helper}
                </p>
              </div>
            </div>
            <div className="operations-queue-panel__actions">
              <Badge variant={badgeByStatus[item.status]}>{item.statusLabel}</Badge>
              <Button
                onClick={() => onItemAction?.(item.id)}
                size="sm"
                variant="outline"
              >
                {item.actionLabel}
              </Button>
            </div>
          </article>
        ))}
      </div>
      <Button onClick={onCtaClick} variant="secondary">
        {ctaLabel}
      </Button>
    </section>
  )
}
