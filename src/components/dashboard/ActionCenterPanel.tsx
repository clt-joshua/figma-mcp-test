import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'
import type { ActionCenterItem } from '../../types/dashboard'
import { Button } from '../ui/Button'
import { PlusIcon } from '../ui/IconPrimitives'

type ActionCenterPanelProps = HTMLAttributes<HTMLDivElement> & {
  description: string
  items: ActionCenterItem[]
  onAction?: (id: string) => void
  title: string
}

export function ActionCenterPanel({
  className,
  description,
  items,
  onAction,
  title,
  ...props
}: ActionCenterPanelProps) {
  return (
    <section className={cx('action-center-panel', className)} {...props}>
      <div className="action-center-panel__header">
        <h3 className="type-label">{title}</h3>
        <p className="type-body-sm action-center-panel__description">
          {description}
        </p>
      </div>
      <div className="action-center-panel__grid">
        {items.map((item) => (
          <article className="action-center-panel__item" key={item.id}>
            <Button
              aria-label={item.ariaLabel}
              className="action-center-panel__button"
              disabled={item.disabled}
              icon={item.icon === 'plus' ? <PlusIcon /> : undefined}
              onClick={() => onAction?.(item.id)}
              size={item.size}
              variant={item.variant}
            >
              {item.size === 'icon' ? null : item.label}
            </Button>
            <p className="type-caption action-center-panel__helper">{item.helper}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
