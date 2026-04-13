import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'
import type { ActivityItem, ServiceStatus } from '../../types/dashboard'
import { Avatar } from '../ui/Avatar'
import { Badge, type BadgeVariant } from '../ui/Badge'
import { Button } from '../ui/Button'

type RecentActivityPanelProps = HTMLAttributes<HTMLDivElement> & {
  ctaLabel: string
  hint: string
  items: ActivityItem[]
  onCtaClick?: () => void
  title: string
}

const badgeByStatus: Record<ServiceStatus, BadgeVariant> = {
  error: 'destructive',
  normal: 'default',
  warning: 'secondary',
}

const labelByStatus: Record<ServiceStatus, string> = {
  error: '장애',
  normal: '정상',
  warning: '주의',
}

export function RecentActivityPanel({
  className,
  ctaLabel,
  hint,
  items,
  onCtaClick,
  title,
  ...props
}: RecentActivityPanelProps) {
  return (
    <section className={cx('recent-activity-panel', className)} {...props}>
      <div className="recent-activity-panel__header">
        <h3 className="type-label">{title}</h3>
        <span className="type-caption recent-activity-panel__hint">{hint}</span>
      </div>
      <div className="recent-activity-panel__list">
        {items.length > 0 ? (
          items.map((item) => (
            <article className="recent-activity-panel__item" key={item.id}>
              <div className="recent-activity-panel__identity">
                <Avatar initials={item.initials} />
                <div className="recent-activity-panel__copy">
                  <p className="type-body-sm recent-activity-panel__text">{item.text}</p>
                  <p className="type-caption recent-activity-panel__helper">
                    {item.helper}
                  </p>
                </div>
              </div>
              <Badge variant={badgeByStatus[item.status]}>
                {labelByStatus[item.status]}
              </Badge>
            </article>
          ))
        ) : (
          <p className="type-body-sm recent-activity-panel__empty">
            현재 표시할 최근 활동이 없습니다.
          </p>
        )}
      </div>
      <Button onClick={onCtaClick} variant="secondary">
        {ctaLabel}
      </Button>
    </section>
  )
}
