import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'
import type { ServiceStatus, WatchlistItem } from '../../types/dashboard'
import { Avatar } from '../ui/Avatar'
import { Badge, type BadgeVariant } from '../ui/Badge'
import { Button } from '../ui/Button'

type WatchlistPanelProps = HTMLAttributes<HTMLDivElement> & {
  ctaLabel: string
  description: string
  items: WatchlistItem[]
  onCtaClick?: () => void
  title: string
}

const badgeByStatus: Record<ServiceStatus, BadgeVariant> = {
  error: 'destructive',
  normal: 'default',
  warning: 'secondary',
}

export function WatchlistPanel({
  className,
  ctaLabel,
  description,
  items,
  onCtaClick,
  title,
  ...props
}: WatchlistPanelProps) {
  return (
    <section className={cx('watchlist-panel', className)} {...props}>
      <div className="watchlist-panel__header">
        <div className="watchlist-panel__copy">
          <h3 className="type-label">{title}</h3>
          <p className="type-body-sm watchlist-panel__description">{description}</p>
        </div>
        <Button onClick={onCtaClick} variant="outline">
          {ctaLabel}
        </Button>
      </div>
      <div className="watchlist-panel__grid">
        {items.map((item) => (
          <article className="watchlist-panel__item" key={item.id}>
            <div className="watchlist-panel__identity">
              <Avatar initials={item.ownerInitials} showStatus />
              <div className="watchlist-panel__item-copy">
                <p className="type-body-sm watchlist-panel__service">
                  {item.service}
                </p>
                <p className="type-caption watchlist-panel__note">{item.note}</p>
              </div>
            </div>
            <Badge variant={badgeByStatus[item.status]}>{item.statusLabel}</Badge>
          </article>
        ))}
      </div>
    </section>
  )
}
